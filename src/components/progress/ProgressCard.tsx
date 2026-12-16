'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { Minus, TrendingDown, TrendingUp } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import {
  FAM_WORLD_KEY,
  PROGRESS_AGENCIES,
  progressModule,
  progressWorld,
  type ProgressSummary,
} from '@/lib/progress';
import { getFamCourse } from '@/lib/fam/courses';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// ---------------------------------------------------------------------------
// "Meu progresso" (Charles, 30/nov/2026 — evolução da seção Study
// Progress da conta): o progresso do aluno vindo do SERVIDOR
// (GET /api/progress), agrupado por AGÊNCIA → LICENÇA → MATÉRIA, com
// % dominado, questões vistas/total, testes feitos, tendência simples
// (primeira × última nota de teste) e o HISTÓRICO DATADO de sessões.
// Só o próprio aluno vê o dele (a API lê o userId da sessão).
//
// Fail-soft em camadas:
//  - tabelas de produção ainda não aplicadas → a API responde
//    available:false e este cartão mostra EXATAMENTE o progresso
//    local do aparelho, como a seção antiga fazia;
//  - mundos que só existem no aparelho (histórico anterior ao sync)
//    aparecem numa subseção "neste aparelho" até o aluno abrir o
//    módulo de novo e a mescla subir os scores.
// ---------------------------------------------------------------------------

export type LocalStudyRow = {
  key: string;
  tests: number;
  best: number | null;
  latest: number | null;
  practiced: number;
};

type Props = {
  localRows: LocalStudyRow[];
  licenceTitle: (id: string) => string;
};

export default function ProgressCard({ localRows, licenceTitle }: Props) {
  const { t, lang } = useLang();
  const [summary, setSummary] = useState<ProgressSummary | null>(null);
  const [available, setAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/progress', { cache: 'no-store' });
        const j = await res.json().catch(() => null);
        if (!alive) return;
        if (res.ok && j?.ok) {
          setAvailable(!!j.available);
          setSummary({ agencies: Array.isArray(j.agencies) ? j.agencies : [] });
        } else {
          setAvailable(false);
        }
      } catch {
        if (alive) setAvailable(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const fmtDate = useMemo(
    () =>
      (iso: string): string => {
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) return '';
        return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }).format(d);
      },
    [lang],
  );

  const moduleName = (world: string, moduleId: string): string => {
    if (world === FAM_WORLD_KEY) {
      const m = moduleId.match(/^fam-(.+)-m(\d+)$/);
      if (m) {
        const course = getFamCourse(m[1]);
        return `${course ? course.title : m[1]} — ${t('fmModule')} ${m[2]}`;
      }
      return moduleId;
    }
    const mod = progressModule(world, moduleId);
    return mod ? t(mod.nameKey) : moduleId;
  };

  const worldName = (world: string): string => {
    if (world === FAM_WORLD_KEY) return 'FAM One';
    const w = progressWorld(world);
    return w ? t(w.nameKey) : licenceTitle(world);
  };

  const serverWorldKeys = useMemo(() => {
    const keys = new Set<string>();
    for (const a of summary?.agencies ?? []) for (const w of a.worlds) keys.add(w.world);
    return keys;
  }, [summary]);

  const localOnlyRows = localRows.filter((r) => !serverWorldKeys.has(r.key));
  const hasServer = available === true && (summary?.agencies.length ?? 0) > 0;

  return (
    <Card className="rounded-[30px] border-[#d7dee8] bg-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-[#0d213f]">{t('pgTitle')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {available === null ? (
          <p className="text-sm text-[#64748b]">{t('acnLoading')}</p>
        ) : hasServer ? (
          <>
            {(summary?.agencies ?? []).map((agencySummary) => {
              const agency = PROGRESS_AGENCIES.find((a) => a.key === agencySummary.agency);
              return (
                <div key={agencySummary.agency} className="space-y-4">
                  <div className="flex items-center gap-2">
                    {agency && (
                      <Image
                        src={agency.emblem}
                        alt=""
                        width={22}
                        height={22}
                        className="h-[22px] w-[22px] rounded-full object-cover"
                      />
                    )}
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-[#0d213f]">
                      {agency ? t(agency.nameKey) : agencySummary.agency}
                    </h3>
                  </div>

                  {agencySummary.worlds.map((world) => (
                    <div key={world.world} className="space-y-3 border-t border-[#eef1f5] pt-3">
                      <div className="text-sm font-semibold text-[#0d213f]">
                        {worldName(world.world)}
                      </div>

                      <ul className="space-y-3">
                        {world.modules.map((mod) => {
                          const trend =
                            mod.firstTestPct !== null &&
                            mod.latestTestPct !== null &&
                            mod.tests > 1
                              ? mod.latestTestPct - mod.firstTestPct
                              : null;
                          return (
                            <li key={mod.moduleId} className="space-y-1">
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <span className="text-sm font-medium text-[#0d213f]">
                                  {moduleName(world.world, mod.moduleId)}
                                </span>
                                <span className="text-xs text-[#64748b]">
                                  {mod.pctMastered !== null && (
                                    <>
                                      <span className="font-semibold text-[#0d213f]">
                                        {mod.pctMastered}%
                                      </span>{' '}
                                      {t('pgMastered')}
                                      {' · '}
                                    </>
                                  )}
                                  {t('pgSeen')}:{' '}
                                  <span className="text-[#0d213f]">
                                    {mod.seen}
                                    {mod.total !== null ? `/${mod.total}` : ''}
                                  </span>
                                  {mod.tests > 0 && (
                                    <>
                                      {' · '}
                                      {t('acnTestsTaken')}:{' '}
                                      <span className="text-[#0d213f]">{mod.tests}</span>
                                    </>
                                  )}
                                  {mod.practices > 0 && (
                                    <>
                                      {' · '}
                                      {t('pgPractices')}:{' '}
                                      <span className="text-[#0d213f]">{mod.practices}</span>
                                    </>
                                  )}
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

                              {mod.tests > 0 && mod.latestTestPct !== null && (
                                <p className="flex flex-wrap items-center gap-1 text-xs text-[#64748b]">
                                  {trend !== null && mod.firstTestPct !== null && (
                                    <>
                                      {t('pgFirst')}: {mod.firstTestPct}% · {t('acnLatest')}:{' '}
                                      {mod.latestTestPct}%{' '}
                                      {trend > 0 ? (
                                        <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
                                      ) : trend < 0 ? (
                                        <TrendingDown className="h-3.5 w-3.5 text-red-500" />
                                      ) : (
                                        <Minus className="h-3.5 w-3.5 text-[#64748b]" />
                                      )}
                                    </>
                                  )}
                                  {trend === null && (
                                    <>
                                      {t('acnLatest')}: {mod.latestTestPct}%
                                    </>
                                  )}
                                </p>
                              )}

                              {/* Média por prova (16/dez/2026): Best ·
                                  Average · Last 10 · Pass mark sobre as
                                  provas qualificantes (deck inteiro — a
                                  régua do Personal Best, no servidor). */}
                              {mod.avgExamPct !== null && mod.bestExamPct !== null && (
                                <div className="space-y-0.5">
                                  <p className="text-xs text-[#64748b]">
                                    {t('acnBest')}:{' '}
                                    <span className="font-medium text-[#0d213f]">
                                      {mod.bestExamPct}%
                                    </span>
                                    {' · '}
                                    {t('pgAverage')}:{' '}
                                    <span className="font-medium text-[#0d213f]">
                                      {mod.avgExamPct}%
                                    </span>
                                    {mod.examCount !== null &&
                                      mod.examCount > 10 &&
                                      mod.recentAvgExamPct !== null && (
                                        <>
                                          {' · '}
                                          {t('pgLastTen')}:{' '}
                                          <span className="font-medium text-[#0d213f]">
                                            {mod.recentAvgExamPct}%
                                          </span>
                                        </>
                                      )}
                                    {mod.passMark !== null && (
                                      <>
                                        {' · '}
                                        {t('pgPassMark')}:{' '}
                                        <span className="font-medium text-[#0d213f]">
                                          {mod.passMark}%
                                        </span>
                                      </>
                                    )}
                                  </p>
                                  <p className="text-[11px] text-[#94a3b8]">
                                    {t('pgAvgNote')}
                                    {mod.examCount !== null && (
                                      <>
                                        {' · '}
                                        {mod.examCount} {t('pgFullExams')}
                                      </>
                                    )}
                                  </p>
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>

                      {world.sessions.length > 0 && (
                        <div className="space-y-1">
                          <div className="text-xs font-semibold uppercase tracking-wide text-[#64748b]">
                            {t('pgHistory')}
                          </div>
                          <ul className="divide-y divide-[#eef1f5]">
                            {world.sessions.map((s) => (
                              <li
                                key={s.id}
                                className="flex flex-wrap items-center justify-between gap-2 py-1.5"
                              >
                                <span className="text-xs text-[#64748b]">
                                  {fmtDate(s.createdAt)} · {moduleName(world.world, s.moduleId)} ·{' '}
                                  {s.mode === 'test' ? t('pgModeTest') : t('pgModePractice')}
                                </span>
                                <span className="text-xs font-medium text-[#0d213f]">
                                  {s.pct}%{' '}
                                  <span className="font-normal text-[#64748b]">
                                    ({s.correct}/{s.total})
                                  </span>
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              );
            })}
            <p className="text-xs text-[#64748b]">{t('pgSyncedNote')}</p>
          </>
        ) : localRows.length === 0 ? (
          <p className="text-sm text-[#64748b]">{t('pgEmpty')}</p>
        ) : null}

        {/* Histórico que só existe NESTE aparelho (anterior ao sync ou
            de mundos ainda não abertos depois dele): some daqui quando
            a mescla subir os scores pro servidor. */}
        {available !== null && localOnlyRows.length > 0 && (
          <div className="space-y-2">
            {hasServer && (
              <div className="text-xs font-semibold uppercase tracking-wide text-[#64748b]">
                {t('acnStudyTitle')}
              </div>
            )}
            <ul className="divide-y divide-[#eef1f5]">
              {localOnlyRows.map((r) => (
                <li key={r.key} className="flex flex-wrap items-center justify-between gap-2 py-2">
                  <span className="text-sm font-medium text-[#0d213f]">{licenceTitle(r.key)}</span>
                  <span className="text-xs text-[#64748b]">
                    {t('acnTestsTaken')}: <span className="text-[#0d213f]">{r.tests}</span>
                    {r.best !== null && (
                      <>
                        {' · '}
                        {t('acnBest')}: <span className="text-[#0d213f]">{Math.round(r.best)}%</span>
                      </>
                    )}
                    {r.latest !== null && (
                      <>
                        {' · '}
                        {t('acnLatest')}: <span className="text-[#0d213f]">{Math.round(r.latest)}%</span>
                      </>
                    )}
                    {r.practiced > 0 && (
                      <>
                        {' · '}
                        {t('acnQuestionsPracticed')}:{' '}
                        <span className="text-[#0d213f]">{r.practiced}</span>
                      </>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#64748b]">{t('acnStudyDevice')}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
