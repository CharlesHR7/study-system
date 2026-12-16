// src/lib/optionShuffle.ts
//
// Embaralhamento das alternativas de cada questão, LÓGICA PURA
// (sem imports, sem React): o motor de estudo (AdvancedEngine)
// serve cada questão com as letras A–D permutadas, para o aluno
// não decorar posições. Testada por
// scripts/test-answer-sheet-space.mjs.
//
// ⚠️ O ESPAÇO DAS LETRAS (defeito crítico de 16/dez/2026):
// a questão SERVIDA vive no espaço EXIBIDO (letras permutadas);
// o banco — e o servidor, que recomputa a folha de respostas
// contra o gabarito do deck (HIGH-1, 7/dez/2026) — vive no espaço
// do BANCO (letras originais). Entre 7 e 16/dez/2026 a folha viajava
// no espaço exibido e o servidor recomputava contra o espaço do
// banco: coincidência ~25% → as notas de teste gravadas colapsaram
// para o acaso (a prova de 87% do dono gravou 18%).
//
// A correcção: shuffleQuestionOptions devolve, junto da questão
// permutada, o mapa INVERSO `displayToBankKey` (letra exibida →
// letra do banco). Quem monta a folha de respostas converte cada
// `chosen` por esse mapa ANTES de enviar — a folha passa a viajar
// no espaço do banco e a recomputação anti-fraude do servidor
// (que se MANTÉM) volta a medir a prova verdadeira.

/** Embaralha um array (Fisher–Yates); `random` injectável p/ testes. */
export function shuffleArray<T>(array: T[], random: () => number = Math.random): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Forma mínima de uma questão permutável (letras como strings). */
export interface ShuffleableQuestion {
  options: Record<string, string>;
  correctAnswer: string;
  explanation?: {
    correct?: string;
    whyOthersAreWrong?: Partial<Record<string, string>>;
  };
}

/** Questão servida: a permutada + o mapa inverso exibida → banco. */
export type ShuffledQuestion<T> = T & {
  /** letra EXIBIDA → letra do BANCO (identidade da alternativa). */
  displayToBankKey: Record<string, string>;
};

/**
 * Permuta as alternativas de uma questão e remapeia tudo o que é
 * chaveado por letra (correctAnswer e explanation.whyOthersAreWrong)
 * para o espaço exibido. O mapa inverso vai anexo ao resultado:
 * é ele que permite à folha de respostas voltar ao espaço do banco.
 */
export function shuffleQuestionOptions<T extends ShuffleableQuestion>(
  question: T,
  random: () => number = Math.random,
): ShuffledQuestion<T> {
  const entries = Object.entries(question.options);
  const shuffled = shuffleArray(entries, random);

  const newOptions: Record<string, string> = { A: '', B: '', C: '', D: '' };
  const newKeys: string[] = ['A', 'B', 'C', 'D'];

  let newCorrect: string = 'A';
  // old display letter (banco) -> new display letter (exibida), para
  // tudo o que é chaveado por letra de opção.
  const keyMap: Record<string, string> = {};
  // Inverso: letra exibida -> letra do banco.
  const displayToBankKey: Record<string, string> = {};

  shuffled.forEach(([oldKey, text], idx) => {
    const newKey = newKeys[idx];
    newOptions[newKey] = text;
    keyMap[oldKey] = newKey;
    displayToBankKey[newKey] = oldKey;
    if (oldKey === question.correctAnswer) {
      newCorrect = newKey;
    }
  });

  // whyOthersAreWrong é chaveado pelas letras ORIGINAIS do banco.
  // Remapear pela mesma permutação, senão a lista "porque as outras
  // estão erradas" emparelha cada letra exibida com o texto errado
  // (ou perde-o) depois do embaralhamento.
  let explanation = question.explanation;
  if (explanation?.whyOthersAreWrong) {
    const remapped: Partial<Record<string, string>> = {};
    Object.entries(explanation.whyOthersAreWrong).forEach(([oldKey, text]) => {
      const nk = keyMap[oldKey];
      if (nk) remapped[nk] = text;
    });
    explanation = { ...explanation, whyOthersAreWrong: remapped };
  }

  return {
    ...question,
    options: newOptions,
    correctAnswer: newCorrect,
    explanation,
    displayToBankKey,
  } as ShuffledQuestion<T>;
}

/**
 * Converte a letra ESCOLHIDA pelo aluno (espaço exibido) para a
 * letra do BANCO, pelo mapa inverso da questão servida. Sem mapa
 * (questão não permutada por esta função), devolve a própria letra
 * — o espaço já é o do banco.
 */
export function toBankKey(
  displayToBankKey: Record<string, string> | undefined | null,
  displayedKey: string,
): string {
  if (!displayToBankKey) return displayedKey;
  return displayToBankKey[displayedKey] ?? displayedKey;
}
