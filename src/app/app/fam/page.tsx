'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plane, ArrowRight, BookOpen, ClipboardCheck, Sparkles, GraduationCap } from 'lucide-react';

import { FAM_COURSES, isFoundingFreeCourse, isTrainingCourse, type FamCourse } from '@/lib/fam/courses';
import { isFamCourseComplete } from '@/lib/fam/completion';
import { getStudentState, hasProductPremium, type StudentState } from '@/lib/entitlementsClient';
import { hubAircraftShortLabel } from '@/lib/hub/constants';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';
import { LevelPin } from '@/components/hub/LevelPin';

import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

function CourseCard({ course, wings }: { course: FamCourse; wings: boolean }) {
  const { t } = useLang();
  return (
    <Link href={ROUTES.famCourse(course.slug)} className="block">
      <Card className="relative h-full cursor-pointer overflow-hidden rounded-[30px] border-[#d7dee8] bg-white shadow-sm transition-all hover:bg-[#f7f8fa] hover:shadow-md">
        <CardHeader className="px-5 pt-5 pb-1">
          <CardTitle className="flex items-center justify-between gap-2 text-base text-[#0d213f]">
            <span className="flex items-center gap-2">
              <span className="h-9 w-9 rounded-2xl bg-[#0b1e3a] flex items-center justify-center">
                <Plane className="h-4 w-4 text-white" />
              </span>
              <span className="leading-tight">
                {course.aircraft} Familiarization
              </span>
            </span>
            <Badge className="gap-1 bg-[#dcfce7] text-[#15803d] border border-[#bbf7d0]" variant="secondary">
              {t('fmLive')}
            </Badge>
          </CardTitle>
          <CardDescription className="text-xs text-[#334155]">
            {course.subtitle}
          </CardDescription>
        </CardHeader>

        <CardContent className="px-5 pt-0 pb-2 text-[13px] text-[#334155] space-y-2">
          <div className="flex flex-wrap gap-2">
            {wings && (
              <span className="inline-flex items-center gap-1.5">
                <LevelPin pin={{ kind: 'fam', aircraft: hubAircraftShortLabel(course.slug) }} />
                <span className="text-xs font-medium text-emerald-700">
                  {t('fmCourseCompleted')}
                </span>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs">
              <BookOpen className="h-3 w-3" /> {course.moduleCount} {t('fmModules')} ·{' '}
              {course.lessonCount} {t('fmLessons')}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs">
              <ClipboardCheck className="h-3 w-3" /> {course.questionCount} {t('fmQuestions')}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f59e0b] bg-[#fef3c7] px-3 py-1 text-xs text-[#92400e]">
              <Sparkles className="h-3 w-3" /> {t('fmFreeSampleChip')}
            </span>
          </div>
          <p>
            {t('fmCatalogBody')}
          </p>
        </CardContent>

        <CardFooter className="px-5 pt-0 pb-5 flex items-center justify-between gap-3">
          <div className="text-sm text-[#0d213f]">
            <strong>{course.foundingPrice}</strong> {t('fmFoundingWord')}{' '}
            <s className="text-[#94a3b8]">{course.price}</s>{' '}
            <span className="rounded-full bg-[#f59e0b] px-2 py-0.5 text-[11px] font-bold text-[#111827]">
              {t('prSaveSmall')}
            </span>
            <div className="text-xs text-[#64748b]">
              {t('fmOneTime')} · {t('fmSixMonths')}
            </div>
          </div>
          <div className="rounded-xl border border-[#0b1e3a] bg-[#0b1e3a] text-white text-sm px-4 py-2 inline-flex items-center gap-2">
            {t('fmOpenCourse')} <ArrowRight className="h-4 w-4" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}

/**
 * Cartão de curso de TREINAMENTO (decisão do proprietário, 6/dez/2026):
 * o Human Factors One NÃO é familiarização de aeronave — é um curso de
 * treinamento com estatuto próprio, apresentado na sua própria secção,
 * com o seu próprio nome (course.title, nunca "<aeronave> Familiarization")
 * e o seu próprio aviso (trNotCertFull, não o aviso de familiarização).
 */
function TrainingCourseCard({ course, wings }: { course: FamCourse; wings: boolean }) {
  const { t } = useLang();
  const foundingFree = isFoundingFreeCourse(course);
  return (
    <Link href={ROUTES.famCourse(course.slug)} className="block">
      <Card className="relative h-full cursor-pointer overflow-hidden rounded-[30px] border-[#d7dee8] bg-white shadow-sm transition-all hover:bg-[#f7f8fa] hover:shadow-md">
        <CardHeader className="px-5 pt-5 pb-1">
          <CardTitle className="flex items-center justify-between gap-2 text-base text-[#0d213f]">
            <span className="flex items-center gap-2">
              <span className="h-9 w-9 rounded-2xl bg-[#0b1e3a] flex items-center justify-center">
                <GraduationCap className="h-4 w-4 text-white" />
              </span>
              <span className="leading-tight">
                {course.title}
              </span>
            </span>
            <Badge className="gap-1 bg-[#dcfce7] text-[#15803d] border border-[#bbf7d0]" variant="secondary">
              {t('fmLive')}
            </Badge>
          </CardTitle>
          <CardDescription className="text-xs text-[#334155]">
            {course.subtitle}
          </CardDescription>
        </CardHeader>

        <CardContent className="px-5 pt-0 pb-2 text-[13px] text-[#334155] space-y-2">
          <div className="flex flex-wrap gap-2">
            {wings && (
              <span className="inline-flex items-center gap-1.5">
                <LevelPin pin={{ kind: 'fam', aircraft: hubAircraftShortLabel(course.slug) }} />
                <span className="text-xs font-medium text-emerald-700">
                  {t('fmCourseCompleted')}
                </span>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs">
              <BookOpen className="h-3 w-3" /> {course.moduleCount} {t('fmModules')} ·{' '}
              {course.lessonCount} {t('fmLessons')}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs">
              <ClipboardCheck className="h-3 w-3" /> {course.questionCount} {t('fmQuestions')}
            </span>
            {!foundingFree && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f59e0b] bg-[#fef3c7] px-3 py-1 text-xs text-[#92400e]">
                <Sparkles className="h-3 w-3" /> {t('fmFreeSampleChip')}
              </span>
            )}
          </div>
        </CardContent>

        <CardFooter className="px-5 pt-0 pb-5 flex items-center justify-between gap-3">
          {foundingFree ? (
            <div className="text-sm text-[#15803d]">
              <strong>{t('fmFoundingFreeChip')}</strong>
              <div className="text-xs text-[#64748b]">
                {t('fmFoundingFreeNote')}
              </div>
            </div>
          ) : (
            <div className="text-sm text-[#0d213f]">
              <strong>{course.foundingPrice}</strong> {t('fmFoundingWord')}{' '}
              <s className="text-[#94a3b8]">{course.price}</s>{' '}
              <span className="rounded-full bg-[#f59e0b] px-2 py-0.5 text-[11px] font-bold text-[#111827]">
                {t('prSaveSmall')}
              </span>
              <div className="text-xs text-[#64748b]">
                {t('fmOneTime')} · {t('fmSixMonths')}
              </div>
            </div>
          )}
          <div className="rounded-xl border border-[#0b1e3a] bg-[#0b1e3a] text-white text-sm px-4 py-2 inline-flex items-center gap-2 shrink-0">
            {t('fmOpenCourse')} <ArrowRight className="h-4 w-4" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}

export default function FamCatalogPage() {
  const { t } = useLang();
  // Asas de conclusão: curso próprio (premium) + concluído neste aparelho.
  const [wingsBySlug, setWingsBySlug] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let alive = true;
    (async () => {
      const student: StudentState | null = await getStudentState().catch(() => null);
      if (!alive) return;
      const map: Record<string, boolean> = {};
      for (const c of FAM_COURSES) {
        map[c.slug] =
          hasProductPremium(student, c.product) && isFamCourseComplete(c);
      }
      setWingsBySlug(map);
    })();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
          <Plane className="h-3 w-3" />
          <span>{t('fmCatalogChip')}</span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
          {t('fmCatalogH1')}
        </h1>

        <p className="text-sm text-[#334155] max-w-2xl">
          {t('fmCatalogIntro')}
        </p>

        <p className="text-sm font-medium text-[#b45309]">
          {t('foundingEndsNote')}
        </p>
      </div>

      {/* Familiarization ≠ certification notice — linha de aeronaves */}
      <div className="callout-amber text-sm" role="note">
        {t('fmNotCertFull')}
      </div>

      {/* Live courses — familiarização de aeronaves (FAM One) */}
      <div className="space-y-4">
        {FAM_COURSES.filter((c) => !isTrainingCourse(c)).map((course) => (
          <CourseCard key={course.slug} course={course} wings={!!wingsBySlug[course.slug]} />
        ))}
      </div>

      {/* Training — secção própria (decisão do proprietário, 6/dez/2026):
          cursos de treinamento NÃO são familiarização de aeronave. */}
      {FAM_COURSES.some((c) => isTrainingCourse(c)) && (
        <div className="space-y-4 pt-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
              <GraduationCap className="h-3 w-3" />
              <span>{t('trChip')}</span>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
              {t('trCatalogTitle')}
            </h2>

            <p className="text-sm text-[#334155] max-w-2xl">
              {t('trCatalogIntro')}
            </p>
          </div>

          <div className="callout-amber text-sm" role="note">
            {t('trNotCertFull')}
          </div>

          <div className="space-y-4">
            {FAM_COURSES.filter((c) => isTrainingCourse(c)).map((course) => (
              <TrainingCourseCard key={course.slug} course={course} wings={!!wingsBySlug[course.slug]} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
