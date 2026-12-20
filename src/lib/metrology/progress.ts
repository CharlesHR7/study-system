// Progresso local do Metrology for Mechanics (localStorage), porte
// fiel do app revisável aprovado em 20/dez/2026: domínio 6/7
// sozinho na 1ª tentativa em 2 dias diferentes (semente nova),
// revisão espaçada 1→3→7→14→30 dias, streak, diagnóstico de
// partida, pacote diário e telemetria só neste aparelho
// (exportável/apagável). Mesma chave do revisável para não perder
// progresso de quem já testou.
import type { TelemetryEvent } from './method.mjs';

export const METROLOGY_STORE_KEY = 'metrology-for-mechanics-v1';
export const METROLOGY_INTERVALS = [1, 3, 7, 14, 30];
/** 3 folhas de amostra completas, grátis sem conta (página pública). */
export const METROLOGY_SAMPLE_IDS = ['1', '7', '15'];
/** 1ª folha de cada nível — checkpoints do diagnóstico (2 itens cada). */
export const METROLOGY_CHECKPOINTS = ['1', '7', '15', '23', '31', '37'];

export interface MetrologySheetState {
  attempts: number;
  best: number;
  bestSolo: number;
  mastered: boolean;
  interval: number;
  due: string | null;
  seeds: string[];
  /** dias distintos com 6/7 solo na 1ª tentativa; domínio = 2 dias */
  qualifyingDays: string[];
  lastSolo: number | null;
  lastDate: string | null;
  /** falhas seguidas sem qualificar; 2 = recuar um padrão (conjunto curto) */
  fails: number;
  errorKinds: Record<string, number>;
  hintUses: number;
  times: number[];
}

export interface MetrologyStore {
  sheets: Record<string, MetrologySheetState>;
  days: string[];
  telemetry: TelemetryEvent[];
  daily: Record<
    string,
    {
      date: string;
      totalMinutes: number;
      items: {
        kind: string;
        sheetId?: string;
        sheetIds?: string[];
        minutes: number;
        label: string;
        done: boolean;
      }[];
    }
  >;
  diagnostic?: {
    date: string;
    passed: number;
    startId: string;
    reason: string;
    checkpoints: { sheetId: string; passed: boolean }[];
  };
  placementStartId?: string;
}

export const metrologyToday = () => new Date().toISOString().slice(0, 10);
export function metrologyAddDays(d: string, n: number): string {
  const x = new Date(d + 'T12:00:00');
  x.setDate(x.getDate() + n);
  return x.toISOString().slice(0, 10);
}

export function loadMetrologyStore(): MetrologyStore {
  try {
    const raw = JSON.parse(localStorage.getItem(METROLOGY_STORE_KEY) || '{}');
    return {
      sheets: raw.sheets || {},
      days: raw.days || [],
      telemetry: raw.telemetry || [],
      daily: raw.daily || {},
      diagnostic: raw.diagnostic,
      placementStartId: raw.placementStartId,
    };
  } catch {
    return { sheets: {}, days: [], telemetry: [], daily: {} };
  }
}
export function saveMetrologyStore(store: MetrologyStore): void {
  try {
    localStorage.setItem(METROLOGY_STORE_KEY, JSON.stringify(store));
  } catch {
    /* armazenamento indisponível — o estudo continua */
  }
}

const blankState = (): MetrologySheetState => ({
  attempts: 0,
  best: 0,
  bestSolo: 0,
  mastered: false,
  interval: 0,
  due: null,
  seeds: [],
  qualifyingDays: [],
  lastSolo: null,
  lastDate: null,
  fails: 0,
  errorKinds: {},
  hintUses: 0,
  times: [],
});

export function metrologySheetState(
  store: MetrologyStore,
  id: string,
): MetrologySheetState {
  store.sheets[id] = { ...blankState(), ...(store.sheets[id] || {}) };
  return store.sheets[id];
}
export function metrologyPeekState(
  store: MetrologyStore,
  id: string,
): MetrologySheetState {
  return { ...blankState(), ...(store.sheets[id] || {}) };
}

export function metrologyStreak(store: MetrologyStore): number {
  const set = new Set(store.days);
  let s = 0;
  let d = metrologyToday();
  if (!set.has(d)) d = metrologyAddDays(d, -1);
  while (set.has(d)) {
    s++;
    d = metrologyAddDays(d, -1);
  }
  return s;
}
export function metrologyMarkToday(store: MetrologyStore): void {
  if (!store.days.includes(metrologyToday())) store.days.push(metrologyToday());
}

/** Telemetria local (só neste aparelho, teto de 500 eventos). */
export function metrologyLogTelemetry(
  store: MetrologyStore,
  ev: TelemetryEvent,
): void {
  store.telemetry.push({
    ts: new Date().toISOString(),
    date: metrologyToday(),
    ...ev,
  });
  if (store.telemetry.length > 500) store.telemetry = store.telemetry.slice(-500);
}
