// src/lib/studySheets/progress.ts
//
// Progresso das Study Sheets — local (neste aparelho), espelho do
// método do piloto (study-sheets/src/method.mjs): cartões SRS no
// formato English (errou → amanhã; acertou → 3→7→14→30 dias),
// domínio = fixação ≥5/6 na 1ª tentativa em 2 dias diferentes, e
// telemetria agregada/anónima por folha/questão (folha com erro alto
// = corrigir o material, não o aluno).

export const SRS_INTERVALS = [1, 3, 7, 14, 30];
export const SS_STORAGE_KEY = 'hangar-study-sheets-v1';

export type CardState = { box: number; due: string | null };
export type SheetFixationState = { days: string[] };
export type TelemetryEvent = {
  sheetId: string;
  qIndex: number;
  ok: boolean;
  trapType?: string | null;
  ts: number;
};

export type StudySheetsStore = {
  cards: Record<string, CardState>;
  fixation: Record<string, SheetFixationState>;
  telemetry: TelemetryEvent[];
  /** Folhas abertas (lidas) neste aparelho: sheetId → data da 1ª abertura. */
  seen: Record<string, string>;
};

export const EMPTY_STORE: StudySheetsStore = { cards: {}, fixation: {}, telemetry: [], seen: {} };

export function addDays(date: string, n: number): string {
  const x = new Date(date + 'T12:00:00');
  x.setDate(x.getDate() + n);
  return x.toISOString().slice(0, 10);
}

export function todayStr(now = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function scheduleCard(prev: CardState | undefined, correct: boolean, today: string): CardState {
  const p = prev || { box: 0, due: null };
  if (!correct) return { box: 0, due: addDays(today, SRS_INTERVALS[0]) };
  const box = Math.min(p.box + 1, SRS_INTERVALS.length - 1);
  return { box, due: addDays(today, SRS_INTERVALS[box]) };
}

export function seedCards(
  store: StudySheetsStore,
  sheetId: string,
  cardCount: number,
  missedIndexes: Set<number>,
  today: string,
): StudySheetsStore {
  const cards = { ...store.cards };
  for (let i = 0; i < cardCount; i++) {
    const key = `${sheetId}:${i}`;
    if (cards[key]) continue;
    cards[key] = missedIndexes.has(i)
      ? { box: 0, due: addDays(today, 1) }
      : { box: 1, due: addDays(today, 3) };
  }
  return { ...store, cards };
}

export function fixationQualifies(firstResults: { ok: boolean }[]): boolean {
  if (firstResults.length < 5) return false;
  const okCount = firstResults.filter((r) => r.ok).length;
  return okCount >= Math.ceil((firstResults.length * 5) / 6);
}

export function recordQualifyingDay(
  store: StudySheetsStore,
  sheetId: string,
  date: string,
  qualifies: boolean,
): StudySheetsStore {
  const prev = store.fixation[sheetId]?.days || [];
  const days = Array.from(new Set(prev));
  if (qualifies && !days.includes(date)) days.push(date);
  return { ...store, fixation: { ...store.fixation, [sheetId]: { days } } };
}

export function isMastered(store: StudySheetsStore, sheetId: string): boolean {
  return (store.fixation[sheetId]?.days || []).length >= 2;
}

/** Marca a folha como lida (aberta) — idempotente, guarda a 1ª data. */
export function markSeen(store: StudySheetsStore, sheetId: string, date: string): StudySheetsStore {
  if (store.seen[sheetId]) return store;
  return { ...store, seen: { ...store.seen, [sheetId]: date } };
}

export type SheetsProgressSummary = {
  /** Folhas abertas pelo menos uma vez. */
  seen: number;
  mastered: number;
  /** Questões de fixação respondidas (telemetria local). */
  answered: number;
  correct: number;
  /** 0–100, ou null quando ainda não há respostas. */
  accuracy: number | null;
};

/** Contadores de progresso de um conjunto de folhas (um curso). */
export function sheetsProgress(store: StudySheetsStore, sheetIds: string[]): SheetsProgressSummary {
  const set = new Set(sheetIds);
  const events = store.telemetry.filter((t) => set.has(t.sheetId));
  const correct = events.filter((t) => t.ok).length;
  return {
    seen: sheetIds.filter((id) => store.seen[id]).length,
    mastered: sheetIds.filter((id) => isMastered(store, id)).length,
    answered: events.length,
    correct,
    accuracy: events.length ? Math.round((correct / events.length) * 100) : null,
  };
}

export function dueCardKeys(store: StudySheetsStore, today: string): string[] {
  return Object.entries(store.cards)
    .filter(([, s]) => s.due && s.due <= today)
    .map(([k]) => k);
}

export function loadStore(): StudySheetsStore {
  if (typeof window === 'undefined') return EMPTY_STORE;
  try {
    const raw = window.localStorage.getItem(SS_STORAGE_KEY);
    if (!raw) return EMPTY_STORE;
    const parsed = JSON.parse(raw);
    return {
      cards: parsed.cards || {},
      fixation: parsed.fixation || {},
      telemetry: Array.isArray(parsed.telemetry) ? parsed.telemetry : [],
      seen: parsed.seen || {},
    };
  } catch {
    return EMPTY_STORE;
  }
}

export function saveStore(store: StudySheetsStore): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SS_STORAGE_KEY, JSON.stringify(store));
  } catch {
    /* armazenamento cheio/indisponível — progresso é local e opcional */
  }
}
