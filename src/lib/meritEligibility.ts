// src/lib/meritEligibility.ts
//
// Missão 4 · F3 — elegibilidade de mérito, LÓGICA PURA (sem imports,
// sem banco): o servidor recebe o identificador de uma sessão de
// estudo e decide SÓ a partir da StudySession gravada — o cliente já
// não declara score nem fullDeck. Testada por
// scripts/test-merit-eligibility.mjs com sessões fabricadas.
//
// A régua (dono, 2/dez/2026 + Missão 4):
//   - a sessão tem de ser do próprio utilizador e de modo 'test';
//   - mundo e módulo da sessão têm de coincidir com o reporte
//     (world = licença, examKey = moduleId);
//   - score RECOMPUTADO da sessão: round(100 × correct / total) > 90;
//   - COMPLETUDE recomputada: a prova do regulador tira
//     min(testQuestions, totalDoDeck) questões do deck — uma sessão
//     com esse total nasceu da seleção do deck INTEIRO; uma volta
//     parcial (seleção por tópicos) produz um total menor e não casa.
//     testQuestions vem do registro (lib/progress.ts, espelho do
//     defaultTestQuestionCount das páginas) e totalDoDeck de
//     decks.server.ts — ambos do servidor.

export type MeritSessionSnapshot = {
  world: string;
  moduleId: string;
  mode: string;
  total: number;
  correct: number;
};

export type MeritEvaluation =
  | { ok: true; score: number }
  | {
      ok: false;
      reason:
        | 'session_not_found'
        | 'session_mismatch'
        | 'not_a_test'
        | 'below_threshold'
        | 'partial_deck'
        | 'deck_unknown';
    };

/** Nº de questões esperado numa prova de deck inteiro deste módulo. */
export function expectedFullDeckTestTotal(testQuestions: number, deckTotal: number): number {
  return Math.min(testQuestions, deckTotal);
}

export function evaluateMeritSession(args: {
  session: MeritSessionSnapshot | null;
  world: string;
  examKey: string;
  testQuestions: number | null;
  deckTotal: number | null;
}): MeritEvaluation {
  const s = args.session;
  if (!s) return { ok: false, reason: 'session_not_found' };
  if (s.world !== args.world || s.moduleId !== args.examKey) {
    return { ok: false, reason: 'session_mismatch' };
  }
  if (s.mode !== 'test') return { ok: false, reason: 'not_a_test' };
  if (
    !Number.isFinite(s.total) ||
    !Number.isFinite(s.correct) ||
    s.total <= 0 ||
    s.correct < 0 ||
    s.correct > s.total
  ) {
    return { ok: false, reason: 'session_mismatch' };
  }
  const score = Math.round((s.correct / s.total) * 100);
  if (score <= 90) return { ok: false, reason: 'below_threshold' };
  if (args.testQuestions === null || args.deckTotal === null) {
    return { ok: false, reason: 'deck_unknown' };
  }
  if (s.total !== expectedFullDeckTestTotal(args.testQuestions, args.deckTotal)) {
    return { ok: false, reason: 'partial_deck' };
  }
  return { ok: true, score };
}
