import 'server-only';

// Math for Mechanics — lado do SERVIDOR (21/dez/2026, fecho do furo
// §2.3 da auditoria de acessos): os módulos de dados (sheets.mjs +
// sheets-level0..5.mjs, com as funções gen) são importados SÓ aqui e
// pelas páginas de servidor. Os componentes de cliente pedem a folha
// a /api/math/* — o curso inteiro deixou de viajar nos bundles.
// A vista servida traz prompt/unidade/svg e, nos ex. 1–3, os passos
// que o backward fading já mostrava ao aluno; respostas, armadilhas
// e passos dos exercícios solo NUNCA saem do servidor — a correção
// e a escada de dicas resolvem-se cá dentro, item a item.
import {
  SHEETS,
  generateSheet,
  checkAnswer,
  fadingSteps,
  hintLadder,
  sheetSequence,
  type MathSheet,
} from './sheets.mjs';
import type {
  MathCheckResult,
  MathHintRung,
  MathItemView,
  MathSheetPayload,
} from './client';

export function findMathSheet(id: string): MathSheet | null {
  return SHEETS.find((s) => s.id === String(id)) ?? null;
}

function generated(sheet: MathSheet, seed: string) {
  return generateSheet(sheet, seed);
}

export function buildMathSheetPayload(
  sheet: MathSheet,
  seed: string,
): MathSheetPayload {
  const all = generated(sheet, seed);
  return {
    sheet: {
      id: sheet.id,
      title: sheet.title,
      level: sheet.level,
      en: sheet.en,
      objective: sheet.objective,
      scenario: sheet.scenario,
      idea: sheet.idea,
      formula: sheet.formula,
      method: sheet.method,
    },
    sequence: sheetSequence(sheet.id),
    exercises: all.map((ex, i) => ({
      index: i,
      prompt: ex.prompt,
      unit: ex.unit,
      ...(ex.svg ? { svg: ex.svg } : {}),
      fade: i < 3 ? fadingSteps(ex, i) : null,
    })),
  };
}

export function mathItemViews(
  items: { sheetId: string; seed: string; index: number }[],
): (MathItemView | null)[] {
  return items.map((it) => {
    const sheet = findMathSheet(it.sheetId);
    if (!sheet) return null;
    const ex = generated(sheet, it.seed)[it.index];
    if (!ex) return null;
    return {
      sheetId: sheet.id,
      title: sheet.title,
      seed: it.seed,
      index: it.index,
      prompt: ex.prompt,
      unit: ex.unit,
      ...(ex.svg ? { svg: ex.svg } : {}),
    };
  });
}

export function checkMathItems(
  items: {
    sheetId: string;
    seed: string;
    index: number;
    answer: string;
    reveal?: boolean;
  }[],
): MathCheckResult[] {
  return items.map((it) => {
    const sheet = findMathSheet(it.sheetId);
    if (!sheet) return { ok: false, kind: 'wrong', msg: 'Folha não encontrada.' };
    const ex = generated(sheet, it.seed)[it.index];
    if (!ex) return { ok: false, kind: 'wrong', msg: 'Exercício não encontrado.' };
    return checkAnswer(ex, it.answer ?? '', { reveal: !!it.reveal });
  });
}

export function mathHintRung(
  sheetId: string,
  seed: string,
  index: number,
  level: number,
): MathHintRung | null {
  const sheet = findMathSheet(sheetId);
  if (!sheet) return null;
  const all = generated(sheet, seed);
  const ex = all[index];
  if (!ex) return null;
  const ladder = hintLadder(ex, all[0] ?? null);
  return (ladder[level - 1] as MathHintRung) ?? null;
}
