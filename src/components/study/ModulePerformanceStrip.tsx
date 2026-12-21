'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Minus, TrendingDown, TrendingUp } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import type {
  ProgressModuleSummary,
  ProgressSummary,
} from '@/lib/progress';

// ---------------------------------------------------------------------------
// Faixa "Seu desempenho neste módulo" (dono, 21/dez/2026): o cabeçalho
// do módulo mostrava o banco, as vistas e o formato do exame — mas
// não o DESEMPENHO do aluno naquele módulo (práticas feitas, questões
// praticadas, testes, melhor nota), que só vivia nos separadores do
// espaço. Esta faixa traz o resumo pro sítio onde ele estuda, sem
// duplicar os separadores Prática/Testes/Progresso do espaço.
//
// Fonte ÚNICA: GET /api/progress (getProgressSummary) — os mesmos
// agregados do cartão da conta e do Progresso do espaço. Nenhum
// número novo é calculado aqui a partir de outra fonte.
//
// Honestidade dos estados:
//  - API indisponível/erro → a faixa NÃO aparece (sem a fonte, nenhum
//    número é afirmado — o mesmo fail-soft do resto do sistema);
//  - módulo ausente do resumo = o servidor não tem atividade dele →
//    zeros honestos (0 práticas, 0 questões, 0 testes, 0 dominadas);
//  - "Melhor nota" só aparece quando há prova qualificante
//    (bestExamPct) — sem prova, a estatística não existe e não se
//    inventa um 0% no lugar;
//  - o mini-gráfico de evolução só aparece com ≥2 provas
//    qualificantes (examSeries); com menos, não há linha pra mostrar
//    e nenhum gráfico vazio é desenhado.
// ---------------------------------------------------------------------------

/**
 * Um destaque por categoria de domínio do tópico (dono, 21/dez/2026):
 * o tópico representativo de cada faixa — Forte / Pode melhorar /
 * Fraco — calculado no AdvancedEngine a partir do mapa de scores
 * (a mesma fonte do resumo: local mesclado com o servidor).
 * Limiares registados: tópico só é classificado com ≥5 questões
 * vistas; Forte = ≥75% dominadas das vistas; Pode melhorar =
 * 40–74%; Fraco = <40%. Faixa sem tópico classificado não aparece.
 */
export type TopicBandHighlight = {
  band: 'strong' | 'improve' | 'weak';
  /** Nome real do tópico/folha, na língua da interface. */
  name: string;
  /** % dominadas das vistas no tópico (0–100, arredondada). */
  pct: number;
};

type Props = {
  agency: string;
  world: string;
  moduleId: string;
  /** Total de questões do banco deste módulo (do cabeçalho): só serve
   *  pra % de dominadas quando o módulo ainda não tem atividade no
   *  servidor (0 dominadas de N = 0%). */
  bankTotal: number;
  /** Destaques por faixa de domínio do tópico (pode vir vazio). */
  topicBands?: TopicBandHighlight[];
};

const ZERO_SUMMARY: ProgressModuleSummary = {
  moduleId: '',
  total: null,
  seen: 0,
  mastered: 0,
  pctMastered: null,
  tests: 0,
  practices: 0,
  practicedQuestions: 0,
  firstTestPct: null,
  latestTestPct: null,
  examCount: null,
  bestExamPct: null,
  avgExamPct: null,
  recentAvgExamPct: null,
  passMark: null,
  examSeries: null,
};

export default function ModulePerformanceStrip({
  agency,
  world,
  moduleId,
  bankTotal,
  topicBands = [],
}: Props) {
  const { t, lang } = useLang();
  const [state, setState] = useState<
    | { kind: 'loading' }
    | { kind: 'unavailable' }
    | { kind: 'ready'; mod: ProgressModuleSummary }
  >({ kind: 'loading' });

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/progress', { cache: 'no-store' });
        const j = await res.json().catch(() => null);
        if (!alive) return;
        if (!res.ok || !j?.ok || !j.available) {
          setState({ kind: 'unavailable' });
          return;
        }
        const summary: ProgressSummary = {
          agencies: Array.isArray(j.agencies) ? j.agencies : [],
        };
        const worldSummary = summary.agencies
          .find((a) => a.agency === agency)
          ?.worlds.find((w) => w.world === world);
        const found = worldSummary?.modules.find((m) => m.moduleId === moduleId);
        setState({ kind: 'ready', mod: found ?? ZERO_SUMMARY });
      } catch {
        if (alive) setState({ kind: 'unavailable' });
      }
    })();
    return () => {
      alive = false;
    };
  }, [agency, world, moduleId]);

  const fmtDate = useMemo(
    () =>
      (iso: string): string => {
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) return '';
        return new Intl.DateTimeFormat(
          lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA',
          { year: 'numeric', month: 'short', day: 'numeric' },
        ).format(d);
      },
    [lang],
  );

  if (state.kind !== 'ready') return null;
  const mod = state.mod;

  const pctMastered =
    mod.pctMastered !== null
      ? mod.pctMastered
      : bankTotal > 0
        ? Math.round((mod.mastered / bankTotal) * 100)
        : null;

  const stats: { value: string; label: string }[] = [
    { value: String(mod.practices), label: t('mdPerfPractices') },
    { value: String(mod.practicedQuestions ?? 0), label: t('mdPerfQuestions') },
    { value: String(mod.tests), label: t('mdPerfTests') },
    ...(mod.bestExamPct !== null
      ? [{ value: `${mod.bestExamPct}%`, label: t('mdPerfBest') }]
      : []),
    {
      value:
        pctMastered !== null ? `${mod.mastered} · ${pctMastered}%` : String(mod.mastered),
      label: t('mdStatMastered'),
    },
  ];

  const series = mod.examSeries ?? [];
  const showChart = series.length >= 2;

  // Mini-gráfico de evolução: um ponto por prova qualificante, escala
  // vertical fixa 0–100 (honesta pra percentagens), linha tracejada na
  // nota de corte quando conhecida. Simples de propósito — o gráfico
  // completo por licença vive no Progresso do espaço/conta.
  const W = 560;
  const H = 72;
  const PAD_X = 6;
  const PAD_T = 8;
  const PAD_B = 8;
  const plotW = W - PAD_X * 2;
  const plotH = H - PAD_T - PAD_B;
  const y = (pct: number) => PAD_T + plotH * (1 - Math.min(100, Math.max(0, pct)) / 100);
  const x = (i: number) => PAD_X + (plotW * i) / Math.max(1, series.length - 1);
  const line = series.map((p, i) => `${x(i).toFixed(1)},${y(p.pct).toFixed(1)}`).join(' ');

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9fb3cc]">
        {t('mdPerfTitle')}
      </p>

      <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-lg font-extrabold leading-tight text-white">{s.value}</p>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9fb3cc]">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {/* Destaques por faixa de domínio do tópico (dono, 21/dez/2026):
          um chip por faixa que tenha tópico classificado — Forte /
          Pode melhorar / Fraco — com o nome real do tópico e a sua %
          de dominadas. Faixa sem dados suficientes não aparece. */}
      {topicBands.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {topicBands.map((b) => {
            const chip =
              b.band === 'strong'
                ? {
                    Icon: TrendingUp,
                    label: t('mdPerfStrong'),
                    cls: 'border-emerald-300/30 bg-emerald-400/10 text-emerald-200',
                  }
                : b.band === 'improve'
                  ? {
                      Icon: Minus,
                      label: t('mdPerfImprove'),
                      cls: 'border-amber-300/30 bg-amber-400/10 text-amber-200',
                    }
                  : {
                      Icon: TrendingDown,
                      label: t('mdPerfWeak'),
                      cls: 'border-rose-300/30 bg-rose-400/10 text-rose-200',
                    };
            return (
              <span
                key={b.band}
                className={`inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs ${chip.cls}`}
              >
                <chip.Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
                <span className="min-w-0 truncate">
                  <span className="font-bold">{chip.label}:</span> {b.name} · {b.pct}%
                </span>
              </span>
            );
          })}
        </div>
      )}

      {showChart && (
        <div className="mt-3">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full"
            role="img"
            aria-label={t('mdPerfTitle')}
          >
            {mod.passMark !== null && (
              <line
                x1={PAD_X}
                x2={W - PAD_X}
                y1={y(mod.passMark)}
                y2={y(mod.passMark)}
                stroke="#ffffff"
                strokeOpacity="0.35"
                strokeWidth="1"
                strokeDasharray="5 4"
              />
            )}
            <polyline
              points={line}
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {series.map((p, i) => (
              <circle
                key={`${p.date}-${i}`}
                cx={x(i)}
                cy={y(p.pct)}
                r={i === series.length - 1 ? 3.4 : 2.8}
                fill={i === series.length - 1 ? '#f59e0b' : '#0b1e3a'}
                stroke="#f59e0b"
                strokeWidth="1.8"
              >
                <title>
                  {fmtDate(p.date)} · {p.pct}%
                </title>
              </circle>
            ))}
          </svg>
          <div className="mt-1 flex items-baseline justify-between gap-3 text-[11px] text-[#9fb3cc]">
            <span>{fmtDate(series[0].date)}</span>
            <span>
              {series[series.length - 1].pct}% · {fmtDate(series[series.length - 1].date)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
