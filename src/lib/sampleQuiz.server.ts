// src/lib/sampleQuiz.server.ts
//
// SERVER-ONLY: o quiz público de amostra AME (Transport Canada) —
// item 1 do plano de ataque aprovado pelo dono em 16/dez/2026
// (benchmark PART66Online: o concorrente abre com um demo quiz grátis
// sem registo; a nossa porta de entrada equivalente, na família AME
// por correcção do dono de 16/dez/2026 ~10:12).
//
// Desenho:
//  - 10 questões REAIS do banco AME M, escolhidas a dedo (uma por área
//    clássica do exame M: aerodinâmica, estruturas, hidráulica,
//    combustível, eléctrica, motores alternativos, hélices, hardware,
//    corrosão, factores humanos), todas com explicação completa e
//    refutação de cada distractor no banco.
//  - As respostas NUNCA viajam para o cliente: o GET serve as questões
//    sem correctOptionId/explicação; a verificação é feita no servidor
//    (POST /api/sample-quiz), uma resposta de cada vez, com feedback
//    imediato — o mesmo padrão de verificação no servidor das
//    medalhas de curso (o cliente nunca declara a nota).
//  - Sem registo, sem sessão, sem consumo de uso de estudo: é uma
//    amostra pública de 10 itens fixos, por desenho. O banco completo
//    continua atrás da porta de sempre (/api/study/deck).

import 'server-only';

import fs from 'fs/promises';
import path from 'path';

import type { RawQuestion } from '@/components/study/AdvancedEngine';

/** As 10 questões da amostra, na ordem de apresentação. */
export const SAMPLE_QUIZ_IDS: readonly string[] = [
  'AF-110-002', // Basic Aerodynamics — as quatro forças em voo nivelado
  'AF-120-001', // Aircraft Structures — brinelling
  'AF-220-001', // Hydraulic Systems — Pascal: força = pressão × área
  'AF-250-001', // Fuel Systems — peso de um galão de avgas
  'AF-270-001', // Electrical Systems — carga da bateria de chumbo-ácido
  'PP-310-002', // Reciprocating Engines — os cinco eventos do ciclo
  'PP-420-002', // Propellers — a face da pá
  'SP-030-002', // Aircraft Hardware — a marca do rebite AD
  'SP-060-002', // Corrosion — pitting no alumínio
  'SP-HF-002', // Human Factors — erro de comissão
];

const BANK_DIRS = ['airframe', 'powerplant', 'standard_practices'] as const;

let cache: Map<string, RawQuestion> | null = null;

async function loadSampleBank(): Promise<Map<string, RawQuestion>> {
  if (cache) return cache;
  const byId = new Map<string, RawQuestion>();
  const wanted = new Set(SAMPLE_QUIZ_IDS);
  for (const dir of BANK_DIRS) {
    const abs = path.join(process.cwd(), 'data', 'm', dir);
    const files = (await fs.readdir(abs)).filter((f) => f.endsWith('.json'));
    for (const file of files) {
      const parsed: unknown = JSON.parse(await fs.readFile(path.join(abs, file), 'utf-8'));
      if (!Array.isArray(parsed)) continue; // metadata.json não é banco
      for (const q of parsed as RawQuestion[]) {
        if (q && typeof q.id === 'string' && wanted.has(q.id)) byId.set(q.id, q);
      }
    }
  }
  cache = byId;
  return byId;
}

export type SampleQuestion = {
  id: string;
  stem: string;
  options: { id: string; text: string }[];
  sectionTitle: string;
  topicTitle: string;
};

/** As 10 questões públicas, SEM respostas nem explicações. */
export async function getSampleQuestions(): Promise<SampleQuestion[]> {
  const byId = await loadSampleBank();
  const out: SampleQuestion[] = [];
  for (const id of SAMPLE_QUIZ_IDS) {
    const q = byId.get(id);
    if (!q) continue;
    out.push({
      id: q.id,
      stem: q.stem,
      options: q.options.map((o) => ({ id: o.id, text: o.text })),
      sectionTitle: q.tcSectionTitle ?? '',
      topicTitle: q.tcTopicTitle ?? '',
    });
  }
  return out;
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
 * não pertence à amostra (o endpoint responde 404).
 */
export async function checkSampleAnswer(
  questionId: string,
  optionId: string,
): Promise<SampleCheck | null> {
  if (!SAMPLE_QUIZ_IDS.includes(questionId)) return null;
  const byId = await loadSampleBank();
  const q = byId.get(questionId);
  if (!q) return null;
  const correct = q.correctOptionId === optionId;
  const correctOption = q.options.find((o) => o.id === q.correctOptionId);
  const ref = q.references?.[0];
  // Alguns locators do banco já abrem com o nome do documento — nesse
  // caso o locator sozinho é a citação; senão, documento + locator.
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
