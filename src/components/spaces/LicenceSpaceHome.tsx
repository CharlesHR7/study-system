'use client';

// src/components/spaces/LicenceSpaceHome.tsx
//
// LEARNING SPACE — AME Licence E e Licence S (follow-on aprovado
// pelo dono, 21/dez/2026): as antigas "E – Licence Home" /
// "Structures – Licence Home" (cartões soltos, sem separadores)
// entram na MESMA concha da Licence M (commit a0be9f2): separadores
// REAIS e isolados com estado no hash —
//   Visão geral → próximo passo + resumo curto + cartão do Hub +
//                 folhas + desbloqueio/acesso + nota de estudo
//   Matérias    → matérias do mundo (e/s) + REGS transversal na
//                 mesma lista (sem duplicar entradas)
//   Prática     → sessões e questões praticadas reais, por matéria
//                 e no total + histórico recente
//   Testes      → testes feitos, melhor nota e mais recente, com a
//                 régua de qualificantes explicada (bloco Testes/
//                 Progresso partilham as frases da régua)
//   Progresso   → domínio por matéria + gráfico de evolução
//                 (MSpaceProgress generalizado por mundo)
// A página servidora lê UMA vez a read-model de espaços +
// getProgressSummary — fonte única dos números, como na M.
// Paridade de destinos com as páginas antigas: Hub (e/s), REGS
// (?from=e / ?from=s), folhas de estudo da casa AME, UnlockCard e a
// nota de estudo — nada se perde, nada se duplica.

import React from 'react';
import Link from 'next/link';
import { BookOpen } from 'lucide-react';

import LicenceStudyNote from '@/components/LicenceStudyNote';
import UnlockCard from '@/components/student/UnlockCard';
import SheetsEntryCard from '@/components/spaces/SheetsEntryCard';
import MSpaceProgress from '@/components/spaces/MSpaceProgress';
import { SubjectCards, subjectArt } from '@/components/spaces/SubjectCards';
import { SpaceAccessCard, SpaceBreadcrumb, SpaceHeader, SpaceTabs, useSpaceTab } from '@/components/spaces/SpaceChrome';
import { ContentLine } from '@/components/student-home/SpaceBits';
import { ROUTES } from '@/lib/routes';
import { useLang } from '@/lib/i18n';
import { progressModule, type ProgressModuleSummary, type ProgressSessionRow } from '@/lib/progress';
import { classifyMasteryBand } from '@/lib/masteryBand';
import ExamEvolutionChart from '@/components/study/ExamEvolutionChart';
import type { UserSpace } from '@/lib/spacesServer';

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

export type LicenceSpaceConfig = {
  /** Mundo de progresso: 'e' | 's'. */
  world: string;
  /** Rótulo do miolo: 'Licence E' | 'Licence S'. */
  licenceLabel: string;
  productId: 'e' | 's';
  /** Matérias do mundo, na ordem do registo (sem o REGS). */
  subjects: { moduleId: string; href: string }[];
  /** Origem do REGS transversal: 'e' | 's' (porta ?from=). */
  regsFrom: string;
  /** Texto do cartão das Study Sheets (casa AME) na Visão geral. */
  sheetsBlurb: string;
  /** Cartão do Hub — destino e textos das páginas antigas. */
  hub: { href: string; title: string; description: string; bullets: string[]; cta: string };
};

type Tab = 'overview' | 'subjects' | 'practice' | 'tests' | 'progress';
const HASH_TO_TAB: Record<string, Tab> = {
  'next-step': 'overview',
  overview: 'overview',
  subjects: 'subjects',
  practice: 'practice',
  tests: 'tests',
  progress: 'progress',
};
const TAB_TO_HASH: Record<Tab, string> = {
  overview: 'next-step',
  subjects: 'subjects',
  practice: 'practice',
  tests: 'tests',
  progress: 'progress',
};

export type SpaceSession = ProgressSessionRow & { world: string };

export default function LicenceSpaceHome({
  space,
  modules,
  regsModule,
  sessions,
  config,
}: {
  space: UserSpace;
  modules: ProgressModuleSummary[];
  regsModule: ProgressModuleSummary;
  sessions: SpaceSession[];
  config: LicenceSpaceConfig;
}) {
  const { t, lang } = useLang();
  const [tab, select] = useSpaceTab(HASH_TO_TAB, TAB_TO_HASH, 'overview');

  const ROWS: { moduleId: string; href: string; world: string }[] = [
    ...config.subjects.map((s) => ({ moduleId: s.moduleId, href: s.href, world: config.world })),
    { moduleId: 'regs', href: `${ROUTES.regs}?from=${config.regsFrom}`, world: 'regs' },
  ];
  const SUBJECT_HREF: Record<string, string> = Object.fromEntries(ROWS.map((r) => [r.moduleId, r.href]));

  const byModule = new Map(modules.map((m) => [m.moduleId, m]));
  const moduleFor = (row: (typeof ROWS)[number]): ProgressModuleSummary | undefined =>
    row.moduleId === 'regs' ? regsModule : byModule.get(row.moduleId);
  const next = space.subject;
  const starter = config.subjects[0];
  const nextHref = next ? (SUBJECT_HREF[next.moduleId] ?? starter.href) : starter.href;
  const nextNameKey = next ? progressModule(config.world, next.moduleId)?.nameKey ?? null : null;
  const starterNameKey = progressModule(config.world, starter.moduleId)?.nameKey ?? null;

  const fmtDate = (iso: string): string => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(d);
  };

  const totalPractices = ROWS.reduce((n, r) => n + (moduleFor(r)?.practices ?? 0), 0);
  const totalPracticedQuestions = ROWS.reduce((n, r) => n + (moduleFor(r)?.practicedQuestions ?? 0), 0);
  const recentPractice = sessions
    .filter((s) => s.mode === 'practice')
    .slice()
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .slice(0, 5);

  const totalTests = ROWS.reduce((n, r) => n + (moduleFor(r)?.tests ?? 0), 0);

  return (
    <div className="space-y-6">
      <SpaceBreadcrumb
        crumbs={[
          { label: t('sbStudentHome'), href: ROUTES.appHome },
          { label: t('sbMyHangar'), href: ROUTES.myHangar },
          { label: 'AME One', href: ROUTES.appHub },
          { label: config.licenceLabel },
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
          {/* PRÓXIMO PASSO — a matéria mais recentemente tocada
              (read-model), ou o arranque honesto na primeira matéria
              do mundo quando ainda não há actividade. */}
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
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569]">{t('spStartFirstD')}</p>
              </>
            )}
            <Link
              href={nextHref}
              className="mt-4 inline-flex h-11 items-center rounded-xl bg-[#f59e0b] px-5 text-sm font-bold text-[#0d213f] transition hover:bg-[#fbbf24]"
            >
              {t('stResume')} →
            </Link>
          </section>

          {/* RESUMO CURTO DO ESPAÇO — matérias e tamanhos de baralho,
              em texto (as entradas vivem no separador Matérias). */}
          <section className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
            <h2 className="font-display text-base font-extrabold text-[#0d213f]">{t('spInThisSpace')}</h2>
            <ul className="mt-3 space-y-2">
              {ROWS.map((row) => {
                const mod = moduleFor(row);
                const nameKey = progressModule(row.world, row.moduleId)?.nameKey;
                return (
                  <li key={row.moduleId} className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-[#0d213f]">{nameKey ? t(nameKey) : row.moduleId}</span>
                    <span className="text-xs text-[#64748b]">
                      {mod?.total != null ? fill(t('spDeckLine'), { total: mod.total }) : ''}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* HUB — o cartão das páginas antigas (destino único: o
              chooser do mundo, com módulos e logbook). */}
          <Link href={config.hub.href} className="block">
            <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm transition hover:bg-[#f7f8fa]">
              <div className="flex items-center gap-2 font-display text-base font-extrabold text-[#0d213f]">
                <span className="flex h-8 w-8 items-center justify-center rounded-2xl border border-[#d7dee8] bg-[#f7f8fa]">
                  <BookOpen className="h-4 w-4 text-[#0d213f]" />
                </span>
                {config.hub.title}
              </div>
              <p className="mt-2 text-sm text-[#475569]">{config.hub.description}</p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[#475569]">
                {config.hub.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              {/* Rótulo visual apenas — o cartão inteiro é o Link
                  (um controlo por destino). */}
              <div className="mt-4 rounded-xl border border-[#d7dee8] bg-[#f7f8fa] py-2 text-center text-sm text-[#0d213f]">
                {config.hub.cta}
              </div>
            </div>
          </Link>

          {/* Study Sheets — entrada única da casa AME (paridade). A
              família Compass legada foi aposentada (21/dez/2026); o
              destino atual das folhas é a casa das Study Sheets. */}
          <SheetsEntryCard href={ROUTES.compassSheetsCasa('ame')} blurb={config.sheetsBlurb} />

          {/* Acesso: desbloqueio/estado + cartão do espaço. */}
          <UnlockCard productId={config.productId} />
          <SpaceAccessCard
            body={space.state === 'active' ? t('spAccessActive') : space.state === 'expired' ? t('spAccessExpired') : t('spAccessFree')}
          />

          {/* Cartão final — esqueleto comum (Alternativa A, 4/dez/2026). */}
          <LicenceStudyNote variant="mes" />
        </>
      )}

      {tab === 'subjects' && (
        <section id="subjects" data-space-subjects className="space-y-3">
          <div>
            <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">{t('hsYourModules')}</h2>
            <p className="mt-1 text-sm text-[#64748b]">{t('spSubjectsD')}</p>
          </div>
          {/* Matérias em CARTÕES VISUAIS (hierarquia do dono,
              21/dez/2026): os mesmos dados reais da lista antiga. */}
          <SubjectCards
            cards={ROWS.map((row) => {
              const mod = moduleFor(row);
              const nameKey = progressModule(row.world, row.moduleId)?.nameKey;
              const lastExam = mod?.examSeries && mod.examSeries.length > 0 ? mod.examSeries[mod.examSeries.length - 1] : null;
              return {
                key: row.moduleId,
                name: nameKey ? t(nameKey) : row.moduleId,
                total: mod?.total ?? null,
                seen: mod?.seen ?? 0,
                pctMastered: mod?.pctMastered ?? null,
                examPct: lastExam ? lastExam.pct : null,
                // Faixa de prontidão + data do último exame
                // (dono, 21/dez/2026 09:16): a mesma régua e a
                // mesma fonte (resumo de progresso) da página da
                // matéria — dominadas ÷ total, ≥5 vistas.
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
                  {ROWS.map((row) => {
                    const mod = moduleFor(row);
                    const nameKey = progressModule(row.world, row.moduleId)?.nameKey;
                    return (
                      <li key={row.moduleId} className="flex flex-wrap items-baseline justify-between gap-2 py-4">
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
                {ROWS.map((row) => {
                  const mod = moduleFor(row);
                  const nameKey = progressModule(row.world, row.moduleId)?.nameKey;
                  return (
                    <li key={row.moduleId} className="py-4">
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
          <MSpaceProgress modules={modules} world={config.world} label={space.def.name} />
        </section>
      )}
    </div>
  );
}
