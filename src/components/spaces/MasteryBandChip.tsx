'use client';

// src/components/spaces/MasteryBandChip.tsx
//
// Selo curto da faixa de domínio (superfícies CLARAS), na régua
// nova de 6 níveis + estado auxiliar (dono, 21/dez/2026
// 13:37–13:44; classificação: lib/masteryBand): Não iniciado
// (cinzento, sem %) · Iniciado (cinzento, com as vistas X/Y —
// estado auxiliar, NÃO é selo de domínio) · Fraco (rosa) ·
// Progredindo (âmbar) · Bom (verde-azulado) · Forte (esmeralda)
// · Dominado (o OURO de topo — assunto dominado, prontidão
// 100%). É a linguagem visual que o AdvancedEngine já usava nos
// cartões de seção — extraída pra componente próprio a
// 21/dez/2026 (09:16) quando os separadores Matérias dos
// espaços de licença passaram a selar cada matéria com a mesma
// faixa. Rótulos EN em inglês americano natural (Not started ·
// Started · Weak · Progressing · Good · Strong · Mastered).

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
        : band.kind === 'good'
          ? {
              Icon: TrendingUp,
              label: t('mdBandGood'),
              cls: 'border-teal-600/30 bg-teal-50 text-teal-700',
            }
          : band.kind === 'progressing'
            ? {
                Icon: Minus,
                label: t('mdBandProgressing'),
                cls: 'border-amber-600/30 bg-amber-50 text-amber-700',
              }
            : band.kind === 'weak'
              ? {
                  Icon: TrendingDown,
                  label: t('mdBandWeak'),
                  cls: 'border-rose-600/30 bg-rose-50 text-rose-700',
                }
              : band.kind === 'started'
                ? {
                    Icon: null,
                    label: t('mdBandStarted'),
                    cls: 'border-slate-300 bg-slate-50 text-slate-500',
                  }
                : {
                    Icon: null,
                    label: t('mdBandNotStarted'),
                    cls: 'border-slate-300 bg-slate-50 text-slate-500',
                  };
  const text =
    band.kind === 'started'
      ? `${conf.label} · ${band.seen}/${band.total}`
      : band.kind === 'notstarted'
        ? conf.label
        : `${conf.label} · ${band.pct}%`;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${conf.cls}`}
    >
      {conf.Icon ? <conf.Icon className="h-3 w-3 shrink-0" aria-hidden /> : null}
      {text}
    </span>
  );
}
