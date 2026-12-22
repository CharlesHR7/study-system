'use client';

// src/components/spaces/ExamSpaceHome.tsx
//
// LEARNING SPACE das provas FAA e dos módulos ANAC (separadores
// reais, dono 21/dez/2026 — "o site todo"): as antigas homes de
// exame (cabeçalho fixo + UnlockCard + um cartão de módulo + nota,
// tudo empilhado, sem cromagem de espaço) entram na MESMA concha
// da Licence M (a0be9f2), com separadores REAIS e isolados, estado
// no hash (hashes antigos das páginas não existiam — os destinos
// são os mesmos):
//   Visão geral → próximo passo + introdução da prova (o texto da
//                 home antiga, verbatim) + resumo curto +
//                 desbloqueio/acesso + nota legal da família
//   Matéria     → o módulo de estudo da prova com os dados reais
//                 do resumo (CEL/GMP/AVI incluem a linha do Básico
//                 partilhado, com o destino de hoje)
//   Prática     → sessões e questões praticadas reais + histórico
//   Testes      → testes feitos, melhor nota e mais recente
//                 (régua de exames qualificantes)
//   Progresso   → domínio + gráfico de evolução, por mundo
//                 (MSpaceProgress generalizado; dois grupos nas
//                 habilitações ANAC: a habilitação e o Básico)
// A página servidora lê a read-model (lib/examSpaceServer — as
// mesmas fontes e regras de lib/spacesServer) + getProgressSummary:
// fonte única dos números, como na M.

import React from 'react';
import Link from 'next/link';

import UnlockCard from '@/components/student/UnlockCard';
import MSpaceProgress from '@/components/spaces/MSpaceProgress';
import { SubjectCards, subjectArt } from '@/components/spaces/SubjectCards';
import { SpaceAccessCard, SpaceBreadcrumb, SpaceHeader, SpaceTabs, useSpaceTab } from '@/components/spaces/SpaceChrome';
import { ContentLine } from '@/components/student-home/SpaceBits';
import { ROUTES } from '@/lib/routes';
import { useLang } from '@/lib/i18n';
import { progressModule, type ProgressModuleSummary } from '@/lib/progress';
import { classifyMasteryBand } from '@/lib/masteryBand';
import ExamEvolutionChart from '@/components/study/ExamEvolutionChart';
import type { UserSpace } from '@/lib/spacesServer';
import type { ExamSpaceSession } from '@/lib/examSpaceServer';

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

export type ExamRow = { world: string; moduleId: string; href: string };
export type ExamProgressGroup = { world: string; label: string; modules: ProgressModuleSummary[] };

type ExamTab = 'overview' | 'subjects' | 'practice' | 'tests' | 'progress';
const HASH_TO_TAB: Record<string, ExamTab> = {
  'next-step': 'overview',
  overview: 'overview',
  subjects: 'subjects',
  practice: 'practice',
  tests: 'tests',
  progress: 'progress',
};
const TAB_TO_HASH: Record<ExamTab, string> = {
  overview: 'next-step',
  subjects: 'subjects',
  practice: 'practice',
  tests: 'tests',
  progress: 'progress',
};

export default function ExamSpaceHome({
  space,
  familyLabel,
  familyHref,
  productId,
  rows,
  groups,
  sessions,
  intro,
  note,
  courseSlot,
  subjectsNote,
}: {
  space: UserSpace;
  familyLabel: string;
  familyHref: string;
  productId: React.ComponentProps<typeof UnlockCard>['productId'];
  rows: ExamRow[];
  groups: ExamProgressGroup[];
  sessions: ExamSpaceSession[];
  intro: React.ReactNode;
  note: React.ReactNode;
  courseSlot?: React.ReactNode;
  subjectsNote?: React.ReactNode;
}) {
  const { t, lang } = useLang();
  const [tab, select] = useSpaceTab(HASH_TO_TAB, TAB_TO_HASH, 'overview');

  const byKey = new Map<string, ProgressModuleSummary>();
  for (const g of groups) for (const m of g.modules) byKey.set(`${g.world}/${m.moduleId}`, m);
  const moduleFor = (row: ExamRow): ProgressModuleSummary | undefined => byKey.get(`${row.world}/${row.moduleId}`);

  const next = space.subject;
  const nextRow = next ? rows.find((r) => r.moduleId === next.moduleId) : undefined;
  const starter = rows[0];
  const nextHref = nextRow?.href ?? starter.href;
  const nextNameKey = next ? progressModule(nextRow?.world ?? starter.world, next.moduleId)?.nameKey ?? null : null;
  const starterNameKey = progressModule(starter.world, starter.moduleId)?.nameKey ?? null;

  const fmtDate = (iso: string): string => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(d);
  };

  const totalPractices = rows.reduce((n, r) => n + (moduleFor(r)?.practices ?? 0), 0);
  const totalPracticedQuestions = rows.reduce((n, r) => n + (moduleFor(r)?.practicedQuestions ?? 0), 0);
  const recentPractice = sessions
    .filter((s) => s.mode === 'practice')
    .slice()
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .slice(0, 5);
  const totalTests = rows.reduce((n, r) => n + (moduleFor(r)?.tests ?? 0), 0);

  return (
    <div className="space-y-6">
      <SpaceBreadcrumb
        crumbs={[
          { label: t('sbStudentHome'), href: ROUTES.appHome },
          { label: t('sbMyHangar'), href: ROUTES.myHangar },
          { label: familyLabel, href: familyHref },
          { label: space.def.name },
        ]}
      />

      <SpaceHeader emblem={space.def.emblem} name={space.def.name} meta={space.def.meta} state={space.state} />

      <SpaceTabs
        label={space.def.name}
        tabs={[
          { labelKey: 'spOverview', href: '#next-step', active: tab === 'overview', onSelect: () => select('overview') },
          { labelKey: 'spSubjects', href: '#subjects', active: tab === 'subjects', onSelect: () => select('subjects') },
          { labelKey: 'spPractice', href: '#practice', active: tab === 'practice', onSelect: () => select('practice') },
          { labelKey: 'spTests', href: '#tests', active: tab === 'tests', onSelect: () => select('tests') },
          { labelKey: 'spProgress', href: '#progress', active: tab === 'progress', onSelect: () => select('progress') },
        ]}
      />

      {tab === 'overview' && (
        <>
          {/* PRÓXIMO PASSO — a matéria tocada (read-model) ou o
              arranque honesto no módulo da prova. */}
          <section id="next-step" data-space-next-step className="rounded-[26px] border-2 border-[#f59e0b] bg-[#fff8e6] p-6 shadow-sm">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#92400e]">{t('spNextStep')}</div>
            {next ? (
              <>
                <div className="mt-1 font-display text-xl font-extrabold tracking-tight text-[#0d213f]">
                  {fill(t('spContinue'), { subject: nextNameKey ? t(nextNameKey) : next.moduleId })}
                </div>
                <div className="mt-2">
                  <ContentLine space={space} />
                </div>
                <p className="mt-1 text-sm text-[#475569]">{t('spPickUpD')}</p>
              </>
            ) : (
              <>
                <div className="mt-1 font-display text-xl font-extrabold tracking-tight text-[#0d213f]">
                  {fill(t('spStartSubject'), { subject: starterNameKey ? t(starterNameKey) : starter.moduleId })}
                </div>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569]">{t('spStartExamD')}</p>
              </>
            )}
            <Link
              href={nextHref}
              className="mt-4 inline-flex h-11 items-center rounded-xl bg-[#f59e0b] px-5 text-sm font-bold text-[#0d213f] transition hover:bg-[#fbbf24]"
            >
              {t('stResume')} →
            </Link>
          </section>

          {/* INTRODUÇÃO DA PROVA — o texto da home antiga, verbatim. */}
          <section className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
            <div className="text-sm leading-relaxed text-[#334155]">{intro}</div>
          </section>

          {/* Cartão do curso desenhado da prova (quando existe). */}
          {courseSlot}

          {/* RESUMO CURTO DO ESPAÇO — o módulo e o tamanho do
              baralho, em texto (a entrada vive no separador Matéria). */}
          <section className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
            <h2 className="font-display text-base font-extrabold text-[#0d213f]">{t('spInThisSpace')}</h2>
            <ul className="mt-3 space-y-2">
              {rows.map((row) => {
                const mod = moduleFor(row);
                const nameKey = progressModule(row.world, row.moduleId)?.nameKey;
                return (
                  <li key={`${row.world}/${row.moduleId}`} className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-[#0d213f]">{nameKey ? t(nameKey) : row.moduleId}</span>
                    <span className="text-xs text-[#64748b]">
                      {mod?.total != null ? fill(t('spDeckLine'), { total: mod.total }) : ''}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Acesso: desbloqueio/estado + cartão do espaço. */}
          <UnlockCard productId={productId} />
          <SpaceAccessCard
            body={space.state === 'active' ? t('spAccessActive') : space.state === 'expired' ? t('spAccessExpired') : t('spAccessFree')}
          />

          {/* Nota legal da família (a da home antiga, verbatim). */}
          {note}
        </>
      )}

      {tab === 'subjects' && (
        <section id="subjects" data-space-subjects className="space-y-3">
          <div>
            <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">{t('hsYourModules')}</h2>
            <p className="mt-1 text-sm text-[#64748b]">{t('spSubjectsExamD')}</p>
          </div>
          {/* Matérias em CARTÕES VISUAIS (hierarquia do dono,
              21/dez/2026): os mesmos dados reais da lista antiga. */}
          <SubjectCards
            cards={rows.map((row) => {
              const mod = moduleFor(row);
              const nameKey = progressModule(row.world, row.moduleId)?.nameKey;
              const lastExam = mod?.examSeries && mod.examSeries.length > 0 ? mod.examSeries[mod.examSeries.length - 1] : null;
              return {
                key: `${row.world}/${row.moduleId}`,
                name: nameKey ? t(nameKey) : row.moduleId,
                total: mod?.total ?? null,
                seen: mod?.seen ?? 0,
                pctMastered: mod?.pctMastered ?? null,
                examPct: lastExam ? lastExam.pct : null,
                // Faixa de prontidão + data do último exame
                // (dono, 21/dez/2026 09:16): a mesma régua e a
                // mesma fonte (resumo de progresso) da página da
                // matéria — dominadas ÷ total, régua única
                // (lib/masteryBand, amostra mínima adaptativa).
                band:
                  mod && mod.total !== null
                    ? classifyMasteryBand(mod.seen, mod.mastered, mod.total)
                    : null,
                examDate: lastExam ? fmtDate(lastExam.date) : null,
                href: row.href,
                art: subjectArt(row.moduleId),
              };
            })}
          />
          {subjectsNote}
        </section>
      )}

      {tab === 'practice' && (
        <section id="practice" className="space-y-3">
          <div>
            <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">{t('spPracticeT')}</h2>
            <p className="mt-1 text-sm text-[#64748b]">{t('spPracticeD')}</p>
          </div>
          {totalPractices === 0 ? (
            <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
              <p className="text-sm leading-relaxed text-[#64748b]">{t('spPracticeNone')}</p>
            </div>
          ) : (
            <>
              <div className="rounded-[26px] border border-[#d7dee8] bg-white px-5 shadow-sm">
                <div className="border-b border-[#eef1f5] py-4 text-sm font-bold text-[#0d213f]">
                  {fill(t('spPracticeLine'), { sessions: totalPractices, questions: totalPracticedQuestions })}
                </div>
                <ul className="divide-y divide-[#eef1f5]">
                  {rows.map((row) => {
                    const mod = moduleFor(row);
                    const nameKey = progressModule(row.world, row.moduleId)?.nameKey;
                    return (
                      <li key={`${row.world}/${row.moduleId}`} className="flex flex-wrap items-baseline justify-between gap-2 py-4">
                        <span className="text-sm font-bold text-[#0d213f]">{nameKey ? t(nameKey) : row.moduleId}</span>
                        <span className="text-xs text-[#64748b]">
                          {fill(t('spPracticeLine'), {
                            sessions: mod?.practices ?? 0,
                            questions: mod?.practicedQuestions ?? 0,
                          })}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
              {recentPractice.length > 0 && (
                <div className="rounded-[26px] border border-[#d7dee8] bg-white px-5 shadow-sm">
                  <div className="pt-4 text-xs font-semibold uppercase tracking-wider text-[#64748b]">{t('pgHistory')}</div>
                  <ul className="divide-y divide-[#eef1f5]">
                    {recentPractice.map((s) => {
                      const nameKey = progressModule(s.world, s.moduleId)?.nameKey;
                      return (
                        <li key={`${s.world}-${s.id}`} className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                          <span className="text-sm text-[#0d213f]">
                            {nameKey ? t(nameKey) : s.moduleId}
                            <span className="ml-2 text-xs text-[#64748b]">{fmtDate(s.createdAt)}</span>
                          </span>
                          <span className="text-xs font-semibold text-[#0d213f]">
                            {s.correct}/{s.total} · {s.pct}%
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </>
          )}
        </section>
      )}

      {tab === 'tests' && (
        <section id="tests" className="space-y-3">
          <div>
            <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">{t('spTestsT')}</h2>
            <p className="mt-1 text-sm text-[#64748b]">{t('spTestsD')}</p>
          </div>
          {totalTests === 0 ? (
            <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
              <p className="text-sm leading-relaxed text-[#64748b]">{t('spTestsNone')}</p>
            </div>
          ) : (
            <div className="rounded-[26px] border border-[#d7dee8] bg-white px-5 shadow-sm">
              <ul className="divide-y divide-[#eef1f5]">
                {rows.map((row) => {
                  const mod = moduleFor(row);
                  const nameKey = progressModule(row.world, row.moduleId)?.nameKey;
                  return (
                    <li key={`${row.world}/${row.moduleId}`} className="py-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm font-bold text-[#0d213f]">{nameKey ? t(nameKey) : row.moduleId}</span>
                        <span className="text-xs text-[#64748b]">{fill(t('spTestsLine'), { tests: mod?.tests ?? 0 })}</span>
                      </div>
                      {mod && (mod.bestExamPct !== null || mod.latestTestPct !== null) && (
                        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#64748b]">
                          {mod.bestExamPct !== null && <span>{fill(t('spBestShort'), { pct: mod.bestExamPct })}</span>}
                          {mod.latestTestPct !== null && <span>{fill(t('spLatestShort'), { pct: mod.latestTestPct })}</span>}
                          {mod.examCount !== null && mod.examCount > 0 && (
                            <span>
                              {mod.examCount} {t('pgFullExams')}
                            </span>
                          )}
                        </div>
                      )}
                      {/* Mini-gráfico de evolução DESTA matéria
                          (dono, 21/dez/2026 09:16): o mesmo
                          componente do gráfico da página do módulo,
                          em tom claro — origem em 0%, um ponto por
                          prova qualificante da série do resumo. */}
                      {mod?.examSeries && mod.examSeries.length >= 1 && (
                        <div className="mt-2 max-w-md">
                          <ExamEvolutionChart
                            series={mod.examSeries}
                            passMark={mod.passMark}
                            fmtDate={fmtDate}
                            tone="light"
                            ariaLabel={t('spExamChart')}
                          />
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </section>
      )}

      {tab === 'progress' && (
        <section id="progress" data-space-progress-section className="space-y-3">
          <div>
            <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">{t('spProgressT')}</h2>
            <p className="mt-1 text-sm text-[#64748b]">{t('spProgressD')}</p>
          </div>
          <div className="space-y-4">
            {groups.map((g) => (
              <MSpaceProgress key={g.world} modules={g.modules} world={g.world} label={g.label} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
