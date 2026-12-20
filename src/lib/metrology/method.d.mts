// Tipos da lógica pura do método Hangar refinado (method.mjs):
// exemplo anotado, backward fading, escada de dicas, domínio em
// 2 dias, diagnóstico, pacote diário e telemetria local.
import type { MetrologyExercise, MetrologySheet } from './sheets.mjs';

export function annotateSteps(
  ex: MetrologyExercise,
  sheet?: MetrologySheet | null,
): { text: string; why: string }[];
export function fadingFor(
  ex: MetrologyExercise,
  index: number,
): { shown: string[]; missing: number; label: string };
export interface MetrologyHintRung {
  level: number;
  title: string;
  body: string;
}
export function hintLadder(
  sheet: MetrologySheet,
  ex: MetrologyExercise,
  parallel: MetrologyExercise | null,
  fmtFn?: (n: number) => string,
): MetrologyHintRung[];
export function errorKindCounts(
  results: { ok: boolean; kind: string }[],
): Record<string, number>;
export function recordQualifyingDay(
  prevDays: string[] | undefined,
  date: string,
  qualifies: boolean,
  freshSeed: boolean,
): {
  days: string[];
  alreadyToday: boolean;
  countedToday: boolean;
  mastered: boolean;
};
export function placementFromCheckpoints(
  checkpoints: { sheetId: string; passed: boolean }[],
): { startId: string; passed: number; reason: string };
export interface DailyPackageItem {
  kind: 'review' | 'confirm' | 'short' | 'new';
  sheetId?: string;
  sheetIds?: string[];
  minutes: number;
  label: string;
  done: boolean;
}
export function buildDailyPackage(
  sheets: MetrologySheet[],
  states: Record<string, MetrologySheetStateLike | undefined>,
  today: string,
  placementStartId?: string | null,
): { date: string; items: DailyPackageItem[]; totalMinutes: number };
export interface MetrologySheetStateLike {
  mastered?: boolean;
  due?: string | null;
  qualifyingDays?: string[];
  attempts?: number;
  lastSolo?: number | null;
}
export interface TelemetryEvent {
  type?: string;
  sheetId?: string | null;
  date?: string;
  durationSec?: number;
  firstTotal?: number;
  firstSolo?: number;
  errorKinds?: Record<string, number>;
  hintLevelsUsed?: number;
  [k: string]: unknown;
}
export function summarizeTelemetry(events: TelemetryEvent[]): {
  sheetId: string;
  attempts: number;
  firstTotal: number;
  firstSolo: number;
  hints: number;
  seconds: number;
  errors: Record<string, number>;
  errorRate: number;
  avgSolo: number;
  avgSeconds: number;
  flag: string | null;
}[];
export function timeTrend(times: number[] | undefined): string;
