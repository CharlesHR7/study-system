'use client';

// src/components/study/ModuleProgressPanel.tsx
//
// Separador PROGRESSO da página do módulo (dono, 21/dez/2026
// 13:09–13:12, padrão aprovado no mock e na colagem do Progresso
// da Licence M): a MESMA estrutura do separador Progresso do
// espaço da licença (MSpaceProgress), adaptada ao módulo — DOIS
// CARTÕES FISICAMENTE SEPARADOS, nunca fundidos, sem nenhum
// número agregado:
//   (a) RESULTADOS DE EXAMES — só provas qualificantes de deck
//       inteiro DESTE módulo: Melhor · Mais recente e o gráfico
//       EVOLUÇÃO NAS PROVAS (o ExamTrendCard partilhado, com a
//       grelha de escala inteira 0–100% de 10 em 10 e a nota de
//       corte tracejada rotulada — correção do dono, 13:14).
//   (b) CONCLUSÃO DE CONTEÚDO — os assuntos/seções DO PRÓPRIO
//       módulo (topicBreakdown do motor, só tópicos da matéria),
//       cada um com barra, % de prontidão (dominadas/TOTAL do
//       tópico), "vistas: X/Y" e o selo de estado da régua única
//       (lib/masteryBand — 6 níveis: Fraco / Progredindo / Bom /
//       Forte / Dominado, mais o Iniciado auxiliar), com as duas
//       notas da colagem: a regra da pontuação ≥3 e a frase de
//       que uma medida nunca substitui a outra.
//
// Fontes: o resumo do servidor (useModuleProgress → /api/progress)
// para os exames, e o mapa de scores do motor para os tópicos —
// as mesmas fontes dos espaços, sem segunda contagem. Sem resumo
// do servidor (API indisponível), o cartão de exames mostra o
// estado vazio honesto em vez de inventar uma linha.

import React, { useMemo } from 'react';

import { useLang } from '@/lib/i18n';
import type { ProgressModuleSummary } from '@/lib/progress';
import { classifyMasteryBand } from '@/lib/masteryBand';
import MasteryBandChip from '@/components/spaces/MasteryBandChip';
import { ExamTrendCard, type TrendLicence } from '@/components/progress/ProgressCard';

/**
 * Linha da repartição de domínio por tópico DESTA matéria,
 * calculada no AdvancedEngine a partir do mapa de scores (só
 * tópicos com atividade; a classificação é a régua única de
 * lib/masteryBand, aplicada na renderização via
 * classifyMasteryBand). Vive aqui desde 21/dez/2026 — era o tipo
 * da antiga faixa de desempenho, que desapareceu.
 */
export type TopicBreakdownRow = {
  name: string;
  seen: number;
  mastered: number;
  /** Total de questões do tópico (o denominador da prontidão). */
  total: number;
  /** % de prontidão: dominadas / total (0–100, arredondada). */
  pct: number;
  band: 'notstarted' | 'started' | 'weak' | 'progressing' | 'good' | 'strong' | 'mastered';
};

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

export default function ModuleProgressPanel({
  mod,
  topicBreakdown,
  moduleTitle,
  passMarkFallback,
}: {
  /** Resumo do servidor deste módulo; null = API indisponível/a carregar. */
  mod: ProgressModuleSummary | null;
  topicBreakdown: TopicBreakdownRow[];
  moduleTitle: string;
  /** Nota de corte do exame (config da licença) quando o servidor não a dá. */
  passMarkFallback: number;
}) {
  const { t, lang } = useLang();

  const fmtDate = (iso: string): string => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(d);
  };

  const series = useMemo(() => mod?.examSeries ?? [], [mod]);
  const passMark = mod?.passMark ?? passMarkFallback;
  const best = mod?.bestExamPct ?? null;
  const latest = series.length > 0 ? series[series.length - 1].pct : null;

  const licences: TrendLicence[] = useMemo(
    () =>
      series.length >= 1
        ? [
            {
              world: 'module',
              label: moduleTitle,
              passMark,
              subjects: [{ name: moduleTitle, color: '#d97706', points: series }],
              lastActivity: Date.parse(series[series.length - 1].date) || 0,
            },
          ]
        : [],
    [series, moduleTitle, passMark],
  );

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">
          {t('spProgressT')}
        </h2>
        <p className="mt-0.5 text-sm text-[#64748b]">{t('spProgressD')}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2" data-module-progress>
        {/* (a) RESULTADOS DE EXAMES — provas qualificantes de deck inteiro apenas. */}
        <div
          className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm"
          data-module-progress-block="exam-results"
        >
          <div className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
            {t('spExamBlockT')}
          </div>
          <h3 className="mt-1 font-display text-base font-extrabold text-[#0d213f]">
            {t('spExamBlockD')}
          </h3>
          {best !== null && latest !== null && (
            <p className="mt-1 text-sm text-[#64748b]">
              {fill(t('spBestLatest'), { best, latest })}
            </p>
          )}
          <div className="mt-3">
            <ExamTrendCard licences={licences} t={t} fmtDate={fmtDate} />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#64748b]">
            {series.length > 0 ? t('spExamNote') : t('spExamNone')}
          </p>
        </div>

        {/* (b) CONCLUSÃO DE CONTEÚDO — assuntos do próprio módulo, régua score >= 3. */}
        <div
          className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm"
          data-module-progress-block="content-completion"
        >
          <div className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
            {t('spContentBlockT')}
          </div>
          {topicBreakdown.length === 0 ? (
            <p className="mt-3 text-sm text-[#64748b]">{t('mdPerfNoTopics')}</p>
          ) : (
            <ul className="mt-3 space-y-4">
              {topicBreakdown.map((r) => {
                const band = classifyMasteryBand(r.seen, r.mastered, r.total);
                return (
                  <li key={r.name} className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex min-w-0 flex-wrap items-center gap-2">
                        <span className="text-sm font-medium text-[#0d213f]">{r.name}</span>
                        <MasteryBandChip band={band} />
                      </span>
                      <span className="text-xs text-[#64748b]">
                        {t('pgSeen')}:{' '}
                        <span className="text-[#0d213f]">
                          {r.seen}/{r.total}
                        </span>
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#e6ebf1]">
                      <div
                        className="h-full rounded-full bg-[#d97706]"
                        style={{ width: `${Math.min(100, Math.max(0, r.pct))}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
          <p className="mt-4 text-xs leading-relaxed text-[#64748b]">{t('spMasteryRule')}</p>
          <p className="mt-2 border-t border-[#eef1f5] pt-3 text-xs leading-relaxed text-[#64748b]">
            {t('spDifferentQ')}
          </p>
        </div>
      </div>
    </div>
  );
}
