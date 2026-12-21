import 'server-only';

// Metrology for Mechanics — lado do SERVIDOR (21/dez/2026, fecho do
// furo §2.3 da auditoria de acessos): sheets.mjs e briefs.mjs (dados
// e geradores do curso) são importados SÓ aqui e pelas páginas de
// servidor. Os componentes de cliente pedem a folha a
// /api/metrology/* — o curso inteiro deixou de viajar nos bundles.
// A vista servida traz prompt/unidade/svg, o brief da ferramenta, o
// exemplo resolvido anotado e, nos ex. 1–3, os passos que o fading
// já mostrava; respostas, armadilhas e passos dos exercícios solo
// NUNCA saem do servidor — correção e escada de dicas resolvem-se
// cá dentro, item a item.
import {
  SHEETS,
  generateSheet,
  generateWorkedExample,
  generateParallelExample,
  checkAnswer,
  fmt,
  type MetrologySheet,
} from './sheets.mjs';
import { briefForSheet } from './briefs.mjs';
import { annotateSteps, fadingFor, hintLadder } from './method.mjs';
import type {
  MetrologyCheckResult,
  MetrologyHintRung,
  MetrologyItemView,
  MetrologySheetPayload,
} from './client';

export function findMetrologySheet(id: string): MetrologySheet | null {
  return SHEETS.find((s) => s.id === String(id)) ?? null;
}

export function buildMetrologySheetPayload(
  sheet: MetrologySheet,
  seed: string,
  set: 'sheet' | 'short',
): MetrologySheetPayload {
  const all = generateSheet(sheet, seed);
  const idx = SHEETS.findIndex((s) => s.id === sheet.id);
  const prevSheet = idx > 0 ? SHEETS[idx - 1] : null;
  const prev = prevSheet ? { id: prevSheet.id, title: prevSheet.title } : null;
  const base = {
    id: sheet.id,
    title: sheet.title,
    level: sheet.level,
    en: sheet.en,
    idea: sheet.idea,
    formula: sheet.formula,
    method: sheet.method,
    change: sheet.change,
  };
  if (set === 'short') {
    // Conjunto curto = generateShortSet do motor = generateSheet[3..7].
    return {
      sheet: base,
      prev,
      brief: null,
      example: null,
      exercises: all.slice(3, 8).map((ex, k) => ({
        index: k + 3,
        prompt: ex.prompt,
        unit: ex.unit,
        ...(ex.svg ? { svg: ex.svg } : {}),
        fade: null,
        annotated: null,
      })),
    };
  }
  const example = generateWorkedExample(sheet, seed);
  return {
    sheet: base,
    prev,
    brief: briefForSheet(sheet),
    example: {
      prompt: example.prompt,
      ...(example.svg ? { svg: example.svg } : {}),
      annotated: annotateSteps(example, sheet),
    },
    exercises: all.map((ex, i) => ({
      index: i,
      prompt: ex.prompt,
      unit: ex.unit,
      ...(ex.svg ? { svg: ex.svg } : {}),
      fade: i === 1 || i === 2 ? fadingFor(ex, i) : null,
      annotated: i === 0 ? annotateSteps(ex, sheet) : null,
    })),
  };
}

export function metrologyItemViews(
  items: { sheetId: string; seed: string; index: number }[],
): (MetrologyItemView | null)[] {
  return items.map((it) => {
    const sheet = findMetrologySheet(it.sheetId);
    if (!sheet) return null;
    const ex = generateSheet(sheet, it.seed)[it.index];
    if (!ex) return null;
    return {
      sheetId: sheet.id,
      title: sheet.title,
      level: sheet.level,
      seed: it.seed,
      index: it.index,
      prompt: ex.prompt,
      unit: ex.unit,
      ...(ex.svg ? { svg: ex.svg } : {}),
    };
  });
}

export function checkMetrologyItems(
  items: {
    sheetId: string;
    seed: string;
    index: number;
    answer: string;
    reveal?: 'player' | 'review';
  }[],
): MetrologyCheckResult[] {
  return items.map((it) => {
    const sheet = findMetrologySheet(it.sheetId);
    if (!sheet) return { ok: false, kind: 'wrong', msg: 'Folha não encontrada.' };
    const ex = generateSheet(sheet, it.seed)[it.index];
    if (!ex) return { ok: false, kind: 'wrong', msg: 'Exercício não encontrado.' };
    const res = checkAnswer(ex, it.answer ?? '');
    if (!res.ok && it.reveal === 'player') {
      return {
        ...res,
        msg: `${res.msg} Solução: ${ex.steps.join(' ')} Resposta: ${fmt(ex.answer)} ${ex.unit}. Refaça no rascunho e digite — este acerto não conta solo.`,
      };
    }
    if (!res.ok && it.reveal === 'review') {
      return {
        ...res,
        msg: `${res.msg} Solução: ${ex.steps.join(' ')} Resposta: ${ex.answer} ${ex.unit}.`,
      };
    }
    return res;
  });
}

export function metrologyHintRung(
  sheetId: string,
  seed: string,
  index: number,
  level: number,
): MetrologyHintRung | null {
  const sheet = findMetrologySheet(sheetId);
  if (!sheet) return null;
  const ex = generateSheet(sheet, seed)[index];
  if (!ex) return null;
  const parallel = generateParallelExample(sheet, seed, index, ex.prompt);
  const ladder = hintLadder(sheet, ex, parallel, fmt);
  return (ladder[level - 1] as MetrologyHintRung) ?? null;
}
