import 'server-only';

import { randomUUID } from 'crypto';

import { prisma } from '@/lib/prisma';
import {
  FAM_WORLD_KEY,
  PROGRESS_AGENCIES,
  PROGRESS_WORLDS,
  isProgressTarget,
  progressModule,
  type ProgressAgencySummary,
  type ProgressExamPoint,
  type ProgressModuleSummary,
  type ProgressSessionRow,
  type ProgressSummary,
  type ProgressWorldSummary,
} from '@/lib/progress';
import { getDeckBuilder } from '@/lib/study/decks.server';
import {
  expectedFullDeckTestTotal,
  parseAnswerSheet,
  scoreAnswerSheet,
  type AnswerSheetEntry,
  type AnswerSheetScore,
} from '@/lib/meritEligibility';
import { getExamConfig } from '@/lib/examConfig';

// src/lib/progressServer.ts
//
// Progresso do aluno no servidor — camada de servidor (Charles,
// 30/nov/2026; desenho em upgrade-backlog.md). Até aqui o progresso
// morava SÓ no aparelho (localStorage): limpar o navegador ou trocar
// de aparelho perdia tudo. Agora o servidor é a fonte da verdade e o
// aparelho é cache/offline:
//
//   StudyScore   — espelho do mapa de score por questão, chaveado por
//                  (usuário, AGÊNCIA, LICENÇA/mundo, matéria/módulo,
//                  questão). A mescla vale o MAIOR score por questão,
//                  nos dois sentidos (push e pull usam GREATEST/max).
//   StudySession — cada prática/teste FECHADO vira uma linha datada
//                  (matéria, modo, total, acertos, %). sessionKey
//                  gerada no cliente deduplica reenvios da fila
//                  offline (índice único (userId, sessionKey)).
//
// Storage: RAW SQL de propósito (mesmo padrão de lib/meritServer.ts e
// lib/loginThrottle.ts: o client Prisma gerado neste ambiente não
// pode ser regenerado; os models estão declarados em
// prisma/schema.prisma pra regeneração futura). As tabelas são
// criadas por ~/workspace/hangar101/progress-prod.sql (Neon SQL
// Editor, mesmo fluxo dos outros arquivos de produção).
//
// FAIL-SOFT BY DESIGN: enquanto as tabelas não existirem em produção,
// tudo degrada — o resumo volta "indisponível" e a página cai pro
// comportamento local de hoje; os reports são aceitos mas nada grava;
// NADA quebra. O sistema passa a valer no momento em que o SQL roda,
// sem novo deploy.

export const MASTERED_MIN_SCORE = 3; // régua do desenho: score >= 3 = dominada
const MAX_SCORE_ENTRIES_PER_REPORT = 600;
const SESSIONS_PER_WORLD = 40;

function clampScore(v: unknown): number | null {
  const n = Math.round(Number(v));
  if (!Number.isFinite(n)) return null;
  return Math.min(5, Math.max(0, n));
}

// ---------------------------------------------------------------------
// Scores
// ---------------------------------------------------------------------

/** Mapa de scores do servidor pra UM módulo. null = tabela ausente/erro. */
export async function getServerScores(args: {
  userId: string;
  agency: string;
  world: string;
  moduleId: string;
}): Promise<Record<string, number> | null> {
  if (!isProgressTarget(args.agency, args.world)) return null;
  try {
    const rows = await prisma.$queryRaw<{ questionId: string; score: number }[]>`
      SELECT "questionId", "score" FROM "StudyScore"
      WHERE "userId" = ${args.userId} AND "agency" = ${args.agency}
        AND "world" = ${args.world} AND "moduleId" = ${args.moduleId}
    `;
    const map: Record<string, number> = {};
    for (const r of rows) map[r.questionId] = r.score;
    return map;
  } catch {
    return null; // tabela ainda não existe / DB indisponível
  }
}

/**
 * Sobe scores pro servidor. A gravação usa GREATEST: o servidor nunca
 * rebaixa um score — vale o maior entre o que ele tem e o que chegou
 * (a mesma régua da mescla na abertura). Retorna quantas entradas
 * foram processadas (0 = tabela ausente/erro, fail-soft).
 */
export async function upsertScores(args: {
  userId: string;
  agency: string;
  world: string;
  moduleId: string;
  entries: { questionId: string; score: number }[];
}): Promise<number> {
  if (!isProgressTarget(args.agency, args.world)) return 0;
  const entries = args.entries
    .map((e) => ({ questionId: String(e.questionId ?? '').slice(0, 120), score: clampScore(e.score) }))
    .filter((e): e is { questionId: string; score: number } => !!e.questionId && e.score !== null)
    .slice(0, MAX_SCORE_ENTRIES_PER_REPORT);
  if (entries.length === 0) return 0;
  let done = 0;
  try {
    for (const e of entries) {
      await prisma.$executeRaw`
        INSERT INTO "StudyScore" ("id", "userId", "agency", "world", "moduleId", "questionId", "score", "updatedAt")
        VALUES (${'ss_' + randomUUID()}, ${args.userId}, ${args.agency}, ${args.world},
                ${args.moduleId.slice(0, 80)}, ${e.questionId}, ${e.score}, ${new Date()})
        ON CONFLICT ("userId", "agency", "world", "moduleId", "questionId")
        DO UPDATE SET "score" = GREATEST("StudyScore"."score", EXCLUDED."score"),
                      "updatedAt" = EXCLUDED."updatedAt"
      `;
      done++;
    }
  } catch {
    return 0; // tabela ainda não existe — o cliente mantém o cache local
  }
  return done;
}

// ---------------------------------------------------------------------
// Sessões
// ---------------------------------------------------------------------

export type SessionReport = {
  agency: string;
  world: string;
  moduleId: string;
  mode: 'practice' | 'test';
  total: number;
  correct: number;
  sessionKey: string;
  /** HIGH-1 (7/dez/2026): folha de respostas da prova — quando vem
   *  e o deck do módulo é conhecido do servidor, total/correct são
   *  RECOMPUTADOS dela e os valores declarados são ignorados. */
  answers?: AnswerSheetEntry[];
};

// ---------------------------------------------------------------------
// HIGH-1 — chaves de resposta dos decks, no servidor
// ---------------------------------------------------------------------

const answerKeyCache = new Map<string, Map<string, string> | null>();

/**
 * Mapa questionId → correctOptionId do deck de um módulo do registro
 * de progresso (via decks.server.ts, cacheado como moduleTotal).
 * null = módulo fora do registro ou deck ilegível.
 */
export async function deckAnswerKeysForProgressModule(
  world: string,
  moduleId: string,
): Promise<Map<string, string> | null> {
  const mod = progressModule(world, moduleId);
  if (!mod) return null;
  const cacheKey = `${mod.deckLicense}/${mod.deckModule}`;
  const hit = answerKeyCache.get(cacheKey);
  if (hit !== undefined) return hit;
  let map: Map<string, string> | null = null;
  try {
    const entry = getDeckBuilder(mod.deckLicense, mod.deckModule);
    if (entry) {
      const deck = await entry.build();
      map = new Map<string, string>();
      for (const section of deck.sections) {
        for (const q of section.questions ?? []) {
          const id = (q as any)?.id;
          const key = (q as any)?.correctOptionId;
          if (typeof id === 'string' && id && typeof key === 'string' && key && !map.has(id)) {
            map.set(id, key);
          }
        }
      }
      if (map.size === 0) map = null;
    }
  } catch {
    map = null;
  }
  answerKeyCache.set(cacheKey, map);
  return map;
}

/**
 * HIGH-1: recomputa total/correct de uma folha de respostas contra
 * o deck do servidor. null = sem folha utilizável ou deck
 * desconhecido (sem prova — o chamador decide o que isso significa;
 * no mérito, significa sem medalha).
 */
export async function recomputeSessionScore(
  world: string,
  moduleId: string,
  answers: readonly AnswerSheetEntry[] | undefined,
): Promise<AnswerSheetScore | null> {
  if (!answers || answers.length === 0) return null;
  const keys = await deckAnswerKeysForProgressModule(world, moduleId);
  if (!keys) return null;
  return scoreAnswerSheet(keys, answers);
}

/**
 * Grava uma sessão fechada. Retorna 'stored' | 'duplicate' |
 * 'unavailable' (tabela ausente/erro — o cliente mantém a sessão na
 * fila local e tenta de novo depois; se o SQL de produção rodar
 * depois, a fila sobe sozinha).
 */
export async function recordSession(
  userId: string,
  s: SessionReport,
): Promise<'stored' | 'duplicate' | 'unavailable'> {
  if (!isProgressTarget(s.agency, s.world)) return 'unavailable';
  let total = Math.round(Number(s.total));
  let correct = Math.round(Number(s.correct));
  // HIGH-1: com folha de respostas e deck conhecido, os números
  // gravados são os RECOMPUTADOS — uma sessão fabricada por API
  // grava os zeros que a folha vale, não os 100% que declara. Sem
  // folha (clientes antigos/fila offline anterior), grava como
  // sempre — mas o mérito exige a folha no seu próprio reporte.
  if (s.answers && s.answers.length > 0) {
    const recomputed = await recomputeSessionScore(s.world, s.moduleId, s.answers);
    if (recomputed) {
      total = recomputed.total;
      correct = recomputed.correct;
    }
  }
  if (!Number.isFinite(total) || !Number.isFinite(correct) || total <= 0 || correct < 0 || correct > total) {
    return 'unavailable';
  }
  const pct = Math.round((correct / total) * 100);
  // Persistência da folha (16/dez/2026): a folha que chegou (já no
  // espaço do banco, pós-correcção do mesmo dia) fica guardada na
  // sessão — nenhuma nota futura fica irreconstruível, e auditorias
  // / reavaliações passam a poder recomputar a partir da BD. A
  // coluna "answers" nasce de study-session-answers-prod.sql (o
  // dono corre no Neon): ATÉ LÁ, o INSERT com a coluna falha e
  // caímos para o INSERT sem ela — a sessão grava-se na mesma, só
  // sem folha, e o mesmo código passa a persisti-la no dia em que
  // a coluna existir, sem novo deploy.
  const answersJson =
    s.answers && s.answers.length > 0 ? JSON.stringify(s.answers) : null;
  const insertSession = (withAnswers: boolean) =>
    withAnswers
      ? prisma.$queryRaw<{ id: string }[]>`
          INSERT INTO "StudySession" ("id", "userId", "agency", "world", "moduleId", "mode", "total", "correct", "pct", "sessionKey", "createdAt", "answers")
          VALUES (${'st_' + randomUUID()}, ${userId}, ${s.agency}, ${s.world},
                  ${s.moduleId.slice(0, 80)}, ${s.mode}, ${total}, ${correct}, ${pct},
                  ${s.sessionKey.slice(0, 80)}, ${new Date()}, ${answersJson}::jsonb)
          ON CONFLICT ("userId", "sessionKey") DO NOTHING
          RETURNING "id"
        `
      : prisma.$queryRaw<{ id: string }[]>`
          INSERT INTO "StudySession" ("id", "userId", "agency", "world", "moduleId", "mode", "total", "correct", "pct", "sessionKey", "createdAt")
          VALUES (${'st_' + randomUUID()}, ${userId}, ${s.agency}, ${s.world},
                  ${s.moduleId.slice(0, 80)}, ${s.mode}, ${total}, ${correct}, ${pct},
                  ${s.sessionKey.slice(0, 80)}, ${new Date()})
          ON CONFLICT ("userId", "sessionKey") DO NOTHING
          RETURNING "id"
        `;
  try {
    let rows: { id: string }[];
    if (answersJson) {
      try {
        rows = await insertSession(true);
      } catch {
        rows = await insertSession(false);
      }
    } else {
      rows = await insertSession(false);
    }
    return rows.length > 0 ? 'stored' : 'duplicate';
  } catch {
    return 'unavailable';
  }
}

/**
 * Folha de respostas PERSISTIDA de uma sessão (16/dez/2026) — a
 * fonte para reavaliações futuras (auditoria retroativa, seed do
 * ranking) sem depender de o cliente a reapresentar. null = sessão
 * sem folha guardada (prática, sessão anterior à persistência, ou
 * coluna ainda inexistente em produção — fail-soft como o resto).
 */
export async function getStudySessionAnswers(
  userId: string,
  sessionKey: string,
): Promise<AnswerSheetEntry[] | null> {
  const key = String(sessionKey ?? '').slice(0, 80);
  if (!key) return null;
  try {
    const rows = await prisma.$queryRaw<{ answers: unknown }[]>`
      SELECT "answers"
      FROM "StudySession"
      WHERE "userId" = ${userId} AND "sessionKey" = ${key}
      LIMIT 1
    `;
    const raw = rows[0]?.answers;
    if (raw == null) return null;
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return parseAnswerSheet(parsed) ?? null;
  } catch {
    return null;
  }
}

export type StudySessionSnapshot = {
  world: string;
  moduleId: string;
  mode: string;
  total: number;
  correct: number;
  pct: number;
};

/**
 * Missão 4 · F3: lê UMA sessão gravada pela sua sessionKey (do próprio
 * utilizador) — é a prova de servidor de onde o mérito nasce.
 * null = sessão inexistente OU tabela indisponível (fail-soft: sem
 * prova, sem medalha — nunca o contrário).
 */
export async function getStudySessionByKey(
  userId: string,
  sessionKey: string,
): Promise<StudySessionSnapshot | null> {
  const key = String(sessionKey ?? '').slice(0, 80);
  if (!key) return null;
  try {
    const rows = await prisma.$queryRaw<StudySessionSnapshot[]>`
      SELECT "world", "moduleId", "mode", "total", "correct", "pct"
      FROM "StudySession"
      WHERE "userId" = ${userId} AND "sessionKey" = ${key}
      LIMIT 1
    `;
    return rows[0] ?? null;
  } catch {
    return null;
  }
}

/**
 * Missão 4 · F3: total de questões do deck de um módulo do registro
 * de progresso (via decks.server.ts, cacheado como no resumo).
 * null = módulo fora do registro ou deck ilegível.
 */
export async function deckTotalForProgressModule(
  world: string,
  moduleId: string,
): Promise<number | null> {
  const mod = progressModule(world, moduleId);
  if (!mod) return null;
  return moduleTotal(mod.deckLicense, mod.deckModule);
}

// ---------------------------------------------------------------------
// Resumo (página "Meu progresso")
// ---------------------------------------------------------------------

type ScoreAggRow = {
  world: string;
  moduleId: string;
  seen: number;
  mastered: number;
};

type SessionRowDb = {
  id: string;
  world: string;
  moduleId: string;
  mode: string;
  total: number;
  correct: number;
  pct: number;
  createdAt: Date;
};

const totalCache = new Map<string, number | null>();

/** Total de questões do banco numa matéria, via deck do servidor (cacheado). */
async function moduleTotal(deckLicense: string, deckModule: string): Promise<number | null> {
  const key = `${deckLicense}/${deckModule}`;
  const hit = totalCache.get(key);
  if (hit !== undefined) return hit;
  let total: number | null = null;
  try {
    const entry = getDeckBuilder(deckLicense, deckModule);
    if (entry) {
      const deck = await entry.build();
      total = deck.sections.reduce((sum, s) => sum + (s.questions?.length ?? 0), 0);
    }
  } catch {
    total = null;
  }
  totalCache.set(key, total);
  return total;
}

/**
 * Resumo completo do próprio aluno, agrupado por agência → licença →
 * matéria, com o histórico datado de sessões por licença. Retorna
 * null quando as tabelas ainda não existem (fail-soft: a página cai
 * pro progresso local do aparelho, como era antes).
 */
export async function getProgressSummary(userId: string): Promise<ProgressSummary | null> {
  let scoreRows: ScoreAggRow[];
  let sessionRows: SessionRowDb[];
  try {
    scoreRows = await prisma.$queryRaw<ScoreAggRow[]>`
      SELECT "world" AS "world", "moduleId" AS "moduleId",
             COUNT(*)::int AS "seen",
             SUM(CASE WHEN "score" >= ${MASTERED_MIN_SCORE} THEN 1 ELSE 0 END)::int AS "mastered"
      FROM "StudyScore"
      WHERE "userId" = ${userId}
      GROUP BY "world", "moduleId"
    `;
    sessionRows = await prisma.$queryRaw<SessionRowDb[]>`
      SELECT "id", "world", "moduleId", "mode", "total", "correct", "pct", "createdAt"
      FROM "StudySession"
      WHERE "userId" = ${userId}
      ORDER BY "createdAt" DESC
      LIMIT 400
    `;
  } catch {
    return null; // tabelas ainda não existem em produção
  }

  const scoreByWorldModule = new Map<string, ScoreAggRow>();
  for (const r of scoreRows) scoreByWorldModule.set(`${r.world}/${r.moduleId}`, r);

  const sessionsByWorld = new Map<string, SessionRowDb[]>();
  for (const r of sessionRows) {
    const arr = sessionsByWorld.get(r.world) ?? [];
    arr.push(r);
    sessionsByWorld.set(r.world, arr);
  }

  const buildWorld = async (
    worldKey: string,
    modules: { moduleId: string; total: number | null }[],
  ): Promise<ProgressWorldSummary> => {
    const allSessions = sessionsByWorld.get(worldKey) ?? [];
    const moduleSummaries: ProgressModuleSummary[] = [];
    // Módulos do registro + módulos que só aparecem nos dados (FAM).
    const moduleIds = new Set<string>(modules.map((m) => m.moduleId));
    for (const r of scoreRows) if (r.world === worldKey) moduleIds.add(r.moduleId);
    for (const s of allSessions) moduleIds.add(s.moduleId);

    for (const moduleId of moduleIds) {
      const reg = modules.find((m) => m.moduleId === moduleId);
      const agg = scoreByWorldModule.get(`${worldKey}/${moduleId}`);
      const seen = agg?.seen ?? 0;
      const mastered = agg?.mastered ?? 0;
      const total = reg ? reg.total : null;
      const modSessions = allSessions.filter((s) => s.moduleId === moduleId);
      const tests = modSessions.filter((s) => s.mode === 'test');
      // allSessions vem em ordem decrescente de data.
      const latestTestPct = tests.length > 0 ? tests[0].pct : null;
      const firstTestPct = tests.length > 0 ? tests[tests.length - 1].pct : null;
      // Média por prova (16/dez/2026): só provas QUALIFICANTES —
      // teste com o total da prova de deck inteiro, a mesma régua de
      // completude do Personal Best (expectedFullDeckTestTotal).
      // Sem registro (FAM) ou sem total de deck legível: campos null.
      let examCount: number | null = null;
      let bestExamPct: number | null = null;
      let avgExamPct: number | null = null;
      let recentAvgExamPct: number | null = null;
      let passMark: number | null = null;
      let examSeries: ProgressExamPoint[] | null = null;
      const regModule = progressModule(worldKey, moduleId);
      if (regModule && total !== null && total > 0) {
        const expectedTotal = expectedFullDeckTestTotal(regModule.testQuestions, total);
        const qualifying = tests.filter((s) => s.total === expectedTotal);
        // Série do gráfico de evolução: as mesmas qualificantes, em
        // ordem de data CRESCENTE (qualifying vem mais recente →
        // mais antiga, como allSessions).
        examSeries = qualifying
          .slice()
          .reverse()
          .map((s) => ({ date: s.createdAt.toISOString(), pct: s.pct }));
        examCount = qualifying.length;
        passMark = getExamConfig(worldKey).passMark;
        if (qualifying.length > 0) {
          bestExamPct = Math.max(...qualifying.map((s) => s.pct));
          avgExamPct = Math.round(
            qualifying.reduce((sum, s) => sum + s.pct, 0) / qualifying.length,
          );
          const recent = qualifying.slice(0, 10); // já vem mais recente → mais antiga
          recentAvgExamPct = Math.round(
            recent.reduce((sum, s) => sum + s.pct, 0) / recent.length,
          );
        }
      }
      if (seen === 0 && modSessions.length === 0) continue;
      moduleSummaries.push({
        moduleId,
        total,
        seen,
        mastered,
        pctMastered: total && total > 0 ? Math.round((mastered / total) * 100) : null,
        tests: tests.length,
        practices: modSessions.length - tests.length,
        practicedQuestions: modSessions
          .filter((s) => s.mode !== 'test')
          .reduce((sum, s) => sum + s.total, 0),
        firstTestPct,
        latestTestPct,
        examCount,
        bestExamPct,
        avgExamPct,
        recentAvgExamPct,
        passMark,
        examSeries,
      });
    }

    const sessions: ProgressSessionRow[] = allSessions
      .slice(0, SESSIONS_PER_WORLD)
      .map((s) => ({
        id: s.id,
        moduleId: s.moduleId,
        mode: s.mode === 'test' ? 'test' : 'practice',
        total: s.total,
        correct: s.correct,
        pct: s.pct,
        createdAt: s.createdAt.toISOString(),
      }));

    return { world: worldKey, modules: moduleSummaries, sessions };
  };

  const agencies: ProgressAgencySummary[] = [];
  for (const agency of PROGRESS_AGENCIES) {
    const worlds: ProgressWorldSummary[] = [];
    for (const w of PROGRESS_WORLDS.filter((x) => x.agency === agency.key)) {
      const mods = await Promise.all(
        w.modules.map(async (m) => ({
          moduleId: m.moduleId,
          total: await moduleTotal(m.deckLicense, m.deckModule),
        })),
      );
      const summary = await buildWorld(w.key, mods);
      if (summary.modules.length > 0 || summary.sessions.length > 0) worlds.push(summary);
    }
    // Mundo FAM (linha irmã): módulos dinâmicos, sem total de banco.
    if (agency.key === 'ame') {
      const fam = await buildWorld(FAM_WORLD_KEY, []);
      if (fam.modules.length > 0 || fam.sessions.length > 0) worlds.push(fam);
    }
    if (worlds.length > 0) agencies.push({ agency: agency.key, worlds });
  }

  return { agencies };
}
