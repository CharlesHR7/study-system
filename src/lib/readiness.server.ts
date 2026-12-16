// src/lib/readiness.server.ts
//
// SERVER-ONLY: o Exam Readiness Check (item 3 do plano de ataque
// aprovado pelo dono em 16/dez/2026; formato espelhado do benchmark
// PART66Online: 20 questões em 20 minutos, diagnóstico rápido).
//
// Desenho:
//  - Diagnóstico cronometrado para contas registadas (grátis; NÃO
//    consome o uso de estudo nem o teste semanal do nível gratuito —
//    é um formato próprio, misto de módulos, distinto do TESTE de
//    módulo do motor de estudo).
//  - Sorteio de 20 questões dos módulos ABERTOS da trilha escolhida
//    (flags 'active' — a mesma derivação de trackAvailability), em
//    round-robin por módulo para o diagnóstico cobrir a trilha.
//  - As respostas NUNCA viajam para o cliente: o GET serve as
//    questões sem correctOptionId/explicação; a pontuação é
//    recomputada no servidor a partir das respostas (POST), como nas
//    Provas Finais de curso.
//  - O resultado é um RESUMO (nota, aprovado/não aprovado contra o
//    corte real Part-66 de 75%, e o desempenho por módulo) — sem
//    revisão questão a questão nem chave de respostas: é um
//    diagnóstico, não uma via de extracção do banco.
//  - Sem persistência: nada é gravado; o aluno pode repetir.

import 'server-only';

import { getEasaTrack, trackAvailability, type EasaLicenceId } from '@/lib/easa';
import { getDeckBuilder } from '@/lib/study/decks.server';
import type { RawQuestion } from '@/components/study/AdvancedEngine';

export const READINESS_QUESTION_COUNT = 20;
export const READINESS_SECONDS = 20 * 60;
/** Corte real Part-66 (Appendix II): 75%. */
export const READINESS_PASS_MARK = 75;

export type ReadinessQuestion = {
  id: string;
  stem: string;
  options: { id: string; text: string }[];
  moduleNumber: number;
  moduleTitle: string;
};

type PoolItem = {
  q: RawQuestion;
  moduleId: string;
  moduleNumber: number;
  moduleTitle: string;
};

async function buildPool(licenceId: EasaLicenceId): Promise<PoolItem[]> {
  const { available } = trackAvailability(licenceId);
  const pool: PoolItem[] = [];
  for (const mod of available) {
    const entry = getDeckBuilder(licenceId, mod.id);
    if (!entry) continue;
    const deck = await entry.build();
    for (const section of deck.sections) {
      for (const q of section.questions) {
        pool.push({ q, moduleId: mod.id, moduleNumber: mod.number, moduleTitle: mod.title });
      }
    }
  }
  return pool;
}

function shuffle<T>(items: T[], rng: () => number): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Sorteio do diagnóstico: round-robin pelos módulos abertos (cada
 * módulo baralhado) até READINESS_QUESTION_COUNT questões; ordem
 * final baralhada. Devolve também os metadados por questão.
 */
export async function drawReadiness(
  licenceId: EasaLicenceId,
  rng: () => number = Math.random,
): Promise<ReadinessQuestion[]> {
  const pool = await buildPool(licenceId);
  const byModule = new Map<string, PoolItem[]>();
  for (const item of pool) {
    const list = byModule.get(item.moduleId) ?? [];
    list.push(item);
    byModule.set(item.moduleId, list);
  }
  const queues = [...byModule.values()].map((list) => shuffle(list, rng));
  const drawn: PoolItem[] = [];
  let progressed = true;
  while (drawn.length < READINESS_QUESTION_COUNT && progressed) {
    progressed = false;
    for (const queue of queues) {
      if (drawn.length >= READINESS_QUESTION_COUNT) break;
      const next = queue.shift();
      if (next) {
        drawn.push(next);
        progressed = true;
      }
    }
  }
  return shuffle(drawn, rng).map((item) => ({
    id: item.q.id,
    stem: item.q.stem,
    options: item.q.options.map((o) => ({ id: o.id, text: o.text })),
    moduleNumber: item.moduleNumber,
    moduleTitle: item.moduleTitle,
  }));
}

export type ReadinessModuleScore = {
  moduleNumber: number;
  moduleTitle: string;
  correct: number;
  total: number;
  pct: number;
};

export type ReadinessScore = {
  correct: number;
  total: number;
  pct: number;
  passMark: number;
  passed: boolean;
  perModule: ReadinessModuleScore[];
  /** Módulos do sorteio abaixo do corte — as "áreas a reforçar". */
  weakModules: ReadinessModuleScore[];
};

/**
 * Pontuação no servidor: conta SÓ as questões submetidas que existem
 * no pool da trilha (máx. READINESS_QUESTION_COUNT, sem duplicados);
 * não respondidas (optionId null) contam como erradas.
 */
export async function scoreReadiness(
  licenceId: EasaLicenceId,
  answers: { questionId: string; optionId: string | null }[],
): Promise<ReadinessScore> {
  const pool = await buildPool(licenceId);
  const byId = new Map(pool.map((item) => [item.q.id, item]));

  const seen = new Set<string>();
  const perModule = new Map<string, ReadinessModuleScore & { moduleId: string }>();
  let correct = 0;
  let total = 0;

  for (const a of answers) {
    if (!a || typeof a.questionId !== 'string' || seen.has(a.questionId)) continue;
    const item = byId.get(a.questionId);
    if (!item) continue;
    seen.add(a.questionId);
    total += 1;
    if (total > READINESS_QUESTION_COUNT) break;

    const key = item.moduleId;
    const entry =
      perModule.get(key) ??
      {
        moduleId: key,
        moduleNumber: item.moduleNumber,
        moduleTitle: item.moduleTitle,
        correct: 0,
        total: 0,
        pct: 0,
      };
    entry.total += 1;
    if (a.optionId != null && a.optionId === item.q.correctOptionId) {
      correct += 1;
      entry.correct += 1;
    }
    perModule.set(key, entry);
  }

  const modules = [...perModule.values()]
    .map(({ moduleId: _moduleId, ...rest }) => ({
      ...rest,
      pct: rest.total > 0 ? Math.round((rest.correct / rest.total) * 100) : 0,
    }))
    .sort((a, b) => a.moduleNumber - b.moduleNumber);

  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
  return {
    correct,
    total,
    pct,
    passMark: READINESS_PASS_MARK,
    passed: total > 0 && pct >= READINESS_PASS_MARK,
    perModule: modules,
    weakModules: modules.filter((m) => m.pct < READINESS_PASS_MARK),
  };
}

/** Trilhas válidas do diagnóstico (as quatro do EASA One). */
export function isReadinessTrack(v: string): v is EasaLicenceId {
  return getEasaTrack(v) != null;
}
