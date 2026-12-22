'use client';

import React from 'react';
import Link from 'next/link';
import {
  BookOpen,
  ClipboardCheck,
  Lock,
  Unlock,
  ChevronDown,
  Sparkles,
} from 'lucide-react';

import { getFamCourse, isDemoCourse as isDemoCourseFn, isLicenceCourse, isTrainingCourse, type FamCourse } from '@/lib/fam/courses';
import { CardArtBand } from '@/components/student-home/HouseBits';
import type { DictKey } from '@/lib/i18n';
import { useFamCourseComplete } from '@/lib/fam/completion';
import { courseMedalCourse } from '@/lib/courseMedals';
import { casesForCourse } from '@/lib/cases';
import { hubAircraftShortLabel } from '@/lib/hub/constants';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';
import { SpaceTabs, useSpaceTab } from '@/components/spaces/SpaceChrome';
import { useFamAccess, FamBuyButton } from '@/components/fam/FamGate';
import { oneTimePriceOf } from '@/lib/checkoutClient';
import FinalTestCard from '@/components/fam/FinalTestCard';
import RelatedCases from '@/components/cases/RelatedCases';
import { LevelPin } from '@/components/hub/LevelPin';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

type FamTab = 'modules' | 'final' | 'cases';
const HASH_TO_TAB: Record<string, FamTab> = {
  modules: 'modules',
  final: 'final',
  cases: 'cases',
};
const TAB_TO_HASH: Record<FamTab, string> = {
  modules: 'modules',
  final: 'final',
  cases: 'cases',
};

export default function CoursePageClient({ slug }: { slug: string }) {
  const { t, lang } = useLang();
  const course = getFamCourse(slug)!;
  const { ready, premium, canAccessModule } = useFamAccess(course);
  const courseComplete = useFamCourseComplete(course);
  // Curso demo da casa (Adenda 4 do QA, 21/dez/2026): o founding-free
  // (hoje só o HF1) é a MONTRA — selo "Curso demo" em vez de "amostra
  // grátis", e os módulos na grelha visual do mock das casas.
  const isDemoCourse = isDemoCourseFn(course);
  // Training VENDE desde 21/dez/2026 (tabela final do dono): os
  // cursos Training têm preço e botão de compra como os FAM — só o
  // curso demo (HF1) não se vende.
  const moduleTitle = (m: (typeof course.modules)[number]) =>
    lang === 'pt' || lang === 'es' || lang === 'fr'
      ? (m.titleByLang?.[lang] ?? m.title)
      : m.title;

  // SEPARADORES REAIS (dono, 21/dez/2026 — "o site todo"): o corpo
  // do curso deixa de ser uma folha corrida de temas empilhados
  // (módulos + Prova Final + casos). Os blocos satélite só existem
  // em alguns cursos — o cartão da Prova Final só nos cursos do
  // registo de medalhas, os casos só nos cursos com casos mapeados —
  // por isso a barra de separadores só aparece quando há pelo menos
  // um satélite, e cada satélite é separador só quando tem conteúdo
  // neste curso. Sem satélites, a página fica exactamente como era:
  // cabeçalho + aviso + módulos. O cabeçalho do curso e o aviso
  // legal ficam ACIMA dos separadores (identidade + aviso, como o
  // cabeçalho do espaço na Licence M).
  const hasFinal = !!courseMedalCourse(course.slug);
  const hasCases = casesForCourse(course.slug).length > 0;
  const showTabs = hasFinal || hasCases;
  const [tab, select] = useSpaceTab(HASH_TO_TAB, TAB_TO_HASH, 'modules');
  const effTab: FamTab =
    tab === 'final' && !hasFinal ? 'modules' : tab === 'cases' && !hasCases ? 'modules' : tab;

  return (
    <div className="space-y-6">
      {/* Header — faixa navy do padrão aprovado da casa: kicker
          âmbar, título display, contadores em display com rótulos
          uppercase e o estado de acesso em pílula. */}
      <section className="overflow-hidden rounded-[24px] bg-[#0b1e3a] text-white shadow-[0_8px_28px_rgba(13,33,63,0.12)]">
        <div className="space-y-3 p-6 md:p-8">
          {/* Cursos de treinamento têm selo próprio (decisão do
              proprietário, 6/dez/2026): nunca "FAM One". */}
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
            {isTrainingCourse(course)
              ? t('trChip')
              : isLicenceCourse(course)
                ? `${course.line} · ${course.aircraft}`
                : `FAM One · ${course.aircraft}`}
          </div>

          <h1 className="font-display text-3xl font-black tracking-tight md:text-4xl">
            {course.title}
          </h1>

          <p className="max-w-2xl text-[15px] leading-relaxed text-slate-200">
            {course.subtitle}
          </p>

          <div className="flex flex-wrap gap-x-7 gap-y-3 pt-1">
            {[
              [course.moduleCount, t('fmModules')],
              [course.lessonCount, t('fmLessons')],
              [course.questionCount, t('fmQuestions')],
            ].map(([v, l]) => (
              <span key={l}>
                <b className="block font-display text-2xl font-extrabold leading-none">
                  {v}
                </b>
                <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300">
                  {l}
                </span>
              </span>
            ))}
          </div>

          {/* Selo do curso demo (Adenda 4): marca o CURSO como a
              montra da casa — visível para todos, tenha ou não
              acesso completo; substitui a leitura de "amostra". */}
          {isDemoCourse ? (
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/60 bg-amber-400/15 px-3 py-1 font-bold uppercase tracking-wide text-amber-300">
                <Sparkles className="h-3 w-3" /> {t('fmDemoCourse')}
              </span>
            </div>
          ) : null}

          {ready ? (
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              {premium ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1 font-semibold text-emerald-300">
                  <Unlock className="h-3 w-3" /> {t('fmFullUnlocked')}
                </span>
              ) : null}
              {isDemoCourse ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-sky-400/40 bg-sky-400/10 px-3 py-1 font-semibold text-sky-300">
                  <Sparkles className="h-3 w-3" /> {t('fmDemoCourse')}
                </span>
              ) : premium ? null : (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/50 bg-amber-400/10 px-3 py-1 font-semibold text-amber-200">
                  <Sparkles className="h-3 w-3" /> {t('fmSampleLineA')}{' '}
                  {oneTimePriceOf(course.product) ?? course.price}
                </span>
              )}
            </div>
          ) : null}

          {/* Único CTA de compra da página (não-owners): o mesmo
              FamBuyButton do LockedCard — uma implementação só.
              Só o curso demo não tem compra: sem botão. */}
          {ready && !premium && !isDemoCourse ? (
            <div className="pt-1">
              <FamBuyButton course={course} />
            </div>
          ) : null}

          {/* Selo de conclusão: asas FAM — só pra quem tem o curso E
              concluiu (todas as aulas + provas ≥70%, neste aparelho). */}
          {ready && premium && courseComplete && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <LevelPin pin={{ kind: 'fam', aircraft: hubAircraftShortLabel(course.slug) }} />
              <span className="text-sm font-medium text-emerald-300">
                {t('fmCourseCompleted')}
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Familiarization ≠ certification notice — ou, nos cursos de
          treinamento, o aviso próprio de treinamento (nunca o de
          familiarização). */}
      <div className="callout-amber text-sm" role="note">
        {isTrainingCourse(course)
          ? t('trNotCertFull')
          : course.slug === 'reg1'
            ? t('rgcNotCertFull')
            : course.slug === 'str1'
              ? t('strNotCertFull')
              : course.slug === 'easa-m10'
                ? t('easaM10NotCertFull')
                : course.slug === 'easa-m9'
                  ? t('easaM9NotCertFull')
                : course.slug === 'easa-m7'
                  ? t('easaM7NotCertFull')
                : course.slug === 'easa-m6'
                  ? t('easaM6NotCertFull')
                : course.slug === 'easa-m11'
                  ? t('easaM11NotCertFull')
                : course.slug === 'easa-m1'
                  ? t('easaM1NotCertFull')
                : course.slug === 'easa-m2'
                  ? t('easaM2NotCertFull')
                : course.slug === 'easa-m3'
                  ? t('easaM3NotCertFull')
                : course.slug === 'easa-m4'
                  ? t('easaM4NotCertFull')
                : course.slug === 'easa-m5'
                  ? t('easaM5NotCertFull')
                : course.slug === 'easa-m8'
                  ? t('easaM8NotCertFull')
                : course.slug === 'easa-m12'
                  ? t('easaM12NotCertFull')
                : course.slug === 'easa-m13'
                  ? t('easaM13NotCertFull')
                : course.slug === 'easa-m14'
                  ? t('easaM14NotCertFull')
                : course.slug === 'easa-m15'
                  ? t('easaM15NotCertFull')
                : course.slug === 'easa-m16'
                  ? t('easaM16NotCertFull')
                : course.slug === 'easa-m17'
                  ? t('easaM17NotCertFull')
                : isLicenceCourse(course)
                  ? t('lcNotCertFull')
                  : t('fmNotCertFull')}
      </div>

      {showTabs && (
        <SpaceTabs
          label={course.title}
          tabs={[
            { labelKey: 'spModules', href: '#modules', active: effTab === 'modules', onSelect: () => select('modules') },
            ...(hasFinal
              ? [{ labelKey: 'fmTabFinal' as const, href: '#final', active: effTab === 'final', onSelect: () => select('final') }]
              : []),
            ...(hasCases
              ? [{ labelKey: 'fmTabCases' as const, href: '#cases', active: effTab === 'cases', onSelect: () => select('cases') }]
              : []),
          ]}
        />
      )}

      {/* Medalhas de Curso — a Prova Final (K-17): só nos cursos do
          registro (Fase 1: Human Factors One); o cartão devolve null
          nos outros. Com separadores, vive no seu separador; sem
          satélites nesta página, fica onde sempre esteve. */}
      {(!showTabs || effTab === 'final') && <FinalTestCard course={course} />}

      {/* Modules — no curso demo (Adenda 4), a grelha visual do
          mock das casas; nos outros cursos, a lista de sempre. */}
      {(!showTabs || effTab === 'modules') && isDemoCourse && (
        <DemoModuleGrid
          course={course}
          ready={ready}
          canAccessModule={canAccessModule}
          moduleTitle={moduleTitle}
          t={t}
        />
      )}
      {(!showTabs || effTab === 'modules') && !isDemoCourse && (
      <div className="space-y-4">
        {course.modules.map((m) => {
          const open = !ready || canAccessModule(m.num);
          const locked = ready && !open;

          return (
            <Card
              key={m.id}
              className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] overflow-hidden"
            >
              <CardHeader className="bg-[#0b1e3a] px-5 py-4 text-white">
                <CardTitle className="flex items-center justify-between gap-2 font-display text-base font-extrabold tracking-tight text-white">
                  <span className="leading-tight">
                    <span className="font-mono text-sm font-semibold tracking-[0.08em] text-amber-400 mr-2">
                      {m.id}
                    </span>
                    {moduleTitle(m)}
                  </span>

                  {!ready ? (
                    <Badge className="border-[#d7dee8] bg-white text-[#0b1e3a]" variant="outline">
                      …
                    </Badge>
                  ) : m.free && !premium ? (
                    <Badge
                      className="gap-1 border-[#f59e0b] bg-[#fef3c7] text-[#92400e]"
                      variant="outline"
                    >
                      <Sparkles className="h-3 w-3" />{' '}
                      {t('fmDemoCourse')}
                    </Badge>
                  ) : locked ? (
                    <Badge className="gap-1 border-[#d7dee8] bg-white text-[#0b1e3a]" variant="outline">
                      <Lock className="h-3 w-3" /> {t('fmLocked')}
                    </Badge>
                  ) : (
                    <Badge
                      className="gap-1 bg-[#e6ebf1] text-[#0b1e3a] border border-[#d7dee8]"
                      variant="secondary"
                    >
                      <Unlock className="h-3 w-3" /> {t('fmUnlocked')}
                    </Badge>
                  )}
                </CardTitle>

                <CardDescription className="text-xs text-slate-300">
                  {m.lessonCount} {t('fmLessons')} · {m.questionCount} {t('fmQuestions')}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-3 px-5 pb-5 pt-4">
                <details className="group">
                  <summary className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4 list-none">
                    <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" />
                    {t('fmLessonsInModule')}
                  </summary>
                  <ul className="mt-2 space-y-1 text-[13px] text-[#334155] list-disc pl-5">
                    {m.lessons.map((l) => (
                      <li key={l}>{l.replace(/^Lesson\s+[\d.]+\s+—\s+/, '')}</li>
                    ))}
                  </ul>
                </details>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button
                    asChild
                    className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400"
                  >
                    <Link href={ROUTES.famCourseSub(course.slug, `${m.id}/lessons`)}>
                      <BookOpen className="h-4 w-4 mr-2" />
                      {t('fmReadLessons')}
                    </Link>
                  </Button>

                  <Button
                    asChild
                    className="rounded-full bg-[#0b1e3a] font-semibold text-white hover:bg-[#122e56]"
                  >
                    <Link href={ROUTES.famCourseSub(course.slug, `${m.id}/test`)}>
                      <ClipboardCheck className="h-4 w-4 mr-2" />
                      {t('fmTakeTest')} ({m.questionCount} {t('fmQuestions')})
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      )}
      {/* Investigation Cases ligados a este curso, como referência
          (Charles, 19/dez/2026) — com separadores, vivem no seu
          separador; sem satélites, no fim da página, sem interromper
          as lições; devolve null nos cursos sem casos mapeados. */}
      {(!showTabs || effTab === 'cases') && <RelatedCases courseSlug={course.slug} />}
    </div>
  );
}

/**
 * Grelha de módulos do CURSO DEMO no modelo do mock das casas
 * (Adenda 4 do QA, 21/dez/2026 — o HF1 é a implementação de
 * referência do padrão novo): cartões visuais em 2 colunas, faixa
 * de arte do assunto (blueprint + emblema, como nos cartões de
 * casa), título grande, contagens, selo de curso demo; o cartão
 * inteiro é o alvo primário (abre as aulas — padrão da Adenda 3)
 * e a prova do módulo é a acção secundária, menor e por cima da
 * camada. Os outros cursos mantêm a lista até migrarem para este
 * padrão.
 */
function DemoModuleGrid({
  course,
  ready,
  canAccessModule,
  moduleTitle,
  t,
}: {
  course: FamCourse;
  ready: boolean;
  canAccessModule: (num: number) => boolean;
  moduleTitle: (m: FamCourse['modules'][number]) => string;
  t: (k: DictKey) => string;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {course.modules.map((m) => {
        const open = !ready || canAccessModule(m.num);
        const locked = ready && !open;
        const lessonsHref = ROUTES.famCourseSub(course.slug, `${m.id}/lessons`);
        const testHref = ROUTES.famCourseSub(course.slug, `${m.id}/test`);
        return (
          <div
            key={m.id}
            className="group relative flex flex-col overflow-hidden rounded-[22px] border border-[#d7dee8] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="relative">
              <CardArtBand art={null} emblem="/emblems/training.png" label={m.id} />
              <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-amber-400/60 bg-[#0b1e3a]/85 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-amber-300">
                <Sparkles className="h-3 w-3" /> {t('fmDemoCourse')}
              </span>
            </div>
            <Link
              href={lessonsHref}
              className="absolute inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b1e3a]"
              aria-label={`${t('fmReadLessons')}: ${moduleTitle(m)}`}
            />
            <div className="flex flex-1 flex-col p-4">
              <div className="font-display text-lg font-extrabold leading-tight tracking-tight text-[#0d213f]">
                {moduleTitle(m)}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-semibold text-[#0d213f]">
                <span>
                  {m.lessonCount} {t('fmLessons')}
                </span>
                <span>
                  {m.questionCount} {t('fmQuestions')}
                </span>
                {locked ? (
                  <span className="inline-flex items-center gap-1 text-[#64748b]">
                    <Lock className="h-3.5 w-3.5" /> {t('fmLocked')}
                  </span>
                ) : null}
              </div>
              <div className="relative z-10 mt-auto pt-4">
                <Button
                  asChild
                  size="sm"
                  className="rounded-full bg-[#0b1e3a] font-semibold text-white hover:bg-[#122e56]"
                >
                  <Link href={testHref}>
                    <ClipboardCheck className="h-4 w-4 mr-2" />
                    {t('fmTakeTest')} ({m.questionCount} {t('fmQuestions')})
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
