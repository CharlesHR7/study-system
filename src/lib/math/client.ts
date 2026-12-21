// Math for Mechanics — lado do CLIENTE (21/dez/2026, fecho do furo
// §2.3 da auditoria de acessos): os dados e geradores do curso vivem
// SÓ no servidor (lib/math/server.ts + /api/math/*). Aqui ficam apenas
// os tipos das vistas servidas pela API e a lógica pura que não toca
// em conteúdo do curso (semente, pontuação de domínio).
export interface MathExerciseView {
  index: number;
  prompt: string;
  unit: string;
  svg?: string;
  /** Passos mostrados pelo backward fading (só ex. 1–3, como hoje se vê na folha). */
  fade?: { shown: string[]; missing: number } | null;
}

export interface MathSheetView {
  id: string;
  title: string;
  level: string;
  en: string;
  objective: string;
  scenario: string;
  idea: string;
  formula: string;
  method: string;
}

export interface MathSequenceView {
  index: number;
  total: number;
  levelStart: boolean;
  prevId: string | null;
  prevTitle: string | null;
  change: string;
  label: string;
}

export interface MathSheetPayload {
  sheet: MathSheetView;
  sequence: MathSequenceView | null;
  exercises: MathExerciseView[];
}

export interface MathItemView {
  sheetId: string;
  title: string;
  seed: string;
  index: number;
  prompt: string;
  unit: string;
  svg?: string;
}

export interface MathCheckResult {
  ok: boolean;
  kind: string;
  msg: string;
}

export interface MathHintRung {
  kind: string;
  title: string;
  body: string;
  steps?: string[];
}

/** Mesma regra do motor (makeSeed): F<folha>-XXXX, alfabeto sem ambíguos. */
export function makeSeed(sheetId: string): string {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 4; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `F${sheetId}-${s}`;
}

export const SOLO_PASS = 6;

/** Cópia fiel de sheetScore do motor: domínio conta o solo sem solução vista. */
export function sheetScore(
  results: MathCheckResult[],
  hintLevels: number[] = [],
): { guided: number; solo: number; total: number; mastered: boolean } {
  const guided = results.slice(0, 3).filter((r) => r.ok).length;
  const solo = results
    .slice(3, 10)
    .filter((r, k) => r.ok && (hintLevels[k + 3] ?? 0) < 4).length;
  return { guided, solo, total: guided + solo, mastered: solo >= SOLO_PASS };
}

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Pedido recusado (${res.status})`);
  return (await res.json()) as T;
}

export async function fetchMathSheet(
  id: string,
  seed: string,
): Promise<MathSheetPayload> {
  const res = await fetch(
    `/api/math/sheet?id=${encodeURIComponent(id)}&seed=${encodeURIComponent(seed)}`,
  );
  if (!res.ok) throw new Error(`Folha recusada (${res.status})`);
  const data = (await res.json()) as { ok: boolean; payload: MathSheetPayload };
  return data.payload;
}

export interface MathCheckItem {
  sheetId: string;
  seed: string;
  index: number;
  answer: string;
  reveal?: boolean;
}

export async function checkMathItems(
  items: MathCheckItem[],
): Promise<MathCheckResult[]> {
  const data = await postJson<{ ok: boolean; results: MathCheckResult[] }>(
    '/api/math/check',
    { items },
  );
  return data.results;
}

export async function fetchMathItems(
  items: { sheetId: string; seed: string; index: number }[],
): Promise<MathItemView[]> {
  const data = await postJson<{ ok: boolean; items: MathItemView[] }>(
    '/api/math/items',
    { items },
  );
  return data.items;
}

export async function fetchMathHint(
  sheetId: string,
  seed: string,
  index: number,
  level: number,
): Promise<MathHintRung | null> {
  const data = await postJson<{ ok: boolean; rung: MathHintRung | null }>(
    '/api/math/hint',
    { sheetId, seed, index, level },
  );
  return data.rung;
}
