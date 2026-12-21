'use client';

// src/components/spaces/MasteryBandChip.tsx
//
// Selo curto da faixa de domínio (superfícies CLARAS): Forte /
// Pode melhorar / Fraco com a % de prontidão, o OURO do
// Masterizado (dono, 21/dez/2026 11:16: o quarto estado, o de
// topo — matéria dominada, prontidão 100%) e o cinzento discreto
// "Sem dados ainda" (1–4 vistas). É EXATAMENTE a linguagem
// visual que o AdvancedEngine já usava nos cartões de seção
// (esmeralda/âmbar/rosa, cinzento pra nodata) — extraída pra
// componente próprio a 21/dez/2026 (09:16) quando os
// separadores Matérias dos espaços de licença passaram a selar
// cada matéria com a mesma faixa (classificação: lib/masteryBand).
// Rótulos EN em inglês americano natural (Weak · Improving ·
// Strong · Mastered).

import React from 'react';
import { Medal, Minus, TrendingDown, TrendingUp } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import type { MasteryBand } from '@/lib/masteryBand';

export default function MasteryBandChip({
  band,
}: {
  band: MasteryBand | null | undefined;
}) {
  const { t } = useLang();
  if (!band) return null;
  const conf =
    band.kind === 'mastered'
      ? {
          Icon: Medal,
          label: t('mdBandMastered'),
          cls: 'border-amber-500/50 bg-amber-100 text-amber-800',
        }
      : band.kind === 'strong'
        ? {
            Icon: TrendingUp,
            label: t('mdBandStrong'),
            cls: 'border-emerald-600/30 bg-emerald-50 text-emerald-700',
          }
        : band.kind === 'improve'
          ? {
              Icon: Minus,
              label: t('mdBandImprove'),
              cls: 'border-amber-600/30 bg-amber-50 text-amber-700',
            }
          : band.kind === 'weak'
            ? {
                Icon: TrendingDown,
                label: t('mdBandWeak'),
                cls: 'border-rose-600/30 bg-rose-50 text-rose-700',
              }
            : {
                Icon: null,
                label: t('mdBandNoData'),
                cls: 'border-slate-300 bg-slate-50 text-slate-500',
              };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${conf.cls}`}
    >
      {conf.Icon ? <conf.Icon className="h-3 w-3 shrink-0" aria-hidden /> : null}
      {band.kind === 'nodata' ? conf.label : `${conf.label} · ${band.pct}%`}
    </span>
  );
}
