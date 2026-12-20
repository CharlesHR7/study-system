import 'server-only';

import { randomUUID } from 'crypto';

import { prisma } from '@/lib/prisma';
import { createAppNotification } from '@/lib/notifications';
import {
  MERIT_WORLDS,
  meritWorld,
  type MeritBoardRow,
  type MeritKind,
  type MeritMedal,
  type MeritStanding,
} from '@/lib/merit';

// src/lib/meritServer.ts
//
// Ranking por licença — camada de servidor (Charles, 29/nov/2026;
// construído 30/nov/2026). Os resultados de estudo moram no APARELHO
// (localStorage), então o mérito que vale pro ranking é gravado aqui:
// o motor de estudo reporta o evento quando uma PROVA (modo teste)
// fecha acima de 90% com a seleção do deck em Full/deck inteiro
// (POST /api/merit/report) e o servidor grava com deduplicação por
// (usuário, mundo, tipo, referência) — cada exame conta UMA vez.
// Missão 4 · F3: a rota já não confia em score/fullDeck declarados —
// o cliente apresenta a sessionKey e o servidor recomputa score e
// completude da StudySession gravada (lib/meritEligibility.ts).
// Como todo evento 'exam' gravado passou por esse portão, a tabela
// não precisa de coluna pra flag: evento de exame É, por construção,
// volta completa em modo prova acima de 90%.
//
// Storage: tabelas "MeritEvent" e "MeritVisibility", acessadas com RAW
// SQL de propósito (mesmo padrão de lib/loginThrottle.ts: o client
// Prisma gerado neste ambiente não pode ser regenerado; os models
// estão declarados em prisma/schema.prisma pra regeneração futura).
// As tabelas são criadas por ~/workspace/hangar101/merit-prod.sql
// (Neon SQL Editor, mesmo fluxo dos outros arquivos de produção).
//
// FAIL-SOFT BY DESIGN: enquanto as tabelas não existirem em produção,
// tudo degrada — ranking vazio, nada gravado, nenhum erro pro usuário.
// O sistema passa a valer no momento em que o SQL roda, sem deploy.

type StandingRow = {
  userId: string;
  username: string | null;
  fullName: string | null;
  showRealName: boolean;
  email: string;
  events: number;
  byKind: Record<MeritKind, number>;
  firstAt: Date;
};

function emptyByKind(): Record<MeritKind, number> {
  return { exam: 0, question: 0, exam_result: 0 };
}

/**
 * Nome público nos quadros. Privacidade (19/dez/2026): o nome
 * completo (User.fullName, recolhido para certificados) NUNCA é
 * exibido por defeito — só com o opt-in explícito showRealName do
 * próprio usuário. Sem opt-in (ou sem nome completo), username.
 */
export function rankingDisplayName(u: {
  username: string | null;
  fullName?: string | null;
  showRealName?: boolean | null;
  email: string;
}): string {
  if (u.showRealName && u.fullName?.trim()) return u.fullName.trim();
  return u.username?.trim() || u.email.split('@')[0];
}

function displayName(u: StandingRow): string {
  return rankingDisplayName(u);
}

/**
 * Grava um evento de mérito. Retorna true SOMENTE se a linha é nova
 * (a deduplicação é o índice único (userId, world, kind, refKey) +
 * ON CONFLICT DO NOTHING). Tabela ausente/erro → false (fail-soft).
 */
export async function recordMeritEvent(args: {
  userId: string;
  world: string;
  kind: MeritKind;
  refKey: string;
  score?: number | null;
  note?: string | null;
}): Promise<boolean> {
  if (!meritWorld(args.world)) return false;
  try {
    const rows = await prisma.$queryRaw<{ id: string }[]>`
      INSERT INTO "MeritEvent" ("id", "userId", "world", "kind", "refKey", "score", "note", "createdAt")
      VALUES (${'me_' + randomUUID()}, ${args.userId}, ${args.world}, ${args.kind},
              ${args.refKey.slice(0, 120)}, ${args.score ?? null},
              ${args.note ? args.note.slice(0, 200) : null}, ${new Date()})
      ON CONFLICT ("userId", "world", "kind", "refKey") DO NOTHING
      RETURNING "id"
    `;
    return rows.length > 0;
  } catch {
    return false; // tabela ainda não existe / DB indisponível
  }
}

/** Apaga um evento (revogação pelo admin). Retorna true se apagou. */
export async function deleteMeritEvent(id: string): Promise<boolean> {
  try {
    const n = await prisma.$executeRaw`
      DELETE FROM "MeritEvent" WHERE "id" = ${id}
    `;
    return n > 0;
  } catch {
    return false;
  }
}

type AggRow = {
  userId: string;
  username: string | null;
  fullName: string | null;
  showRealName: boolean;
  email: string;
  kind: string;
  events: number;
  firstAt: Date;
};

/**
 * Standings de um mundo a partir das linhas agregadas por (usuário,
 * tipo). includeHidden=false exclui quem fez opt-out (quadro público).
 * Ordem: mais eventos → primeiro mérito mais antigo → nome.
 */
async function standings(world: string, includeHidden: boolean): Promise<StandingRow[]> {
  try {
    let rows: AggRow[];
    try {
      rows = await prisma.$queryRaw<AggRow[]>`
        SELECT e."userId" AS "userId", u."username" AS "username",
               u."fullName" AS "fullName",
               COALESCE(v."showRealName", false) AS "showRealName",
               u."email" AS "email",
               e."kind" AS "kind", COUNT(*)::int AS "events", MIN(e."createdAt") AS "firstAt"
        FROM "MeritEvent" e
        JOIN "User" u ON u."id" = e."userId"
        LEFT JOIN "MeritVisibility" v ON v."userId" = e."userId"
        WHERE e."world" = ${world}
          AND (${includeHidden} OR COALESCE(v."hidden", false) = false)
        GROUP BY e."userId", u."username", u."fullName", v."showRealName", u."email", e."kind"
      `;
    } catch {
      // Coluna showRealName/fullName ainda não existe em produção:
      // cai para a leitura antiga (só username) sem esvaziar o quadro.
      const legacy = await prisma.$queryRaw<Omit<AggRow, 'fullName' | 'showRealName'>[]>`
        SELECT e."userId" AS "userId", u."username" AS "username", u."email" AS "email",
               e."kind" AS "kind", COUNT(*)::int AS "events", MIN(e."createdAt") AS "firstAt"
        FROM "MeritEvent" e
        JOIN "User" u ON u."id" = e."userId"
        LEFT JOIN "MeritVisibility" v ON v."userId" = e."userId"
        WHERE e."world" = ${world}
          AND (${includeHidden} OR COALESCE(v."hidden", false) = false)
        GROUP BY e."userId", u."username", u."email", e."kind"
      `;
      rows = legacy.map((r) => ({ ...r, fullName: null, showRealName: false }));
    }
    const byUser = new Map<string, StandingRow>();
    for (const r of rows) {
      let s = byUser.get(r.userId);
      if (!s) {
        s = {
          userId: r.userId,
          username: r.username,
          fullName: r.fullName,
          showRealName: !!r.showRealName,
          email: r.email,
          events: 0,
          byKind: emptyByKind(),
          firstAt: r.firstAt,
        };
        byUser.set(r.userId, s);
      }
      s.events += r.events;
      if (r.kind === 'exam' || r.kind === 'question' || r.kind === 'exam_result') {
        s.byKind[r.kind] += r.events;
      }
      if (r.firstAt < s.firstAt) s.firstAt = r.firstAt;
    }
    return [...byUser.values()].sort(
      (a, b) =>
        b.events - a.events ||
        a.firstAt.getTime() - b.firstAt.getTime() ||
        displayName(a).localeCompare(displayName(b)),
    );
  } catch {
    return []; // tabelas ainda não existem → ranking vazio
  }
}

/** Top 10 público de um mundo. */
export async function getMeritBoard(world: string, meUserId?: string): Promise<MeritBoardRow[]> {
  const all = await standings(world, false);
  return all.slice(0, 10).map((s) => ({
    username: s.username?.trim() || s.email.split('@')[0],
    displayName: displayName(s),
    showRealName: s.showRealName && !!s.fullName?.trim(),
    events: s.events,
    byKind: s.byKind,
    isMe: !!meUserId && s.userId === meUserId,
  }));
}

/**
 * Standing do próprio usuário num mundo: nº de eventos e posição no
 * quadro PÚBLICO (1-based, só se ≤ 10). Quem fez opt-out não está no
 * quadro: position = null e hidden = true (o mérito continua valendo
 * na caixa de medalhas dele).
 */
export async function getMeritStanding(userId: string, world: string): Promise<MeritStanding> {
  const { hidden, showRealName } = await getRankingPreferences(userId);
  const mine = await standings(world, true).then((all) => all.find((s) => s.userId === userId));
  const events = mine?.events ?? 0;
  let position: number | null = null;
  if (!hidden && events > 0) {
    const pub = await standings(world, false);
    const idx = pub.findIndex((s) => s.userId === userId);
    if (idx >= 0 && idx < 10) position = idx + 1;
  }
  return { world, events, position, hidden, showRealName };
}

/** Caixa de medalhas: mundos onde o usuário tem ≥1 evento de mérito. */
export async function getUserMedals(userId: string): Promise<MeritMedal[]> {
  const medals: MeritMedal[] = [];
  for (const w of MERIT_WORLDS) {
    const all = await standings(w.key, true);
    const mine = all.find((s) => s.userId === userId);
    if (mine && mine.events > 0) {
      medals.push({ world: w.key, events: mine.events, byKind: mine.byKind });
    }
  }
  return medals;
}

export type RankingPreferences = { hidden: boolean; showRealName: boolean };

export async function getRankingPreferences(userId: string): Promise<RankingPreferences> {
  try {
    const rows = await prisma.$queryRaw<RankingPreferences[]>`
      SELECT "hidden", "showRealName" FROM "MeritVisibility" WHERE "userId" = ${userId}
    `;
    return { hidden: !!rows[0]?.hidden, showRealName: !!rows[0]?.showRealName };
  } catch {
    try {
      const rows = await prisma.$queryRaw<{ hidden: boolean }[]>`
        SELECT "hidden" FROM "MeritVisibility" WHERE "userId" = ${userId}
      `;
      return { hidden: !!rows[0]?.hidden, showRealName: false };
    } catch {
      return { hidden: false, showRealName: false };
    }
  }
}

export async function isRankingHidden(userId: string): Promise<boolean> {
  return (await getRankingPreferences(userId)).hidden;
}

export async function setRankingHidden(userId: string, hidden: boolean): Promise<boolean> {
  try {
    await prisma.$executeRaw`
      INSERT INTO "MeritVisibility" ("userId", "hidden", "updatedAt")
      VALUES (${userId}, ${hidden}, ${new Date()})
      ON CONFLICT ("userId") DO UPDATE SET "hidden" = ${hidden}, "updatedAt" = ${new Date()}
    `;
    return true;
  } catch {
    return false; // tabela ainda não existe — o toggle passa a valer com o SQL
  }
}

/**
 * Consentimento para mostrar o nome completo nos quadros. Só grava
 * com a coluna showRealName em produção; sem ela devolve false e a
 * UI reverte o interruptor (nunca finge consentimento gravado).
 */
export async function setRankingShowRealName(
  userId: string,
  showRealName: boolean,
): Promise<boolean> {
  try {
    await prisma.$executeRaw`
      INSERT INTO "MeritVisibility" ("userId", "hidden", "showRealName", "updatedAt")
      VALUES (${userId}, false, ${showRealName}, ${new Date()})
      ON CONFLICT ("userId") DO UPDATE
        SET "showRealName" = ${showRealName}, "updatedAt" = ${new Date()}
    `;
    return true;
  } catch {
    return false;
  }
}

/**
 * Escolha obrigatória do nome nos rankings (Charles, 19/dez/2026:
 * "coloca pra obrigar todos a fazer esse cadastro no proximo
 * login"). A linha em MeritVisibility É o registo da escolha: quem
 * nunca escolheu não tem linha e vê o ecrã rápido (um toque, com "agora não") no próximo
 * login; quem já mexeu nas preferências (esconder/mostrar nome) já
 * tem linha e não é forçado outra vez. Sem tabela em produção
 * devolve null e o modal NÃO aparece — nunca prender ninguém fora
 * da casa por falta de SQL.
 */
export type RankingNameChoice = 'full' | 'username' | 'hidden';

export async function hasMadeRankingNameChoice(
  userId: string,
): Promise<boolean | null> {
  try {
    const rows = await prisma.$queryRaw<{ userId: string }[]>`
      SELECT "userId" FROM "MeritVisibility" WHERE "userId" = ${userId}
    `;
    return rows.length > 0;
  } catch {
    return null; // tabela ainda não existe — sem ecrã, sem lockout
  }
}

export async function saveRankingNameChoice(
  userId: string,
  choice: RankingNameChoice,
): Promise<boolean> {
  const hidden = choice === 'hidden';
  const showRealName = choice === 'full';
  try {
    await prisma.$executeRaw`
      INSERT INTO "MeritVisibility" ("userId", "hidden", "showRealName", "updatedAt")
      VALUES (${userId}, ${hidden}, ${showRealName}, ${new Date()})
      ON CONFLICT ("userId") DO UPDATE
        SET "hidden" = ${hidden}, "showRealName" = ${showRealName},
            "updatedAt" = ${new Date()}
    `;
    return true;
  } catch {
    return false;
  }
}

const WORLD_LABEL: Record<string, string> = {
  m: 'Licence M',
  e: 'Licence E',
  s: 'Licence S',
  balloons: 'Balloons',
  regs: 'REGS',
};

export function meritWorldLabel(world: string): string {
  return WORLD_LABEL[world] ?? world;
}

const KIND_PHRASE: Record<MeritKind, string> = {
  exam: 'you scored above 90% in an app exam',
  question: 'your contributed question was accepted into the bank',
  exam_result: 'your real exam result was accepted',
};

/**
 * Aviso na caixa de notificações do app quando um mérito é gravado:
 * concessão manual do admin (grantMeritEvent — questão aceita /
 * resultado real aceito) e caminho automático da medalha de exame
 * (rota /api/merit/report, só em evento NOVO — ligado 2/dez/2026).
 * O snapshot fica em inglês (fallback), mas a linha nasce com params
 * do modelo: a caixa mostra a versão no idioma do leitor (dono,
 * 3/dez/2026 — ntMerit* no dicionário). A NOTA livre de uma concessão
 * manual NÃO entra na notificação — nunca entrou; o texto da casa é
 * só o modelo, por isso pode ser localizado sem tocar em texto humano.
 * Fail-soft: notificação nunca quebra a concessão.
 */
export async function notifyMeritBadge(args: {
  userId: string;
  world: string;
  kind: MeritKind;
  firstInWorld: boolean;
  position: number | null;
}): Promise<void> {
  try {
    const label = meritWorldLabel(args.world);
    let title = args.firstInWorld
      ? `Merit badge earned — ${label}: ${KIND_PHRASE[args.kind]}.`
      : `New merit recorded — ${label}: ${KIND_PHRASE[args.kind]}.`;
    if (args.position) title += ` You're #${args.position} in the ${label} ranking.`;
    await createAppNotification({
      userId: args.userId,
      kind: 'merit_badge',
      title,
      params: {
        tpl: 'merit',
        world: args.world,
        mk: args.kind,
        first: args.firstInWorld,
        pos: args.position,
      },
    });
  } catch {
    /* notificações nunca quebram o fluxo */
  }
}

/**
 * Concessão manual completa (admin): grava o evento, calcula o efeito
 * (primeiro no mundo? posição no quadro?) e avisa o usuário na caixa
 * de notificações. Usada pela rota /api/admin/merit-grants pros
 * caminhos 'question' e 'exam_result'.
 */
export async function grantMeritEvent(args: {
  userId: string;
  world: string;
  kind: Exclude<MeritKind, 'exam'>;
  note?: string | null;
}): Promise<{ recorded: boolean; standing: MeritStanding | null }> {
  const before = await getMeritStanding(args.userId, args.world);
  const recorded = await recordMeritEvent({
    userId: args.userId,
    world: args.world,
    kind: args.kind,
    refKey: `grant:${args.kind}:${randomUUID()}`,
    note: args.note ?? null,
  });
  if (!recorded) return { recorded: false, standing: null };
  const standing = await getMeritStanding(args.userId, args.world);
  await notifyMeritBadge({
    userId: args.userId,
    world: args.world,
    kind: args.kind,
    firstInWorld: (before?.events ?? 0) === 0,
    position: standing.position,
  });
  return { recorded: true, standing };
}

/** Lista recente de eventos (admin): quem, mundo, tipo, quando. */
export async function listRecentMeritEvents(limit = 50): Promise<
  { id: string; email: string; username: string | null; world: string; kind: string; refKey: string; score: number | null; createdAt: Date }[]
> {
  try {
    return await prisma.$queryRaw`
      SELECT e."id" AS "id", u."email" AS "email", u."username" AS "username",
             e."world" AS "world", e."kind" AS "kind", e."refKey" AS "refKey",
             e."score" AS "score", e."createdAt" AS "createdAt"
      FROM "MeritEvent" e
      JOIN "User" u ON u."id" = e."userId"
      ORDER BY e."createdAt" DESC
      LIMIT ${limit}
    `;
  } catch {
    return [];
  }
}
