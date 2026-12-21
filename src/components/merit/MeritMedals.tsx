'use client';

import React from 'react';

import { useLang } from '@/lib/i18n';
import {
  MERIT_WORLD_NAME_KEYS,
  meritWorld,
  type MeritKind,
  type MeritMedal,
} from '@/lib/merit';

/** Texto curto da composição do mérito: "2 exams >90% · 1 questions in the bank". */
export function meritBreakdownText(
  byKind: Record<MeritKind, number>,
  t: (k: any) => string,
): string {
  const parts: string[] = [];
  if (byKind.exam > 0) parts.push(`${byKind.exam} ${t('rkKindExam')}`);
  if (byKind.question > 0) parts.push(`${byKind.question} ${t('rkKindQuestion')}`);
  if (byKind.exam_result > 0) parts.push(`${byKind.exam_result} ${t('rkKindResult')}`);
  return parts.join(' · ');
}

export function meritEventsText(events: number, t: (k: any) => string): string {
  return events === 1
    ? t('rkEventOne')
    : t('rkEventMany').replace('{count}', String(events));
}

/**
 * Caixa de medalhas: um chip por mundo onde a pessoa tem mérito —
 * medalhão nacional do mundo + nome + contagem/composição.
 */
export function MeritMedals({ medals }: { medals: MeritMedal[] }) {
  const { t } = useLang();
  if (medals.length === 0) {
    return <p className="text-sm text-[#64748b]">{t('rkNoMedals')}</p>;
  }
  return (
    <ul className="flex flex-wrap gap-2">
      {medals.map((m) => {
        const w = meritWorld(m.world);
        const nameKey = MERIT_WORLD_NAME_KEYS[m.world];
        return (
          <li
            key={m.world}
            className="flex items-center gap-2.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-2"
          >
            {w && (
              <img
                src={w.emblem}
                alt=""
                className="h-9 w-9 rounded-full object-contain"
              />
            )}
            <span className="leading-tight">
              <span className="block text-sm font-semibold text-[#0b1e3a]">
                {nameKey ? t(nameKey) : m.world}
              </span>
              <span className="block text-xs text-[#64748b]">
                {meritEventsText(m.events, t)}
                {meritBreakdownText(m.byKind, t) ? ` — ${meritBreakdownText(m.byKind, t)}` : ''}
              </span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
