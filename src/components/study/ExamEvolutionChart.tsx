'use client';

// src/components/study/ExamEvolutionChart.tsx
//
// Mini-gráfico de evolução nas provas qualificantes — nasceu
// na antiga faixa de desempenho do módulo e foi extraído a
// 21/dez/2026 (09:16) pra os separadores Testes dos espaços de
// licença desenharem a evolução por matéria sem duplicar a
// lógica. (A faixa fundida saiu da página do módulo a
// 21/dez/2026 13:12, substituída pelos botões; o Progresso do
// módulo usa o ExamTrendCard, como o Progresso da licença.)
// Régua visual:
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
//
// Escala percentual VISÍVEL (dono, 21/dez/2026 11:14 + correção
// 12:12): grelha rotulada — as MESMAS linhas e rótulos do
// ExamTrendCard do Progresso (ProgressCard), pra os dois
// gráficos lerem igual: ver de relance onde a nota está face à
// aprovação, sem adivinhar a altura da linha. A primeira
// passagem (11:14) pôs a grelha só no cartão Exam Results do
// Progresso; o dono foi conferir a página do módulo ao vivo
// (/app/m/airframe, 12:12) e o gráfico DA FAIXA continuava sem
// grelha — "Não tá funcionando". Era ESTE componente que
// desenhava o gráfico da faixa (e desenha o dos separadores
// Testes dos espaços): a grelha vive aqui, uma vez, e todos os
// sítios renderizam a mesma escala.
//
// ESCALA INTEIRA (correção do dono, 21/dez/2026 13:14): a
// grelha cobre o eixo TODO, de 0% a 100%, de 10 em 10 — não só
// 70–100. Razão dele: "se ele tirar nota baixa ele vai precisar
// visualizar também" — um aluno com 40% tem de ver o ponto dele
// no gráfico, com a linha e o rótulo dessa altura. A geometria
// cresceu outra vez (H 124 → 204) pras onze linhas caberem
// legíveis; a escala continua 0–100 com a origem no zero, e a
// marca de aprovação tracejada desenha-se por cima da grelha.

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
  const H = 204;
  // PAD_L largo o bastante pra escala percentual visível à
  // esquerda (rótulos 0–100% de 10 em 10), como no ExamTrendCard.
  const PAD_L = 30;
  const PAD_R = 6;
  const PAD_T = 12;
  const PAD_B = 12;
  const plotW = W - PAD_L - PAD_R;
  const plotH = H - PAD_T - PAD_B;
  const y = (pct: number) => PAD_T + plotH * (1 - Math.min(100, Math.max(0, pct)) / 100);
  // A origem ocupa a borda esquerda da área de desenho
  // (x = PAD_L); as provas dividem o resto do eixo em ordem de
  // data, a última na borda direita.
  const x = (i: number) => PAD_L + (plotW * (i + 1)) / points.length;
  const line = [
    `${PAD_L.toFixed(1)},${y(0).toFixed(1)}`,
    ...points.map((p, i) => `${x(i).toFixed(1)},${y(p.pct).toFixed(1)}`),
  ].join(' ');

  const lineColor = tone === 'dark' ? '#f59e0b' : '#d97706';
  const passStroke = tone === 'dark' ? '#ffffff' : '#64748b';
  const passOpacity = tone === 'dark' ? 0.35 : 0.55;
  const midFill = tone === 'dark' ? '#0b1e3a' : '#ffffff';
  const captionCls = tone === 'dark' ? 'text-[#9fb3cc]' : 'text-[#64748b]';
  // Grelha: mesma régua do ExamTrendCard (ProgressCard) — linha
  // discreta + rótulo à esquerda; no tom escuro, branco a baixa
  // opacidade sobre o navy e rótulo no cinza-azulado da faixa.
  const gridStroke = tone === 'dark' ? '#ffffff' : '#e6ebf1';
  const gridOpacity = tone === 'dark' ? 0.12 : 1;
  const gridLabelFill = tone === 'dark' ? '#9fb3cc' : '#94a3b8';

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={ariaLabel}>
        {/* Escala percentual visível, INTEIRA (dono, 21/dez/2026
            13:14): grelha de 0% a 100%, de 10 em 10, com o rótulo
            de cada linha à esquerda — a mesma do ExamTrendCard
            do Progresso; a marca de aprovação (tracejada)
            desenha-se por cima da grelha. */}
        {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((g) => (
          <g key={g}>
            <line
              x1={PAD_L}
              x2={W - PAD_R}
              y1={y(g)}
              y2={y(g)}
              stroke={gridStroke}
              strokeOpacity={gridOpacity}
              strokeWidth="1"
            />
            <text
              x={PAD_L - 5}
              y={y(g) + 3}
              textAnchor="end"
              fontSize="9"
              fill={gridLabelFill}
            >
              {g}%
            </text>
          </g>
        ))}
        {passMark !== null && (
          <line
            x1={PAD_L}
            x2={W - PAD_R}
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
