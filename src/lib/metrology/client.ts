// Metrology for Mechanics — lado do CLIENTE (21/dez/2026, fecho do
// furo §2.3 da auditoria de acessos): os dados e geradores do curso
// vivem SÓ no servidor (lib/metrology/server.ts + /api/metrology/*).
// Aqui ficam os tipos das vistas servidas pela API e a semente.
// (method.mjs continua importável no cliente: é lógica pura do
// método, sem conteúdo de folhas.)
import type { ToolBrief } from './briefs.mjs';

export interface MetrologyExerciseView {
  index: number;
  prompt: string;
  unit: string;
  svg?: string;
  /** Backward fading (ex. 2–3): passos mostrados + quantos faltam. */
  fade?: { shown: string[]; missing: number; label: string } | null;
  /** Resolução anotada do ex. 1 (abre só a pedido, como hoje). */
  annotated?: { text: string; why: string }[] | null;
}

export interface MetrologySheetView {
  id: string;
  title: string;
  level: string;
  en: string;
  idea: string;
  formula: string;
  method: string;
  change: string;
}

export interface MetrologySheetPayload {
  sheet: MetrologySheetView;
  prev: { id: string; title: string } | null;
  brief: ToolBrief | null;
  example: {
    prompt: string;
    svg?: string;
    annotated: { text: string; why: string }[];
  } | null;
  exercises: MetrologyExerciseView[];
}

export interface MetrologyItemView {
  sheetId: string;
  title: string;
  level: string;
  seed: string;
  index: number;
  prompt: string;
  unit: string;
  svg?: string;
}

export interface MetrologyCheckResult {
  ok: boolean;
  kind: string;
  msg: string;
}

export interface MetrologyHintRung {
  level: number;
  title: string;
  body: string;
}

/** Mesma regra do motor (makeSeed): F<folha>-XXXX, alfabeto sem ambíguos. */
export function makeSeed(sheetId: string): string {
  const c = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 4; i++) s += c[Math.floor(Math.random() * c.length)];
  return `F${sheetId}-${s}`;
}

/** Cópia fiel de sheetScore do motor (1ª tentativa à parte; dica máxima retira o solo). */
export function sheetScore(
  results: MetrologyCheckResult[],
  hintLevels: number[] = [],
): { guided: number; solo: number; soloRaw: number; total: number; qualifies: boolean } {
  const guided = results.slice(0, 3).filter((r) => r.ok).length;
  const soloRaw = results.slice(3, 10).filter((r) => r.ok).length;
  const solo = results
    .slice(3, 10)
    .filter((r, i) => r.ok && (hintLevels[i + 3] || 0) < 4).length;
  return { guided, solo, soloRaw, total: guided + soloRaw, qualifies: solo >= 6 };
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

export async function fetchMetrologySheet(
  id: string,
  seed: string,
  set: 'sheet' | 'short',
): Promise<MetrologySheetPayload> {
  const res = await fetch(
    `/api/metrology/sheet?id=${encodeURIComponent(id)}&seed=${encodeURIComponent(seed)}&set=${set}`,
  );
  if (!res.ok) throw new Error(`Folha recusada (${res.status})`);
  const data = (await res.json()) as { ok: boolean; payload: MetrologySheetPayload };
  return data.payload;
}

export interface MetrologyCheckItem {
  sheetId: string;
  seed: string;
  index: number;
  answer: string;
  /** 'player'|'review': anexa a solução à mensagem (2ª falha no item), no formato de cada superfície. */
  reveal?: 'player' | 'review';
}

export async function checkMetrologyItems(
  items: MetrologyCheckItem[],
): Promise<MetrologyCheckResult[]> {
  const data = await postJson<{ ok: boolean; results: MetrologyCheckResult[] }>(
    '/api/metrology/check',
    { items },
  );
  return data.results;
}

export async function fetchMetrologyItems(
  items: { sheetId: string; seed: string; index: number }[],
): Promise<MetrologyItemView[]> {
  const data = await postJson<{ ok: boolean; items: MetrologyItemView[] }>(
    '/api/metrology/items',
    { items },
  );
  return data.items;
}

export async function fetchMetrologyHint(
  sheetId: string,
  seed: string,
  index: number,
  level: number,
): Promise<MetrologyHintRung | null> {
  const data = await postJson<{ ok: boolean; rung: MetrologyHintRung | null }>(
    '/api/metrology/hint',
    { sheetId, seed, index, level },
  );
  return data.rung;
}
