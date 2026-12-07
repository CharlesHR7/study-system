// src/lib/courseFinal.ts
//
// Prova Final de curso — LÓGICA PURA (sem imports de servidor, sem
// banco): sorteio estratificado, recomputação do score a partir das
// respostas, atualização do standing e intervalo entre tentativas.
// É a peça que torna a medalha infalsificável pelo cliente: o cliente
// nunca declara nota — apresenta respostas a uma sessão sorteada e
// gravada NO SERVIDOR, e o servidor recomputa tudo (padrão F3 das
// medalhas de mérito). Testada por scripts/test-course-medals.mjs.
//
// Blueprint HF1 (Fase 1, auditado 02+03 no parecer K-17): 40 questões,
// 5 por módulo × 8 módulos, do pool auditado do curso (117 itens);
// os módulos 3 e 4 (Dirty Dozen I e II) entram com o seu peso
// estrutural de 10/40 — a cobertura dos factores nasce da
// estratificação por módulo.

import { tierForScore, type CourseTier } from './courseMedals';

/** Intervalo mínimo entre tentativas submetidas: 24 h. */
export const FINAL_RETRY_INTERVAL_MS = 24 * 60 * 60 * 1000;

/** Validade de uma sessão aberta (retomar ou expirar): 24 h. */
export const FINAL_SESSION_TTL_MS = 24 * 60 * 60 * 1000;

/** RNG injetável (testes usam um determinístico). */
export type Rng = () => number;

function shuffle<T>(items: T[], rng: Rng): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Sorteio estratificado: `perModule` questões de cada módulo, sem
 * repetições, ordem final baralhada. Módulo com pool menor que
 * perModule entrega o que tem (nunca inventa nem repete).
 */
export function stratifiedDraw(
  pools: { moduleId: string; questionIds: string[] }[],
  perModule: number,
  rng: Rng = Math.random,
): string[] {
  const drawn: string[] = [];
  for (const pool of pools) {
    const unique = [...new Set(pool.questionIds)];
    drawn.push(...shuffle(unique, rng).slice(0, Math.max(0, perModule)));
  }
  return shuffle(drawn, rng);
}

export type FinalAnswer = { questionId: string; optionId: string };

/**
 * Recomputação do score: conta certas SÓ sobre as questões sorteadas
 * da sessão; respostas a questões fora do sorteio são ignoradas;
 * duplicadas contam uma vez (a primeira); não respondidas = erradas.
 */
export function scoreFinalAnswers(args: {
  drawnIds: string[];
  correctById: ReadonlyMap<string, string>;
  answers: FinalAnswer[];
}): { correct: number; total: number; pct: number } {
  const total = args.drawnIds.length;
  const drawn = new Set(args.drawnIds);
  const seen = new Set<string>();
  let correct = 0;
  for (const a of args.answers) {
    if (!a || typeof a.questionId !== 'string' || !drawn.has(a.questionId)) continue;
    if (seen.has(a.questionId)) continue;
    seen.add(a.questionId);
    if (args.correctById.get(a.questionId) === a.optionId) correct += 1;
  }
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
  return { correct, total, pct };
}

export type StandingState = {
  bestPct: number;
  bestTier: CourseTier | null;
  attemptsToBest: number;
  totalAttempts: number;
  bestAt: Date | null;
};

export const EMPTY_STANDING: StandingState = {
  bestPct: 0,
  bestTier: null,
  attemptsToBest: 0,
  totalAttempts: 0,
  bestAt: null,
};

/**
 * Atualização do standing após uma tentativa submetida. A tentativa
 * conta sempre; a melhor nota só sobe (nunca desce); attemptsToBest
 * regista EM QUE tentativa a melhor nota atual foi alcançada (empate
 * de nota não move attemptsToBest — a primeira vez é a que vale).
 */
export function applyAttempt(
  prev: StandingState,
  pct: number,
  passMark: number,
  at: Date,
): { standing: StandingState; tier: CourseTier | null; improved: boolean } {
  const tier = tierForScore(pct, passMark);
  const totalAttempts = prev.totalAttempts + 1;
  if (pct > prev.bestPct) {
    return {
      standing: {
        bestPct: pct,
        bestTier: tier ?? prev.bestTier,
        attemptsToBest: totalAttempts,
        totalAttempts,
        bestAt: at,
      },
      tier,
      improved: true,
    };
  }
  return {
    standing: { ...prev, totalAttempts },
    tier,
    improved: false,
  };
}

/** Pode iniciar nova tentativa? (24 h desde a última SUBMETIDA.) */
export function retryAllowed(lastSubmittedAt: Date | null, now: Date): boolean {
  if (!lastSubmittedAt) return true;
  return now.getTime() - lastSubmittedAt.getTime() >= FINAL_RETRY_INTERVAL_MS;
}

/** Instante em que a próxima tentativa abre (null = já aberta). */
export function nextRetryAt(lastSubmittedAt: Date | null, now: Date): Date | null {
  if (!lastSubmittedAt || retryAllowed(lastSubmittedAt, now)) return null;
  return new Date(lastSubmittedAt.getTime() + FINAL_RETRY_INTERVAL_MS);
}
