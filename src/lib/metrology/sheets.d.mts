// Declarações de tipos do motor Metrology for Mechanics
// (sheets.mjs, copiado verbatim do programa aprovado pelo Charles
// em 20/dez/2026 — 42 folhas, 6 níveis). O motor continua JS puro
// e determinístico por semente; isto só dá tipos a quem o importa.
export interface MetrologyTrap {
  value: number;
  msg: string;
}
export interface MetrologyExercise {
  prompt: string;
  answer: number;
  unit: string;
  steps: string[];
  hint: string;
  tol?: number;
  absTol?: number;
  traps?: MetrologyTrap[];
  svg?: string;
}
export interface MetrologySheet {
  id: string;
  level: string;
  title: string;
  en: string;
  idea: string;
  formula: string;
  method: string;
  /** A única mudança desta folha vs a anterior (passo marginal). */
  change: string;
  lock?: number;
  gen: (r: () => number, i: number) => MetrologyExercise;
}
export interface MetrologyCheckResult {
  ok: boolean;
  kind: 'ok' | 'blank' | 'unit' | 'trap' | 'sign' | 'conversion' | 'wrong';
  msg: string;
}
export const SHEETS: MetrologySheet[];
export const LEVELS: string[];
export function makeSeed(sheetId: string, rand?: () => number): string;
export function generateWorkedExample(
  sheet: MetrologySheet,
  seed: string,
): MetrologyExercise;
export function generateParallelExample(
  sheet: MetrologySheet,
  seed: string,
  index: number,
  avoidPrompt?: string,
): MetrologyExercise;
export function generateSheet(
  sheet: MetrologySheet,
  seed: string,
): MetrologyExercise[];
export function generateReview(
  sheet: MetrologySheet,
  seed: string,
): MetrologyExercise;
export function generateShortSet(
  sheet: MetrologySheet,
  seed: string,
): MetrologyExercise[];
export function parseAnswer(
  raw: unknown,
): { value: number; unit: string } | null;
export function checkAnswer(
  ex: MetrologyExercise,
  raw: unknown,
): MetrologyCheckResult;
export const SOLO_PASS: number;
export function sheetScore(
  results: MetrologyCheckResult[],
  hintLevels?: number[],
): {
  guided: number;
  solo: number;
  soloRaw: number;
  total: number;
  qualifies: boolean;
};
export function fmt(n: number, d?: number): string;
