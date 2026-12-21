'use client';

// src/components/spaces/MSpaceProgress.tsx
//
// Progresso do espaço AME — Licence M (Etapa 3 do redesign,
// 16/dez/2026; veredicto §9; checklist (iii)): DOIS BLOCOS
// FISICAMENTE SEPARADOS, nunca fundidos, sem nenhum número
// agregado:
//   (a) RESULTADOS DE EXAMES — só provas qualificantes de deck
//       inteiro: o MESMO ExamTrendCard da conta (importado de
//       components/progress/ProgressCard), alimentado pelos mesmos
//       resumos de lib/progressServer.getProgressSummary que a
//       conta e a Student Home lêem — fonte única, números iguais
//       em todo o lado. Best · Latest sobre a mesma série.
//   (b) CONCLUSÃO DE CONTEÚDO — por matéria: % dominado (régua por
//       questão, score >= 3) + questões vistas, com a régua dita
//       em palavras e a frase de que as duas medidas respondem a
//       perguntas diferentes.

import React, { useMemo } from 'react';

import { useLang } from '@/lib/i18n';
import { progressModule, type ProgressModuleSummary } from '@/lib/progress';
import { ExamTrendCard, type TrendLicence } from '@/components/progress/ProgressCard';

const TREND_COLORS = ['#d97706', '#2563eb', '#059669'];

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

export default function MSpaceProgress({
  modules,
  world = 'm',
  label = 'AME — Licence M',
}: {
  modules: ProgressModuleSummary[];
  /** Mundo de progresso das matérias (follow-on E/S, 21/dez/2026: o
   *  mesmo componente serve os três espaços AME; a M mantém os
   *  valores por omissão). */
  world?: string;
  label?: string;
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

  const { licences, best, latest } = useMemo(() => {
    const subjects: TrendLicence['subjects'] = [];
    let passMark: number | null = null;
    let bestPct: number | null = null;
    let latestPct: number | null = null;
    let latestAt = '';
    for (const mod of modules) {
      if (passMark === null && mod.passMark !== null) passMark = mod.passMark;
      if (mod.bestExamPct !== null) bestPct = bestPct === null ? mod.bestExamPct : Math.max(bestPct, mod.bestExamPct);
      if (mod.examSeries && mod.examSeries.length >= 1) {
        const nameKey = progressModule(world, mod.moduleId)?.nameKey;
        subjects.push({
          name: nameKey ? t(nameKey) : mod.moduleId,
          color: TREND_COLORS[subjects.length % TREND_COLORS.length],
          points: mod.examSeries,
        });
        const last = mod.examSeries[mod.examSeries.length - 1];
        if (last.date > latestAt) {
          latestAt = last.date;
          latestPct = last.pct;
        }
      }
    }
    const licences: TrendLicence[] =
      subjects.length > 0 && passMark !== null
        ? [{ world, label, passMark, subjects, lastActivity: Date.parse(latestAt) || 0 }]
        : [];
    return { licences, best: bestPct, latest: latestPct };
  }, [modules, t, world, label]);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2" data-space-progress>
      {/* (a) RESULTADOS DE EXAMES — provas qualificantes de deck inteiro apenas. */}
      <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm" data-space-progress-block="exam-results">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">{t('spExamBlockT')}</div>
        <h3 className="mt-1 font-display text-base font-extrabold text-[#0d213f]">{t('spExamBlockD')}</h3>
        {best !== null && latest !== null && (
          <p className="mt-1 text-sm text-[#64748b]">
            {fill(t('spBestLatest'), { best, latest })}
          </p>
        )}
        <div className="mt-3">
          <ExamTrendCard licences={licences} t={t} fmtDate={fmtDate} />
        </div>
        <p className="mt-3 text-xs leading-relaxed text-[#64748b]">
          {licences.length > 0 ? t('spExamNote') : t('spExamNone')}
        </p>
      </div>

      {/* (b) CONCLUSÃO DE CONTEÚDO — seen/mastered por matéria, régua score >= 3. */}
      <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm" data-space-progress-block="content-completion">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">{t('spContentBlockT')}</div>
        <ul className="mt-3 space-y-4">
          {modules.map((mod) => {
            const nameKey = progressModule(world, mod.moduleId)?.nameKey;
            return (
              <li key={mod.moduleId} className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-medium text-[#0d213f]">{nameKey ? t(nameKey) : mod.moduleId}</span>
                  <span className="text-xs text-[#64748b]">
                    {mod.pctMastered !== null && (
                      <>
                        <span className="font-semibold text-[#0d213f]">{mod.pctMastered}%</span> {t('pgMastered')}
                        {' · '}
                      </>
                    )}
                    {t('pgSeen')}:{' '}
                    <span className="text-[#0d213f]">
                      {mod.seen}
                      {mod.total !== null ? `/${mod.total}` : ''}
                    </span>
                  </span>
                </div>
                {mod.pctMastered !== null && (
                  <div className="h-2 overflow-hidden rounded-full bg-[#e6ebf1]">
                    <div
                      className="h-full rounded-full bg-[#d97706]"
                      style={{ width: `${Math.min(100, Math.max(0, mod.pctMastered))}%` }}
                    />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-xs leading-relaxed text-[#64748b]">{t('spMasteryRule')}</p>
        <p className="mt-2 border-t border-[#eef1f5] pt-3 text-xs leading-relaxed text-[#64748b]">{t('spDifferentQ')}</p>
      </div>
    </div>
  );
}
