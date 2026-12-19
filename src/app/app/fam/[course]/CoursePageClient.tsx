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
import { hubAircraftShortLabel } from '@/lib/hub/constants';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';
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

export default function CoursePageClient({ slug }: { slug: string }) {
  const { t } = useLang();
  const course = getFamCourse(slug)!;
  const { ready, premium, canAccessModule } = useFamAccess(course);
  const courseComplete = useFamCourseComplete(course);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
            <BookOpen className="h-3 w-3" />
            {/* Cursos de treinamento têm selo próprio (decisão do
                proprietário, 6/dez/2026): nunca "FAM One". */}
            <span>{isTrainingCourse(course) ? t('trChip') : `FAM One · ${course.aircraft}`}</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
            {course.title}
          </h1>

          <p className="text-sm text-[#334155] max-w-2xl">{course.subtitle}</p>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#334155]">
            <span className="rounded-full border border-[#d7dee8] bg-white px-3 py-1">
              {course.moduleCount} {t('fmModules')}
            </span>
            <span className="rounded-full border border-[#d7dee8] bg-white px-3 py-1">
              {course.lessonCount} {t('fmLessons')}
            </span>
            <span className="rounded-full border border-[#d7dee8] bg-white px-3 py-1">
              {course.questionCount} {t('fmQuestions')}
            </span>
            {ready ? (
              premium ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#bbf7d0] bg-[#dcfce7] px-3 py-1 text-[#15803d]">
                  <Unlock className="h-3 w-3" /> {t('fmFullUnlocked')}
                </span>
              ) : isFoundingFreeCourse(course) ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#bbf7d0] bg-[#dcfce7] px-3 py-1 text-[#15803d]">
                  <Sparkles className="h-3 w-3" /> {t('fmFoundingFreeChip')}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#f59e0b] bg-[#fef3c7] px-3 py-1 text-[#92400e]">
                  <Sparkles className="h-3 w-3" /> {t('fmSampleLineA')}{' '}
                  {course.foundingPrice} ({t('fmFoundingWord')} · <s>{course.price}</s> ·{' '}
                  {t('prSaveSmall')})
                </span>
              )
            ) : null}
          </div>

          {ready && !premium && !isFoundingFreeCourse(course) ? (
            <p className="text-xs font-medium text-[#b45309]">
              {t('foundingEndsNote')}
            </p>
          ) : null}

          {ready && !premium && isFoundingFreeCourse(course) ? (
            <p className="text-xs font-medium text-[#15803d]">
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
              <span className="text-sm font-medium text-emerald-700">
                {t('fmCourseCompleted')}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Familiarization ≠ certification notice — ou, nos cursos de
          treinamento, o aviso próprio de treinamento (nunca o de
          familiarização). */}
      <div className="callout-amber text-sm" role="note">
        {isTrainingCourse(course) ? t('trNotCertFull') : t('fmNotCertFull')}
      </div>

      {/* Medalhas de Curso — a Prova Final (K-17): só nos cursos do
          registro (Fase 1: Human Factors One); o cartão devolve null
          nos outros. Visível desde o primeiro dia: é a montra do
          sistema (conclusão → Prova Final → medalha → Mural). */}
      <FinalTestCard course={course} />

      {/* Modules */}
      <div className="space-y-4">
        {course.modules.map((m) => {
          const open = !ready || canAccessModule(m.num);
          const locked = ready && !open;

          return (
            <Card
              key={m.id}
              className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm overflow-hidden"
            >
              <CardHeader className="px-5 pt-5 pb-2">
                <CardTitle className="flex items-center justify-between gap-2 text-base text-[#0d213f]">
                  <span className="leading-tight">
                    <span className="text-[#64748b] font-mono text-sm mr-2">
                      {m.id}
                    </span>
                    {m.title}
                  </span>

                  {!ready ? (
                    <Badge className="border-[#d7dee8] bg-white text-[#0d213f]" variant="outline">
                      …
                    </Badge>
                  ) : m.free ? (
                    <Badge
                      className="gap-1 border-[#f59e0b] bg-[#fef3c7] text-[#92400e]"
                      variant="outline"
                    >
                      <Sparkles className="h-3 w-3" /> {t('fmFreeSample')}
                    </Badge>
                  ) : locked ? (
                    <Badge className="gap-1 border-[#d7dee8] bg-white text-[#0d213f]" variant="outline">
                      <Lock className="h-3 w-3" /> {t('fmLocked')}
                    </Badge>
                  ) : (
                    <Badge
                      className="gap-1 bg-[#e6ebf1] text-[#0d213f] border border-[#d7dee8]"
                      variant="secondary"
                    >
                      <Unlock className="h-3 w-3" /> {t('fmUnlocked')}
                    </Badge>
                  )}
                </CardTitle>

                <CardDescription className="text-xs text-[#334155]">
                  {m.lessonCount} {t('fmLessons')} · {m.questionCount} {t('fmQuestions')}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-3 px-5 pb-5 pt-0">
                <details className="group">
                  <summary className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#1d4ed8] hover:underline list-none">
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
                    className="border border-[#0b1e3a] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
                  >
                    <Link href={ROUTES.famCourseSub(course.slug, `${m.id}/lessons`)}>
                      <BookOpen className="h-4 w-4 mr-2" />
                      {t('fmReadLessons')}
                    </Link>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    className="border-[#d7dee8] bg-white text-[#0d213f] hover:bg-[#f7f8fa]"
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

      {/* Investigation Cases ligados a este curso, como referência
          (Charles, 19/dez/2026) — no fim da página, sem interromper
          as lições; devolve null nos cursos sem casos mapeados. */}
      <RelatedCases courseSlug={course.slug} />
    </div>
  );
}
