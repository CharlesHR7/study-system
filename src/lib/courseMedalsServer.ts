import 'server-only';

import { randomUUID } from 'crypto';

import { prisma } from '@/lib/prisma';
import { createAppNotification } from '@/lib/notifications';
import { isRankingHidden, rankingDisplayName } from '@/lib/meritServer';
import {
  compareStandings,
  courseMedalCourse,
  tierForScore,
  tierRank,
  tiersAtOrBelow,
  type CourseStanding,
  type CourseTier,
} from '@/lib/courseMedals';
import {
  applyAttempt,
  nextRetryAt,
  retryAllowed,
  scoreFinalAnswers,
  FINAL_SESSION_TTL_MS,
  EMPTY_STANDING,
  type FinalAnswer,
  type StandingState,
} from '@/lib/courseFinal';

// src/lib/courseMedalsServer.ts
//
// Medalhas de Curso — camada de servidor (K-17, aprovado 6/dez/2026).
// A Prova Final nasce aqui: a sessão é SORTEADA e GRAVADA no servidor,
// as respostas são RECOMPUTADAS contra o banco (o cliente nunca
// declara nota), o standing e as medalhas derivam dessa sessão.
//
// Storage: tabelas "CourseFinalSession", "CourseMedal" e
// "CourseFinalStanding", acessadas com RAW SQL de propósito (mesmo
// padrão de lib/meritServer.ts) e criadas por
// ~/workspace/hangar101/course-medals-prod.sql.
//
// FAIL-SOFT BY DESIGN: enquanto as tabelas não existirem em produção,
// tudo degrada — nenhuma sessão abre, nenhum quadro lê, nenhum erro
// pro aluno. O sistema passa a valer quando o SQL roda, sem deploy.
//
// ACUMULAÇÃO (regra final do proprietário): ganhar um escalão grava
// medalhas de TODOS os escalões até ele — a coleção guarda a subida
// inteira; o melhor escalão governa o Mural.
//
// Zero contacto com pontos/entitlements: nada aqui lê ou escreve
// HubPointsLedger/HubValidation/LicenseEntitlement.

type SessionRow = {
  id: string;
  userId: string;
  course: string;
  questionIds: string;
  status: string;
  createdAt: Date;
  submittedAt: Date | null;
};

type StandingRowDb = {
  userId: string;
  username: string | null;
  fullName: string | null;
  showRealName: boolean;
  email: string;
  bestPct: number;
  bestTier: string | null;
  attemptsToBest: number;
  totalAttempts: number;
  bestAt: Date | null;
  lastSubmittedAt: Date | null;
};

function displayName(u: StandingRowDb): string {
  return rankingDisplayName(u);
}

function publicUsername(u: { username: string | null; email: string }): string {
  return u.username?.trim() || u.email.split('@')[0];
}

async function loadStandingRow(userId: string, course: string): Promise<StandingRowDb | null> {
  try {
    try {
      const rows = await prisma.$queryRaw<StandingRowDb[]>`
        SELECT s."userId" AS "userId", u."username" AS "username",
               u."fullName" AS "fullName",
               COALESCE(v."showRealName", false) AS "showRealName",
               u."email" AS "email",
               s."bestPct" AS "bestPct", s."bestTier" AS "bestTier",
               s."attemptsToBest" AS "attemptsToBest", s."totalAttempts" AS "totalAttempts",
               s."bestAt" AS "bestAt", s."lastSubmittedAt" AS "lastSubmittedAt"
        FROM "CourseFinalStanding" s
        JOIN "User" u ON u."id" = s."userId"
        LEFT JOIN "MeritVisibility" v ON v."userId" = s."userId"
        WHERE s."userId" = ${userId} AND s."course" = ${course}
      `;
      return rows[0] ?? null;
    } catch {
      const rows = await prisma.$queryRaw<
        Omit<StandingRowDb, 'fullName' | 'showRealName'>[]
      >`
        SELECT s."userId" AS "userId", u."username" AS "username", u."email" AS "email",
               s."bestPct" AS "bestPct", s."bestTier" AS "bestTier",
               s."attemptsToBest" AS "attemptsToBest", s."totalAttempts" AS "totalAttempts",
               s."bestAt" AS "bestAt", s."lastSubmittedAt" AS "lastSubmittedAt"
        FROM "CourseFinalStanding" s
        JOIN "User" u ON u."id" = s."userId"
        WHERE s."userId" = ${userId} AND s."course" = ${course}
      `;
      return rows[0] ? { ...rows[0], fullName: null, showRealName: false } : null;
    }
  } catch {
    return null;
  }
}

function toStandingState(r: StandingRowDb | null): StandingState {
  if (!r) return { ...EMPTY_STANDING };
  return {
    bestPct: r.bestPct,
    bestTier: (r.bestTier as CourseTier | null) ?? null,
    attemptsToBest: r.attemptsToBest,
    totalAttempts: r.totalAttempts,
    bestAt: r.bestAt,
  };
}

export type StartResult =
  | { kind: 'started' | 'resumed'; sessionId: string; questionIds: string[] }
  | { kind: 'cooldown'; retryAt: Date }
  | { kind: 'unavailable' };

/**
 * Abre (ou retoma) a Prova Final. Uma sessão aberta e fresca é
 * RETOMADA com o mesmo sorteio — ver as questões e abandonar não
 * compra um sorteio novo. Sessões abertas velhas expiram. O intervalo
 * de 24 h conta da última tentativa SUBMETIDA.
 */
export async function startCourseFinal(args: {
  userId: string;
  course: string;
  drawIds: () => string[];
}): Promise<StartResult> {
  const reg = courseMedalCourse(args.course);
  if (!reg) return { kind: 'unavailable' };
  const now = new Date();
  try {
    const open = await prisma.$queryRaw<SessionRow[]>`
      SELECT "id", "userId", "course", "questionIds", "status", "createdAt", "submittedAt"
      FROM "CourseFinalSession"
      WHERE "userId" = ${args.userId} AND "course" = ${args.course} AND "status" = 'open'
      ORDER BY "createdAt" DESC
      LIMIT 1
    `;
    const s = open[0];
    if (s && now.getTime() - s.createdAt.getTime() < FINAL_SESSION_TTL_MS) {
      const ids = JSON.parse(s.questionIds) as string[];
      if (Array.isArray(ids) && ids.length > 0) {
        return { kind: 'resumed', sessionId: s.id, questionIds: ids };
      }
    }
    if (s) {
      await prisma.$executeRaw`
        UPDATE "CourseFinalSession" SET "status" = 'expired' WHERE "id" = ${s.id}
      `;
    }
    const standing = await loadStandingRow(args.userId, args.course);
    const last = standing?.lastSubmittedAt ?? null;
    if (!retryAllowed(last, now)) {
      return { kind: 'cooldown', retryAt: nextRetryAt(last, now)! };
    }
    const questionIds = args.drawIds();
    if (questionIds.length === 0) return { kind: 'unavailable' };
    const id = 'cfs_' + randomUUID();
    await prisma.$executeRaw`
      INSERT INTO "CourseFinalSession"
        ("id", "userId", "course", "questionIds", "status", "createdAt")
      VALUES (${id}, ${args.userId}, ${args.course}, ${JSON.stringify(questionIds)}, 'open', ${now})
    `;
    return { kind: 'started', sessionId: id, questionIds };
  } catch {
    return { kind: 'unavailable' }; // tabelas ainda não existem / DB indisponível
  }
}

export type SubmitResult =
  | {
      kind: 'scored';
      pct: number;
      correct: number;
      total: number;
      tier: CourseTier | null;
      newTiers: CourseTier[];
      totalAttempts: number;
      position: number | null;
    }
  | { kind: 'invalid' }
  | { kind: 'unavailable' };

/**
 * Submete a Prova Final: recomputa o score das respostas contra o
 * banco, fecha a sessão (uma vez só), atualiza o standing, concede as
 * medalhas ACUMULADAS do escalão ganho e avisa na caixa.
 */
export async function submitCourseFinal(args: {
  userId: string;
  course: string;
  sessionId: string;
  answers: FinalAnswer[];
  correctById: ReadonlyMap<string, string>;
}): Promise<SubmitResult> {
  const reg = courseMedalCourse(args.course);
  if (!reg) return { kind: 'invalid' };
  const now = new Date();
  try {
    const rows = await prisma.$queryRaw<SessionRow[]>`
      SELECT "id", "userId", "course", "questionIds", "status", "createdAt", "submittedAt"
      FROM "CourseFinalSession"
      WHERE "id" = ${args.sessionId} AND "userId" = ${args.userId} AND "course" = ${args.course}
    `;
    const s = rows[0];
    if (!s || s.status !== 'open') return { kind: 'invalid' };
    if (now.getTime() - s.createdAt.getTime() >= FINAL_SESSION_TTL_MS) {
      await prisma.$executeRaw`
        UPDATE "CourseFinalSession" SET "status" = 'expired' WHERE "id" = ${s.id}
      `;
      return { kind: 'invalid' };
    }
    const drawnIds = JSON.parse(s.questionIds) as string[];
    const scored = scoreFinalAnswers({
      drawnIds,
      correctById: args.correctById,
      answers: args.answers,
    });
    const tier = tierForScore(scored.pct, reg.passMark);

    // Fecha a sessão — o guarda status='open' torna a submissão única
    // mesmo com dois pedidos concorrentes.
    const closed = await prisma.$executeRaw`
      UPDATE "CourseFinalSession"
      SET "status" = 'submitted', "answers" = ${JSON.stringify(args.answers)},
          "total" = ${scored.total}, "correct" = ${scored.correct},
          "pct" = ${scored.pct}, "tier" = ${tier}, "submittedAt" = ${now}
      WHERE "id" = ${s.id} AND "status" = 'open'
    `;
    if (closed === 0) return { kind: 'invalid' };

    const prevRow = await loadStandingRow(args.userId, args.course);
    const applied = applyAttempt(toStandingState(prevRow), scored.pct, reg.passMark, now);
    const st = applied.standing;
    await prisma.$executeRaw`
      INSERT INTO "CourseFinalStanding"
        ("userId", "course", "bestPct", "bestTier", "attemptsToBest", "totalAttempts", "bestAt", "lastSubmittedAt", "updatedAt")
      VALUES (${args.userId}, ${args.course}, ${st.bestPct}, ${st.bestTier}, ${st.attemptsToBest},
              ${st.totalAttempts}, ${st.bestAt}, ${now}, ${now})
      ON CONFLICT ("userId", "course") DO UPDATE SET
        "bestPct" = ${st.bestPct}, "bestTier" = ${st.bestTier},
        "attemptsToBest" = ${st.attemptsToBest}, "totalAttempts" = ${st.totalAttempts},
        "bestAt" = ${st.bestAt}, "lastSubmittedAt" = ${now}, "updatedAt" = ${now}
    `;

    // Medalhas: ACUMULAÇÃO — o escalão ganho concede todos os até ele;
    // gravam-se só as novas (a coleção guarda a subida inteira).
    let newTiers: CourseTier[] = [];
    let hadAnyBefore = false;
    if (tier) {
      const before = await prisma.$queryRaw<{ tier: string }[]>`
        SELECT "tier" FROM "CourseMedal"
        WHERE "userId" = ${args.userId} AND "course" = ${args.course}
      `;
      hadAnyBefore = before.length > 0;
      for (const t of tiersAtOrBelow(tier)) {
        const inserted = await prisma.$queryRaw<{ id: string }[]>`
          INSERT INTO "CourseMedal" ("id", "userId", "course", "tier", "createdAt")
          VALUES (${'cm_' + randomUUID()}, ${args.userId}, ${args.course}, ${t}, ${now})
          ON CONFLICT ("userId", "course", "tier") DO NOTHING
          RETURNING "id"
        `;
        if (inserted.length > 0) newTiers.push(t);
      }
    }

    let position: number | null = null;
    if (tier) {
      const board = await getCourseBoard(args.course, args.userId);
      const idx = board.top.findIndex((r) => r.isMe);
      if (idx >= 0) position = idx + 1;
    }

    if (tier && newTiers.length > 0) {
      await notifyCourseMedal({
        userId: args.userId,
        course: args.course,
        tier,
        first: !hadAnyBefore,
        position,
      });
    }

    return {
      kind: 'scored',
      pct: scored.pct,
      correct: scored.correct,
      total: scored.total,
      tier,
      newTiers,
      totalAttempts: st.totalAttempts,
      position,
    };
  } catch {
    return { kind: 'unavailable' };
  }
}

type StandingWithUser = Omit<CourseStanding, 'isMe'> & { userId: string };

async function allStandings(
  course: string,
  includeHidden: boolean,
): Promise<StandingWithUser[]> {
  try {
    let rows: StandingRowDb[];
    try {
      rows = await prisma.$queryRaw<StandingRowDb[]>`
        SELECT s."userId" AS "userId", u."username" AS "username",
               u."fullName" AS "fullName",
               COALESCE(v."showRealName", false) AS "showRealName",
               u."email" AS "email",
               s."bestPct" AS "bestPct", s."bestTier" AS "bestTier",
               s."attemptsToBest" AS "attemptsToBest", s."totalAttempts" AS "totalAttempts",
               s."bestAt" AS "bestAt", s."lastSubmittedAt" AS "lastSubmittedAt"
        FROM "CourseFinalStanding" s
        JOIN "User" u ON u."id" = s."userId"
        LEFT JOIN "MeritVisibility" v ON v."userId" = s."userId"
        WHERE s."course" = ${course} AND s."bestTier" IS NOT NULL
          AND (${includeHidden} OR COALESCE(v."hidden", false) = false)
      `;
    } catch {
      const legacy = await prisma.$queryRaw<
        Omit<StandingRowDb, 'fullName' | 'showRealName'>[]
      >`
        SELECT s."userId" AS "userId", u."username" AS "username", u."email" AS "email",
               s."bestPct" AS "bestPct", s."bestTier" AS "bestTier",
               s."attemptsToBest" AS "attemptsToBest", s."totalAttempts" AS "totalAttempts",
               s."bestAt" AS "bestAt", s."lastSubmittedAt" AS "lastSubmittedAt"
        FROM "CourseFinalStanding" s
        JOIN "User" u ON u."id" = s."userId"
        LEFT JOIN "MeritVisibility" v ON v."userId" = s."userId"
        WHERE s."course" = ${course} AND s."bestTier" IS NOT NULL
          AND (${includeHidden} OR COALESCE(v."hidden", false) = false)
      `;
      rows = legacy.map((r) => ({ ...r, fullName: null, showRealName: false }));
    }
    return rows
      .map((r) => ({
        userId: r.userId,
        username: publicUsername(r),
        displayName: displayName(r),
        showRealName: !!r.showRealName && !!r.fullName?.trim(),
        bestPct: r.bestPct,
        bestTier: r.bestTier as CourseTier,
        attemptsToBest: r.attemptsToBest,
        totalAttempts: r.totalAttempts,
        bestAt: (r.bestAt ?? r.lastSubmittedAt ?? new Date(0)).toISOString(),
      }))
      .sort(compareStandings);
  } catch {
    return []; // tabelas ainda não existem → quadro vazio
  }
}

export type CourseBoard = {
  /** Ranking de todos os tempos (Top 20). */
  top: CourseStanding[];
  /** Mais recentes: últimas melhores notas (10). */
  recent: CourseStanding[];
  /** O meu standing (mesmo escondido dos quadros), ou null. */
  me: (CourseStanding & { hidden: boolean; totalAttemptsAll: number }) | null;
};

/** Mural de um curso: Top 20 + recentes + o meu standing. */
export async function getCourseBoard(course: string, meUserId?: string): Promise<CourseBoard> {
  const pub = await allStandings(course, false);
  const withMe = (r: StandingWithUser): CourseStanding => ({
    username: r.username,
    displayName: r.displayName,
    showRealName: r.showRealName,
    bestPct: r.bestPct,
    bestTier: r.bestTier,
    attemptsToBest: r.attemptsToBest,
    totalAttempts: r.totalAttempts,
    bestAt: r.bestAt,
    isMe: !!meUserId && r.userId === meUserId,
  });
  const top = pub.slice(0, 20).map(withMe);
  const recent = [...pub]
    .sort((a, b) => new Date(b.bestAt).getTime() - new Date(a.bestAt).getTime())
    .slice(0, 10)
    .map(withMe);

  let me: CourseBoard['me'] = null;
  if (meUserId) {
    const mine = await loadStandingRow(meUserId, course);
    if (mine && mine.bestTier) {
      const hidden = await isRankingHidden(meUserId);
      me = {
        username: publicUsername(mine),
        displayName: displayName(mine),
        showRealName: !!mine.showRealName && !!mine.fullName?.trim(),
        bestPct: mine.bestPct,
        bestTier: mine.bestTier as CourseTier,
        attemptsToBest: mine.attemptsToBest,
        totalAttempts: mine.totalAttempts,
        bestAt: (mine.bestAt ?? mine.lastSubmittedAt ?? new Date(0)).toISOString(),
        isMe: true,
        hidden,
        totalAttemptsAll: mine.totalAttempts,
      };
    }
  }
  return { top, recent, me };
}

export type MyCourseFinalStatus = {
  tiersHeld: CourseTier[];
  standing: {
    bestPct: number;
    bestTier: CourseTier | null;
    attemptsToBest: number;
    totalAttempts: number;
    bestAt: string | null;
  } | null;
  retryAt: string | null;
  hasOpenSession: boolean;
};

/** Estado do próprio aluno num curso (cartão da página do curso). */
export async function getMyCourseFinalStatus(
  userId: string,
  course: string,
): Promise<MyCourseFinalStatus> {
  const empty: MyCourseFinalStatus = {
    tiersHeld: [],
    standing: null,
    retryAt: null,
    hasOpenSession: false,
  };
  try {
    const medalRows = await prisma.$queryRaw<{ tier: string }[]>`
      SELECT "tier" FROM "CourseMedal" WHERE "userId" = ${userId} AND "course" = ${course}
    `;
    const tiersHeld = medalRows
      .map((r) => r.tier as CourseTier)
      .sort((a, b) => tierRank(a) - tierRank(b));
    const row = await loadStandingRow(userId, course);
    const now = new Date();
    const open = await prisma.$queryRaw<{ id: string; createdAt: Date }[]>`
      SELECT "id", "createdAt" FROM "CourseFinalSession"
      WHERE "userId" = ${userId} AND "course" = ${course} AND "status" = 'open'
      ORDER BY "createdAt" DESC LIMIT 1
    `;
    const hasOpenSession =
      open.length > 0 && now.getTime() - open[0].createdAt.getTime() < FINAL_SESSION_TTL_MS;
    return {
      tiersHeld,
      standing: row
        ? {
            bestPct: row.bestPct,
            bestTier: (row.bestTier as CourseTier | null) ?? null,
            attemptsToBest: row.attemptsToBest,
            totalAttempts: row.totalAttempts,
            bestAt: row.bestAt ? row.bestAt.toISOString() : null,
          }
        : null,
      retryAt:
        !hasOpenSession && row?.lastSubmittedAt
          ? (nextRetryAt(row.lastSubmittedAt, now)?.toISOString() ?? null)
          : null,
      hasOpenSession,
    };
  } catch {
    return empty; // tabelas ainda não existem → estado vazio
  }
}

export type MyCourseMedals = {
  course: string;
  tiersHeld: CourseTier[];
  bestPct: number;
  bestTier: CourseTier | null;
  totalAttempts: number;
}[];

/** Vitrine do aluno: medalhas de curso (todas as que guarda). */
export async function getMyCourseMedals(userId: string): Promise<MyCourseMedals> {
  try {
    const rows = await prisma.$queryRaw<{ course: string; tier: string }[]>`
      SELECT "course", "tier" FROM "CourseMedal"
      WHERE "userId" = ${userId}
      ORDER BY "createdAt" ASC
    `;
    const byCourse = new Map<string, CourseTier[]>();
    for (const r of rows) {
      const list = byCourse.get(r.course) ?? [];
      list.push(r.tier as CourseTier);
      byCourse.set(r.course, list);
    }
    const out: MyCourseMedals = [];
    for (const [course, tiersHeld] of byCourse) {
      const st = await loadStandingRow(userId, course);
      out.push({
        course,
        tiersHeld,
        bestPct: st?.bestPct ?? 0,
        bestTier: (st?.bestTier as CourseTier | null) ?? null,
        totalAttempts: st?.totalAttempts ?? 0,
      });
    }
    return out;
  } catch {
    return [];
  }
}

const COURSE_EN_NAME: Record<string, string> = {
  hf1: 'Human Factors One',
  dgr1: 'Dangerous Goods One',
  cs1: 'Chemical Safety One',
  insp1: 'Aircraft Inspection One',
};

const TIER_EN_NAME: Record<CourseTier, string> = {
  latao: 'Brass',
  bronze: 'Bronze',
  prata: 'Silver',
  ouro: 'Gold',
};

/**
 * Aviso na caixa quando medalhas novas entram na coleção. O snapshot
 * fica em inglês (fallback); a linha nasce com params do modelo
 * 'course_medal': a caixa mostra a versão no idioma do leitor
 * (ntCourseMedal* no dicionário, dono 3/dez/2026). Fail-soft.
 */
export async function notifyCourseMedal(args: {
  userId: string;
  course: string;
  tier: CourseTier;
  first: boolean;
  position: number | null;
}): Promise<void> {
  try {
    const name = COURSE_EN_NAME[args.course] ?? args.course;
    let title = args.first
      ? `Course medal earned — ${name}: ${TIER_EN_NAME[args.tier]}.`
      : `New course medal — ${name}: ${TIER_EN_NAME[args.tier]}.`;
    if (args.position) title += ` You're #${args.position} on the ${name} Mural.`;
    await createAppNotification({
      userId: args.userId,
      kind: 'course_medal',
      title,
      params: {
        tpl: 'course_medal',
        course: args.course,
        tier: args.tier,
        first: args.first,
        pos: args.position,
      },
    });
  } catch {
    /* notificações nunca quebram o fluxo */
  }
}
