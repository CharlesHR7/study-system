// src/lib/meritEligibility.ts
//
// Missão 4 · F3 — elegibilidade de mérito, LÓGICA PURA (sem imports,
// sem banco): o servidor recebe o identificador de uma sessão de
// estudo e decide SÓ a partir da StudySession gravada — o cliente já
// não declara score nem fullDeck. Testada por
// scripts/test-merit-eligibility.mjs com sessões fabricadas.
// HIGH-1 (7/dez/2026): os total/correct da sessão deixaram de ser
// prova suficiente — o veredicto corre sobre a folha de respostas
// RECOMPUTADA pelo servidor (scoreAnswerSheet, abaixo).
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

// ---------------------------------------------------------------------
// HIGH-1 (trilho P1, autorizado 7/dez/2026) — folha de respostas.
//
// O F3 fechou a superfície (o cliente já não declara score), mas a
// StudySession em que o veredicto assenta continuava a nascer de
// total/correct DECLARADOS pelo cliente em /api/progress/report:
// dois POSTs fabricados (um a "gravar" uma sessão 90/90, outro a
// reportar mérito com a sessionKey) ainda cunhavam medalha. A
// correcção: o cliente apresenta a FOLHA DE RESPOSTAS da prova
// (uma entrada por questão servida; chosen = null nas não
// respondidas) e o servidor RECOMPUTA total/correct contra as
// chaves do deck que ELE serviu (decks.server.ts). A sessão gravada
// passa a guardar os números recomputados, e o veredicto de mérito
// corre sobre os números recomputados — nunca sobre os declarados.
//
// Regras puras da recomputação:
//   - entradas deduplicadas por questionId (a primeira vale);
//   - entradas com questionId fora do deck são ignoradas (não
//     inflam o total nem os acertos);
//   - chosen null (não respondida) conta no total, nunca no acerto;
//   - folha vazia / sem nenhuma entrada reconhecida → null (sem
//     prova, sem recomputação — nunca o contrário).
// ---------------------------------------------------------------------

export type AnswerSheetEntry = {
  questionId: string;
  chosen: string | null;
};

/**
 * Parse defensivo da folha vinda do cliente (puro): no máximo 2000
 * entradas; questionId truncado a 120 caracteres; chosen não-string
 * ou vazio vira null (não respondida). undefined = sem folha
 * utilizável (ausente, não-array, ou nenhuma entrada com id).
 */
export function parseAnswerSheet(raw: unknown): AnswerSheetEntry[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const out: AnswerSheetEntry[] = [];
  for (const e of raw.slice(0, 2000)) {
    const questionId = String((e as any)?.questionId ?? '').slice(0, 120);
    if (!questionId) continue;
    const chosenRaw = (e as any)?.chosen;
    out.push({
      questionId,
      chosen: typeof chosenRaw === 'string' && chosenRaw ? chosenRaw.slice(0, 8) : null,
    });
  }
  return out.length > 0 ? out : undefined;
}

export type AnswerSheetScore = {
  /** Questões reconhecidas (no deck), após dedup — o total da prova. */
  total: number;
  /** Acertos recomputados contra as chaves do servidor. */
  correct: number;
};

export function scoreAnswerSheet(
  deckKeys: ReadonlyMap<string, string>,
  answers: readonly AnswerSheetEntry[],
): AnswerSheetScore | null {
  if (!Array.isArray(answers) || answers.length === 0) return null;
  const seen = new Set<string>();
  let total = 0;
  let correct = 0;
  for (const a of answers) {
    const qid = typeof a?.questionId === 'string' ? a.questionId : '';
    if (!qid || seen.has(qid)) continue;
    seen.add(qid);
    const key = deckKeys.get(qid);
    if (key === undefined) continue; // fora do deck: ignorada
    total += 1;
    if (typeof a.chosen === 'string' && a.chosen === key) correct += 1;
  }
  if (total === 0) return null;
  return { total, correct };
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
