'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plane, ArrowRight, BookOpen, ClipboardCheck, Sparkles } from 'lucide-react';

import { FAM_COURSES, isTrainingCourse, type FamCourse } from '@/lib/fam/courses';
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
      <Card className="relative h-full cursor-pointer overflow-hidden rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] transition-all hover:shadow-md">
        <CardHeader className="px-5 pt-5 pb-1">
          <CardTitle className="flex items-center justify-between gap-2 font-display text-base font-extrabold text-[#0b1e3a]">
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
            <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[11px] font-bold text-[#0b1e3a]">
              {t('prSaveSmall')}
            </span>
            <div className="text-xs text-[#64748b]">
              {t('fmOneTime')} · {t('fmSixMonths')}
            </div>
          </div>
          <div className="rounded-full border border-[#0b1e3a] bg-[#0b1e3a] text-white text-sm font-semibold px-4 py-2 inline-flex items-center gap-2">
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
        <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
          <Plane className="h-3.5 w-3.5" />
          <span>{t('fmCatalogChip')}</span>
        </div>

        <h1 className="font-display text-2xl md:text-3xl font-black tracking-tight text-[#0b1e3a]">
          {t('fmCatalogH1')}
        </h1>

        <p className="text-sm text-[#334155] max-w-2xl">
          {t('fmCatalogIntro')}
        </p>

        <p className="text-sm font-medium text-[#b45309]">
          {t('foundingEndsNote')}
        </p>
      </div>

      {/* Prateleira das aeronaves (mock §9 do padrão aprovado,
          20/dez/2026): os totais reais da prateleira, computados
          do registro — aeronaves, módulos, lições e questões. */}
      {(() => {
        const fleet = FAM_COURSES.filter((c) => !isTrainingCourse(c));
        const totals = {
          aircraft: fleet.length,
          modules: fleet.reduce((a, c) => a + c.moduleCount, 0),
          lessons: fleet.reduce((a, c) => a + c.lessonCount, 0),
          questions: fleet.reduce((a, c) => a + c.questionCount, 0),
        };
        return (
          <section className="rounded-[24px] bg-[#0b1e3a] px-5 py-5 text-white md:px-6">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
              Shelf 02 · FAM One — Familiarização
            </div>
            <div className="mt-3 flex flex-wrap gap-x-8 gap-y-3">
              {[
                [String(totals.aircraft), 'aeronaves'],
                [String(totals.modules), 'módulos'],
                [String(totals.lessons), 'lições'],
                [totals.questions.toLocaleString('en-US'), 'questões'],
              ].map(([v, l]) => (
                <span key={l}>
                  <b className="block font-display text-2xl font-extrabold leading-none">{v}</b>
                  <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300">
                    {l}
                  </span>
                </span>
              ))}
              <span className="ml-auto max-w-xs text-[13px] leading-relaxed text-slate-300">
                Cada curso é uma aeronave de verdade, sistema a sistema. Os módulos 0 e 1 de
                cada curso são grátis com conta — você entra antes de pagar.
              </span>
            </div>
          </section>
        );
      })()}

      {/* Familiarization ≠ certification notice — linha de aeronaves */}
      <div className="callout-amber text-sm" role="note">
        {t('fmNotCertFull')}
      </div>

      {/* Live courses — familiarização de aeronaves (FAM One).
          Enquadramento de POSSE (dono, 21/dez/2026): a grelha do
          catálogo da casa fala como cursos do aluno, com o estado
          por cartão — nunca linguagem de montra. */}
      <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0b1e3a]">{t('hsYourCourses')}</h2>
      <div className="space-y-4">
        {FAM_COURSES.filter((c) => !isTrainingCourse(c)).map((course) => (
          <CourseCard key={course.slug} course={course} wings={!!wingsBySlug[course.slug]} />
        ))}
      </div>
    </div>
  );
}
