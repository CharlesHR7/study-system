'use client';

// src/components/study/ExamEvolutionChart.tsx
//
// Mini-gráfico de evolução nas provas qualificantes — O MESMO
// componente da faixa de desempenho do módulo
// (ModulePerformanceStrip), extraído a 21/dez/2026 (09:16) pra
// os separadores Testes dos espaços de licença desenharem a
// evolução por matéria sem duplicar a lógica. Régua visual:
// um ponto por prova qualificante, escala vertical fixa 0–100
// (honesta pra percentagens), linha tracejada na nota de corte
// quando conhecida. A série NASCE na origem 0% (borda esquerda,
// antes da primeira prova) e a linha liga origem → provas em
// ordem de data, terminando na última nota — a régua do gráfico
// da conta (dono, 16/dez/2026), pedida também nos módulos a
// 21/dez/2026 09:12: com uma prova só, o ponto solto a flutuar
// não contava a evolução. A origem é APRESENTAÇÃO (zero provas
// = zero): não leva círculo, não é nota, não entra em média
// nenhuma. Sem provas (série vazia/nula), o componente não
// renderiza — quem chama decide o estado vazio.
// Tons: 'dark' = sobre o cartão navy dos módulos (cores
// originais); 'light' = sobre os cartões brancos dos espaços
// (mesma geometria, contraste ajustado).

import React from 'react';

import type { ProgressExamPoint } from '@/lib/progress';

export default function ExamEvolutionChart({
  series,
  passMark,
  fmtDate,
  tone = 'dark',
  ariaLabel,
}: {
  series: ProgressExamPoint[] | null | undefined;
  passMark: number | null;
  fmtDate: (iso: string) => string;
  tone?: 'dark' | 'light';
  ariaLabel: string;
}) {
  const points = series ?? [];
  if (points.length < 1) return null;

  const W = 560;
  const H = 72;
  const PAD_X = 6;
  const PAD_T = 8;
  const PAD_B = 8;
  const plotW = W - PAD_X * 2;
  const plotH = H - PAD_T - PAD_B;
  const y = (pct: number) => PAD_T + plotH * (1 - Math.min(100, Math.max(0, pct)) / 100);
  // A origem ocupa a borda esquerda (x = PAD_X); as provas dividem o
  // resto do eixo em ordem de data, a última na borda direita.
  const x = (i: number) => PAD_X + (plotW * (i + 1)) / points.length;
  const line = [
    `${PAD_X.toFixed(1)},${y(0).toFixed(1)}`,
    ...points.map((p, i) => `${x(i).toFixed(1)},${y(p.pct).toFixed(1)}`),
  ].join(' ');

  const lineColor = tone === 'dark' ? '#f59e0b' : '#d97706';
  const passStroke = tone === 'dark' ? '#ffffff' : '#64748b';
  const passOpacity = tone === 'dark' ? 0.35 : 0.55;
  const midFill = tone === 'dark' ? '#0b1e3a' : '#ffffff';
  const captionCls = tone === 'dark' ? 'text-[#9fb3cc]' : 'text-[#64748b]';

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={ariaLabel}>
        {passMark !== null && (
          <line
            x1={PAD_X}
            x2={W - PAD_X}
            y1={y(passMark)}
            y2={y(passMark)}
            stroke={passStroke}
            strokeOpacity={passOpacity}
            strokeWidth="1"
            strokeDasharray="5 4"
          />
        )}
        {/* A linha desenha sempre que há gráfico: origem + ≥1
            prova = ≥2 pontos, mesmo com uma prova só. */}
        <polyline
          points={line}
          fill="none"
          stroke={lineColor}
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {points.map((p, i) => (
          <circle
            key={`${p.date}-${i}`}
            cx={x(i)}
            cy={y(p.pct)}
            r={i === points.length - 1 ? 3.4 : 2.8}
            fill={i === points.length - 1 ? lineColor : midFill}
            stroke={lineColor}
            strokeWidth="1.8"
          >
            <title>
              {fmtDate(p.date)} · {p.pct}%
            </title>
          </circle>
        ))}
      </svg>
      {points.length === 1 ? (
        <div className={`mt-1 text-center text-[11px] ${captionCls}`}>
          {points[0].pct}% · {fmtDate(points[0].date)}
        </div>
      ) : (
        <div className={`mt-1 flex items-baseline justify-between gap-3 text-[11px] ${captionCls}`}>
          <span>{fmtDate(points[0].date)}</span>
          <span>
            {points[points.length - 1].pct}% · {fmtDate(points[points.length - 1].date)}
          </span>
        </div>
      )}
    </div>
  );
}
