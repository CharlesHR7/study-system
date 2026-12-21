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

import { getFamCourse, isFoundingFreeCourse, isTrainingCourse } from '@/lib/fam/courses';
import { useFamCourseComplete } from '@/lib/fam/completion';
import { courseMedalCourse } from '@/lib/courseMedals';
import { casesForCourse } from '@/lib/cases';
import { hubAircraftShortLabel } from '@/lib/hub/constants';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';
import { SpaceTabs, useSpaceTab } from '@/components/spaces/SpaceChrome';
import { useFamAccess, FamBuyButton } from '@/components/fam/FamGate';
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
  const { t } = useLang();
  const course = getFamCourse(slug)!;
  const { ready, premium, canAccessModule } = useFamAccess(course);
  const courseComplete = useFamCourseComplete(course);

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
            {isTrainingCourse(course) ? t('trChip') : `FAM One · ${course.aircraft}`}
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

          {ready ? (
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              {premium ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1 font-semibold text-emerald-300">
                  <Unlock className="h-3 w-3" /> {t('fmFullUnlocked')}
                </span>
              ) : isFoundingFreeCourse(course) ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1 font-semibold text-emerald-300">
                  <Sparkles className="h-3 w-3" /> {t('fmFoundingFreeChip')}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/50 bg-amber-400/10 px-3 py-1 font-semibold text-amber-200">
                  <Sparkles className="h-3 w-3" /> {t('fmSampleLineA')}{' '}
                  {course.foundingPrice} ({t('fmFoundingWord')} · <s>{course.price}</s> ·{' '}
                  {t('prSaveSmall')})
                </span>
              )}
            </div>
          ) : null}

          {ready && !premium && !isFoundingFreeCourse(course) ? (
            <p className="text-xs font-medium text-amber-300">
              {t('foundingEndsNote')}
            </p>
          ) : null}

          {ready && !premium && isFoundingFreeCourse(course) ? (
            <p className="text-xs font-medium text-emerald-300">
              {t('fmFoundingFreeNote')}
            </p>
          ) : null}

          {/* Único CTA de compra da página (não-owners): o mesmo
              FamBuyButton do LockedCard — uma implementação só.
              Cursos founding-free (Alternative F) não têm compra: sem botão. */}
          {ready && !premium && !isFoundingFreeCourse(course) ? (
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
        {isTrainingCourse(course) ? t('trNotCertFull') : t('fmNotCertFull')}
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

      {/* Modules */}
      {(!showTabs || effTab === 'modules') && (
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
                    {m.title}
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
                      <Sparkles className="h-3 w-3" /> {t('fmFreeSample')}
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
