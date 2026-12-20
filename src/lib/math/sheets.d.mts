// Declarações de tipos do motor Math for Mechanics (sheets.mjs e
// sheets-level0..5.mjs, copiados verbatim do motor vanilla aprovado
// pelo Charles em 19–20/dez/2026). O motor em si continua JS puro e
// determinístico por semente; isto só dá tipos a quem o importa.
export interface MathTrap {
  value: number;
  msg: string;
}
export interface MathExercise {
  prompt: string;
  answer: number;
  unit: string;
  steps: string[];
  hint: string;
  tol?: number;
  absTol?: number;
  traps?: MathTrap[];
  altUnits?: Record<string, number>;
  svg?: string;
}
export interface MathSheet {
  id: string;
  n?: number | string;
  level: string;
  title: string;
  en: string;
  objective: string;
  scenario: string;
  idea: string;
  formula: string;
  method: string;
  gen: (r: () => number, i: number) => MathExercise;
}
export interface MathCheckResult {
  ok: boolean;
  kind: 'ok' | 'blank' | 'unit' | 'sign' | 'conversion' | 'operation' | 'trap' | 'wrong';
  msg: string;
}
export const SHEETS: MathSheet[];
export const LEVELS: string[];
export function makeSeed(sheetId: string, rand?: () => number): string;
export function generateSheet(sheet: MathSheet, seed: string): MathExercise[];
export function generateReview(sheet: MathSheet, seed: string): MathExercise;
export function parseAnswer(raw: unknown): { value: number; unit: string } | null;
export function checkAnswer(ex: MathExercise, raw: unknown): MathCheckResult;
export const SOLO_PASS: number;
export function sheetScore(results: MathCheckResult[]): { guided: number; solo: number; total: number; mastered: boolean };
export function fmt(n: number, d?: number): string;
