// src/lib/sampleQuiz.server.ts
//
// SERVER-ONLY: o quiz público de amostra AME (Transport Canada).
//
// Desenho (decisão do dono, 22/dez/2026 — "banco só da amostra"):
//  - A amostra tem um banco PRÓPRIO e fechado: 30 questões originais
//    da casa escritas só para ela, em data/sample/sample-quiz.json.
//    Os bancos reais NUNCA alimentam a amostra e a amostra nunca lê
//    os bancos reais — quem abusar da amostra do lado de fora só faz
//    circular estas 30 questões de sacrifício.
//  - Cada tentativa sorteia 10 das 30, com a ordem das questões e a
//    ordem das opções baralhadas (as opções mantêm os ids originais
//    A–D para a verificação no servidor ser stateless; o cliente
//    mostra as letras pela posição). Guarda permanente:
//    scripts/test-sample-quiz-bank.mjs.
//  - As respostas NUNCA viajam para o cliente: o GET serve as questões
//    sem correctOptionId/explicação; a verificação é feita no servidor
//    (POST /api/sample-quiz), uma resposta de cada vez, com feedback
//    imediato — o cliente nunca declara a nota.
//  - Sem registo, sem sessão, sem consumo de uso de estudo: é uma
//    amostra pública, por desenho. O banco completo continua atrás
//    da porta de sempre (/api/study/deck).

import 'server-only';

import fs from 'fs/promises';
import path from 'path';

import type { RawQuestion } from '@/components/study/AdvancedEngine';

/** Ficheiro ÚNICO da amostra — a única fonte que esta rota lê. */
export const SAMPLE_BANK_FILE = path.join('data', 'sample', 'sample-quiz.json');

/** Questões sorteadas por tentativa. */
export const SAMPLE_DRAW = 10;

let cache: RawQuestion[] | null = null;

async function loadSamplePool(): Promise<RawQuestion[]> {
  if (cache) return cache;
  const abs = path.join(process.cwd(), SAMPLE_BANK_FILE);
  const parsed: unknown = JSON.parse(await fs.readFile(abs, 'utf-8'));
  if (!Array.isArray(parsed)) throw new Error('sample bank is not an array');
  cache = parsed as RawQuestion[];
  return cache;
}

function shuffled<T>(arr: readonly T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export type SampleQuestion = {
  id: string;
  stem: string;
  options: { id: string; text: string }[];
  sectionTitle: string;
  topicTitle: string;
};

/**
 * Uma tentativa da amostra: 10 questões sorteadas das 30 do banco da
 * amostra, ordem das questões e das opções baralhada, SEM respostas
 * nem explicações.
 */
export async function getSampleQuestions(): Promise<SampleQuestion[]> {
  const pool = await loadSamplePool();
  return shuffled(pool)
    .slice(0, SAMPLE_DRAW)
    .map((q) => ({
      id: q.id,
      stem: q.stem,
      options: shuffled(q.options).map((o) => ({ id: o.id, text: o.text })),
      sectionTitle: q.tcSectionTitle ?? '',
      topicTitle: q.tcTopicTitle ?? '',
    }));
}

export type SampleCheck = {
  correct: boolean;
  correctOptionId: string;
  correctText: string;
  explanation: string;
  /** Refutação da opção escolhida quando a resposta está errada. */
  chosenWhyWrong: string | null;
  reference: string | null;
};

/**
 * Verificação de UMA resposta no servidor. Devolve null quando o id
 * não pertence ao banco da amostra (o endpoint responde 404).
 */
export async function checkSampleAnswer(
  questionId: string,
  optionId: string,
): Promise<SampleCheck | null> {
  const pool = await loadSamplePool();
  const q = pool.find((item) => item.id === questionId);
  if (!q) return null;
  const correct = q.correctOptionId === optionId;
  const correctOption = q.options.find((o) => o.id === q.correctOptionId);
  const ref = q.references?.[0];
  // Alguns locators já abrem com o nome do documento — nesse caso o
  // locator sozinho é a citação; senão, documento + locator.
  const reference =
    ref?.locator && ref?.doc && ref.locator.includes(ref.doc)
      ? ref.locator
      : ref?.doc && ref?.locator
        ? `${ref.doc} — ${ref.locator}`
        : (ref?.locator ?? ref?.doc ?? null);
  return {
    correct,
    correctOptionId: q.correctOptionId,
    correctText: correctOption?.text ?? '',
    explanation: q.explanation?.correct ?? '',
    chosenWhyWrong: correct
      ? null
      : (q.explanation?.whyOthersAreWrong?.[optionId as RawQuestion['correctOptionId']] ?? null),
    reference,
  };
}
