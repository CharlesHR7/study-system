// Progresso local do Math for Mechanics (localStorage), porte fiel do
// app vanilla: domínio 6/7 sozinho com semente nova, revisão espaçada
// 1→3→7→14→30 dias, dias seguidos (streak). Mesma chave do piloto
// revisável para não perder progresso de quem já testou.
export const MATH_STORE_KEY = 'math-for-mechanics-completo-v1';
export const MATH_INTERVALS = [1, 3, 7, 14, 30];
export const MATH_SAMPLE_IDS = ['3', '11A', '37'];

export interface MathTelemetry {
  date: string;
  seed: string;
  seconds: number;
  firstGuided: number;
  firstSolo: number;
  errorsByKind: Record<string, number>;
  hintsUsed: number;
  hintMax: number;
  corrections: number;
  correctedTo100: boolean;
}
export interface MathSheetState {
  attempts: number;
  best: number;
  bestSolo?: number;
  lastSolo?: number;
  /** 1ª tentativa registada à parte da correção até 100% */
  firstAttemptSolo?: number;
  firstAttemptDate?: string;
  /** dias distintos com 6/7 solo na 1ª tentativa; domínio = 2 dias */
  masteryDays?: string[];
  mastered: boolean;
  interval: number;
  due: string | null;
  seeds: string[];
  telemetry?: MathTelemetry[];
}
export interface MathStore {
  sheets: Record<string, MathSheetState>;
  days: string[];
  placement?: { sheetId: string; date: string; probes: { sheetId: string; ok: boolean }[] };
  daily?: { date: string; newSheetId: string | null; reviewIds: string[]; doneNew?: boolean; doneReviews?: boolean };
}

export const mathToday = () => new Date().toISOString().slice(0, 10);
export function mathAddDays(d: string, n: number): string {
  const x = new Date(d + 'T12:00:00');
  x.setDate(x.getDate() + n);
  return x.toISOString().slice(0, 10);
}

export function loadMathStore(): MathStore {
  try {
    const raw = JSON.parse(localStorage.getItem(MATH_STORE_KEY) || '{}');
    return { sheets: raw.sheets || {}, days: raw.days || [], placement: raw.placement, daily: raw.daily };
  } catch {
    return { sheets: {}, days: [] };
  }
}
export function saveMathStore(store: MathStore): void {
  try {
    localStorage.setItem(MATH_STORE_KEY, JSON.stringify(store));
  } catch {
    /* armazenamento indisponível — o estudo continua */
  }
}
export function mathSheetState(store: MathStore, id: string): MathSheetState {
  if (!store.sheets[id]) {
    store.sheets[id] = { attempts: 0, best: 0, mastered: false, interval: 0, due: null, seeds: [] };
  }
  return store.sheets[id];
}
export function mathStreak(store: MathStore): number {
  const set = new Set(store.days);
  let s = 0;
  let d = mathToday();
  if (!set.has(d)) d = mathAddDays(d, -1);
  while (set.has(d)) {
    s++;
    d = mathAddDays(d, -1);
  }
  return s;
}
export function mathMarkToday(store: MathStore): void {
  if (!store.days.includes(mathToday())) store.days.push(mathToday());
}

/** Telemetria local por folha (neste aparelho): erros/tempo/dicas/1ª tentativa. */
export function mathRecordTelemetry(s: MathSheetState, t: MathTelemetry): void {
  s.telemetry = [...(s.telemetry || []), t].slice(-20);
}
export function mathMasteryDays(s?: MathSheetState): string[] {
  if (!s) return [];
  if (s.masteryDays?.length) return [...new Set(s.masteryDays)];
  // quem já tinha dominado na regra antiga (1 dia) fica dominado
  return s.mastered ? ['legacy', 'legacy-2'] : [];
}
export function mathNeedsConfirmation(s?: MathSheetState): boolean {
  return !!s && !s.mastered && mathMasteryDays(s).length === 1;
}
