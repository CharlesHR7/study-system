'use client';

// src/components/spaces/MSpaceHome.tsx
//
// LEARNING SPACE piloto — AME Licence M (Etapa 3 do redesign,
// 16/dez/2026; mock auditoria/mock-limpeza-2026-12-16/espaco.html;
// veredicto §8.5/§9; checklist (iii), (viii)). A página servidora
// (src/app/app/m/page.tsx) lê a read-model de espaços
// (lib/spacesServer) + getProgressSummary e entrega os dados; esta
// peça renderiza a anatomia do espaço:
//   breadcrumb → cabeçalho → separadores → a vista do separador.
// SEPARADORES REAIS (dono, 21/dez/2026): deixaram de ser âncoras
// sobre uma folha corrida — cada separador mostra SÓ a informação
// dele, com estado endereçável pelo hash (os hashes antigos
// #next-step/#subjects/#progress abrem o separador certo):
//   Visão geral → próximo passo + resumo curto + folhas/acesso/nota
//   Matérias    → a lista de matérias (a mesma de sempre, REGS incl.)
//   Prática     → sessões de prática e questões praticadas, por
//                 matéria e no total + histórico recente de sessões
//   Testes      → testes feitos por matéria, melhor nota e mais
//                 recente (régua de exames qualificantes)
//   Progresso   → domínio por matéria + gráfico de evolução nas
//                 provas (os dois blocos separados de sempre)
// Paridade de destinos com a antiga home /app/m: atalhos SP/AF/PP,
// REGS (?from=m), folhas de estudo da casa AME, UnlockCard e a nota
// (guia /become-ame) — guarda scripts/test-redesign-stage3.mjs.

import React from 'react';
import Link from 'next/link';

import LicenceStudyNote from '@/components/LicenceStudyNote';
import UnlockCard from '@/components/student/UnlockCard';
import SheetsEntryCard from '@/components/spaces/SheetsEntryCard';
import MSpaceProgress from '@/components/spaces/MSpaceProgress';
import { SubjectCards, subjectArt } from '@/components/spaces/SubjectCards';
import { SpaceAccessCard, SpaceBreadcrumb, SpaceHeader, SpaceTabs, useSpaceTab } from '@/components/spaces/SpaceChrome';
import { ContentLine } from '@/components/student-home/SpaceBits';
import { ROUTES } from '@/lib/routes';
import { useLang, type DictKey } from '@/lib/i18n';
import { progressModule, type ProgressModuleSummary, type ProgressSessionRow } from '@/lib/progress';
import { classifyMasteryBand } from '@/lib/masteryBand';
import ExamEvolutionChart from '@/components/study/ExamEvolutionChart';
import type { UserSpace } from '@/lib/spacesServer';

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

const SUBJECTS: { moduleId: string; href: string }[] = [
  { moduleId: 'standard-practices', href: ROUTES.mStandardPractices },
  { moduleId: 'airframe', href: ROUTES.mAirframe },
  { moduleId: 'powerplant', href: ROUTES.mPowerplant },
];

const SUBJECT_HREF: Record<string, string> = Object.fromEntries(SUBJECTS.map((s) => [s.moduleId, s.href]));

// Linhas do espaço: as três matérias do mundo m + o REGS transversal
// (mundo próprio), na mesma ordem da lista de matérias.
const ROWS: { moduleId: string; href: string; world: string }[] = [
  ...SUBJECTS.map((s) => ({ moduleId: s.moduleId, href: s.href, world: 'm' })),
  { moduleId: 'regs', href: `${ROUTES.regs}?from=m`, world: 'regs' },
];

type MTab = 'overview' | 'subjects' | 'practice' | 'tests' | 'progress';
const HASH_TO_TAB: Record<string, MTab> = {
  'next-step': 'overview',
  overview: 'overview',
  subjects: 'subjects',
  practice: 'practice',
  tests: 'tests',
  progress: 'progress',
};
const TAB_TO_HASH: Record<MTab, string> = {
  overview: 'next-step',
  subjects: 'subjects',
  practice: 'practice',
  tests: 'tests',
  progress: 'progress',
};

export type SpaceSession = ProgressSessionRow & { world: string };

export default function MSpaceHome({
  space,
  modules,
  regsModule,
  sessions,
}: {
  space: UserSpace;
  modules: ProgressModuleSummary[];
  regsModule: ProgressModuleSummary;
  sessions: SpaceSession[];
}) {
  const { t, lang } = useLang();
  const [tab, select] = useSpaceTab(HASH_TO_TAB, TAB_TO_HASH, 'overview');
  const byModule = new Map(modules.map((m) => [m.moduleId, m]));
  const moduleFor = (row: (typeof ROWS)[number]): ProgressModuleSummary | undefined =>
    row.moduleId === 'regs' ? regsModule : byModule.get(row.moduleId);
  const next = space.subject;
  const nextHref = next ? (SUBJECT_HREF[next.moduleId] ?? ROUTES.mStandardPractices) : ROUTES.mStandardPractices;
  const nextNameKey = next ? progressModule('m', next.moduleId)?.nameKey ?? null : null;
  const starterNameKey = progressModule('m', 'standard-practices')?.nameKey ?? null;

  const fmtDate = (iso: string): string => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(d);
  };

  // PRÁTICA — contagens exactas dos resumos por matéria (fonte
  // única); histórico recente = as sessões devolvidas pelo resumo.
  const totalPractices = ROWS.reduce((n, r) => n + (moduleFor(r)?.practices ?? 0), 0);
  const totalPracticedQuestions = ROWS.reduce((n, r) => n + (moduleFor(r)?.practicedQuestions ?? 0), 0);
  const recentPractice = sessions
    .filter((s) => s.mode === 'practice')
    .slice()
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .slice(0, 5);

  // TESTES — contagens exactas por matéria; melhor/mais recente com
  // a régua de qualificantes do resumo (bestExamPct/latestTestPct).
  const totalTests = ROWS.reduce((n, r) => n + (moduleFor(r)?.tests ?? 0), 0);

  return (
    <div className="space-y-6">
      <SpaceBreadcrumb
        crumbs={[
          { label: t('sbStudentHome'), href: ROUTES.appHome },
          { label: t('sbMyHangar'), href: ROUTES.myHangar },
          { label: 'AME One', href: ROUTES.appHub },
          { label: 'Licence M' },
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
          {/* PRÓXIMO PASSO — primeiro conteúdo do espaço: a matéria mais
              recentemente tocada (read-model), ou o arranque honesto em
              Standard Practices quando ainda não há actividade M. */}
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
                  {fill(t('spStartSubject'), { subject: starterNameKey ? t(starterNameKey) : 'Standard Practices' })}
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

          {/* RESUMO CURTO DO ESPAÇO — as matérias e os tamanhos de
              baralho, em texto (as entradas vivem no separador
              Matérias; aqui não há um segundo controlo por destino). */}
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

          {/* Study Sheets — entrada única da casa AME (paridade). A
              família Compass legada foi aposentada (21/dez/2026); o
              destino atual das folhas é a casa das Study Sheets. */}
          <SheetsEntryCard
            href={ROUTES.compassSheetsCasa('ame')}
            blurb="The designed study sheets for this licence — one sheet per topic: read the sheet first, then drill its linked questions."
          />

          {/* Acesso: o cartão de desbloqueio/estado de hoje + o cartão do
              espaço com o estado do passe e a porta das compras. */}
          <UnlockCard productId="m" />
          <SpaceAccessCard
            body={space.state === 'active' ? t('spAccessActive') : space.state === 'expired' ? t('spAccessExpired') : t('spAccessFree')}
          />

          {/* Cartão final — esqueleto comum (Alternativa A, 4/dez/2026). */}
          <LicenceStudyNote variant="mes" />
        </>
      )}

      {tab === 'subjects' && (
        <>
          {/* MATÉRIAS — UMA entrada por matéria (deduplicação 21/dez,
              correcção do dono: a grelha de ModuleShortcutCard repetia
              SP/AF/PP com descrições genéricas e um segundo botão pros
              mesmos destinos — removida; regra da casa: um controlo por
              destino). A lista informativa é a entrada única: linhas com
              seen/mastered separados + chip do último exame qualificante.
              O REGS transversal, que só existia na grelha, vive agora
              nesta lista com os seus dados reais e a porta ?from=m. */}
          <section id="subjects" data-space-subjects className="space-y-3">
            <div>
              <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">{t('hsYourModules')}</h2>
              <p className="mt-1 text-sm text-[#64748b]">{t('spSubjectsD')}</p>
            </div>
            {/* Matérias em CARTÕES VISUAIS (hierarquia do dono,
                21/dez/2026): os mesmos dados reais da lista antiga,
                um cartão por matéria, um controlo por destino. */}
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
        </>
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
        <>
          {/* PROGRESSO — dois blocos fisicamente separados (componente próprio). */}
          <section id="progress" data-space-progress-section className="space-y-3">
            <div>
              <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">{t('spProgressT')}</h2>
              <p className="mt-1 text-sm text-[#64748b]">{t('spProgressD')}</p>
            </div>
            <MSpaceProgress modules={modules} />
          </section>
        </>
      )}
    </div>
  );
}
