// src/lib/studyUsage.ts
//
// Missão 4 · F1 — régua de uso por plano, LÓGICA PURA partilhada
// (cliente + servidor + testes). Os tetos vêm de planCaps
// (lib/planEntitlements.ts — basic 0/0/0 desde 21/dez/2026, decisão
// do dono "o cara testa só pelo modo demo": o free tier de prática
// acabou e sem passe a resposta é a porta de Unlock; standard ∞/∞/3,
// premium ∞/∞/∞), a contagem é POR USO (sessão iniciada) — decisão
// do dono, 3/dez/2026. HIGH-2 (trilho P2, 7/dez/2026): o ÂMBITO da
// contagem é a LICENÇA — por (utilizador, licença, modo) — que é o
// modelo publicado (hero/instructions: "por licença"); a chave por
// módulo fazia o free tier efectivo ser N× o publicado. A
// persistência com a sentinela de âmbito vive em
// lib/studyUsageServer.ts.
//
// Janelas (calculadas no SERVIDOR, em UTC — o servidor é a fonte
// autoritativa; o relógio do aparelho já não decide nada):
//   - flashcards / practice: dia civil UTC  → windowKey "D:YYYY-MM-DD"
//   - test: semana ISO 8601 UTC             → windowKey "W:YYYY-Www"
// A persistência e o consumo atómico vivem em lib/studyUsageServer.ts;
// os testes destas funções correm em scripts/test-study-usage.mjs.

import { planCaps } from '@/lib/planEntitlements';

export type StudyModeKey = 'flashcards' | 'practice' | 'test';
export const STUDY_MODES: StudyModeKey[] = ['flashcards', 'practice', 'test'];

export type UsageCounts = Record<StudyModeKey, number>;
export const EMPTY_USAGE: UsageCounts = { flashcards: 0, practice: 0, test: 0 };

export function isStudyMode(v: unknown): v is StudyModeKey {
  return v === 'flashcards' || v === 'practice' || v === 'test';
}

/** Teto do modo para um plano (Infinity = sem teto). */
export function capForMode(plan: string, mode: StudyModeKey): number {
  const caps = planCaps(plan as 'basic' | 'standard' | 'premium');
  if (mode === 'flashcards') return caps.flashcardsPerDay;
  if (mode === 'practice') return caps.practicePerDay;
  return caps.testsPerWeek;
}

export function dayWindowKey(now: Date): string {
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, '0');
  const d = String(now.getUTCDate()).padStart(2, '0');
  return `D:${y}-${m}-${d}`;
}

/** Semana ISO 8601 (segunda-feira como início), em UTC. */
export function weekWindowKey(now: Date): string {
  const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((date.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return `W:${date.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

export function windowKeyFor(mode: StudyModeKey, now: Date): string {
  return mode === 'test' ? weekWindowKey(now) : dayWindowKey(now);
}

/** Saldo por modo: null = ilimitado; senão teto − usado (nunca < 0). */
export function remainingFor(
  plan: string,
  counts: UsageCounts,
): Record<StudyModeKey, number | null> {
  const out = {} as Record<StudyModeKey, number | null>;
  for (const mode of STUDY_MODES) {
    const cap = capForMode(plan, mode);
    out[mode] = Number.isFinite(cap) ? Math.max(0, cap - counts[mode]) : null;
  }
  return out;
}

/**
 * Resta algum uso em ALGUM modo? (Porta do deck no servidor: um basic
 * que esgotou os três tetos já não recebe o deck; planos com qualquer
 * modo ilimitado passam sempre.)
 */
export function anyUsageAvailable(plan: string, counts: UsageCounts): boolean {
  const rem = remainingFor(plan, counts);
  return STUDY_MODES.some((m) => rem[m] === null || (rem[m] as number) > 0);
}

/** Decisão de arranque de sessão ANTES do consumo (a contagem atómica é do servidor). */
export function canStart(plan: string, counts: UsageCounts, mode: StudyModeKey): boolean {
  const cap = capForMode(plan, mode);
  if (!Number.isFinite(cap)) return true;
  return counts[mode] < cap;
}
