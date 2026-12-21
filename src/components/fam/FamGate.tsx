// src/components/fam/FamGate.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Lock, Unlock, ArrowLeft } from 'lucide-react';

import {
  getStudentState,
  hasProductPremium,
  type StudentState,
} from '@/lib/entitlementsClient';
import { isDemoCourse, isFamModuleFree, isTrainingCourse, type FamCourse } from '@/lib/fam/courses';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

/** Loads the student snapshot and derives FAM One access for one course. */
export function useFamAccess(course: FamCourse) {
  const [ready, setReady] = useState(false);
  const [student, setStudent] = useState<StudentState | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const s = await getStudentState({ force: true });
        if (!alive) return;
        setStudent(s);
      } finally {
        if (!alive) return;
        setReady(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const premium = hasProductPremium(student, course.product);

  return {
    ready,
    student,
    premium,
    canAccessModule: (num: number) => isFamModuleFree(course, num) || premium,
  };
}

/**
 * The single FAM checkout implementation: POSTs /api/checkout with the
 * course product and redirects to the returned URL, degrading to the
 * fmCheckoutSoon note on failure. Used by LockedCard (locked module
 * pages) and by the course page header CTA — never duplicate it.
 */
export function FamBuyButton({ course }: { course: FamCourse }) {
  const { t } = useLang();
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  async function buy() {
    setBusy(true);
    setNote(null);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ licence: course.product }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.url) {
        window.location.href = data.url as string;
        return;
      }
      // Preço/checkout ainda não configurado (Stripe live vem depois):
      // degrada sem quebrar a página.
      setNote(t('fmCheckoutSoon'));
    } catch {
      setNote(t('fmCheckoutSoon'));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-2">
      {note ? (
        <div className="rounded-2xl border border-[#f59e0b] bg-[#fef3c7] p-3 text-xs text-[#92400e]">
          {note}
        </div>
      ) : null}

      <Button
        onClick={buy}
        disabled={busy}
        className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400"
      >
        <Unlock className="h-4 w-4 mr-2" />
        {busy ? t('fmOpeningCheckout') : `${t('fmUnlockFull')} — ${course.foundingPrice}`}
      </Button>
    </div>
  );
}

function LockedCard({
  course,
  title,
  moduleNum,
}: {
  course: FamCourse;
  title: string;
  moduleNum: number;
}) {
  const { t } = useLang();
  // Training fechado (21/dez/2026): abre com o acesso do curso — sem
  // preço nem botão de compra (decisão comercial do dono pendente).
  const closedTraining = isTrainingCourse(course) && !isDemoCourse(course);

  return (
    <div className="p-4 md:p-8">
      <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-[#0b1e3a]">
            <Lock className="h-5 w-5" />
            {title}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-3 text-sm text-[#334155]">
          <p>
            {t('fmModule')} {moduleNum} {t('fmGateBodyA')}{' '}
            <strong>{isTrainingCourse(course) ? `${t('trChip')} — ${course.title}` : `FAM One — ${course.title}`}</strong>
            {t('fmGateBodyB')}
          </p>

          {closedTraining ? (
            <div className="rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] p-3 space-y-1">
              <div className="text-sm font-semibold text-[#0b1e3a]">
                {t('fmCourseAccessNote')}
              </div>
              <div className="text-xs text-[#64748b]">
                {course.moduleCount} {t('fmModules')} · {course.lessonCount}{' '}
                {t('fmLessons')} · {course.questionCount} {t('fmQuestions')}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] p-3 space-y-1">
              <div className="text-sm text-[#0b1e3a]">
                <strong>{course.foundingPrice}</strong> {t('fmFoundingPrice')} ·{' '}
                <s className="text-[#94a3b8]">{course.price}</s>{' '}
                <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[11px] font-bold text-[#0b1e3a]">
                  {t('prSaveSmall')}
                </span>{' '}
                · {t('fmOneTime')} · {t('fmSixMonths')}
              </div>
              <div className="text-xs text-[#64748b]">
                {course.moduleCount} {t('fmModules')} · {course.lessonCount}{' '}
                {t('fmLessons')} · {course.questionCount} {t('fmQuestions')} ·{' '}
                {t('fmYoursToKeep')}
              </div>
              <div className="text-xs font-medium text-[#b45309]">
                {t('foundingEndsNote')}
              </div>
            </div>
          )}

          {/* Familiarization ≠ certification — must be unmistakable at the point of sale.
              Cursos de treinamento levam o aviso próprio de treinamento. */}
          <div className="rounded-2xl border border-[#f59e0b] bg-[#fef3c7] p-3 text-xs text-[#92400e]">
            {isTrainingCourse(course) ? t('trNotCertFull') : t('fmNotCertFull')}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            {closedTraining ? null : <FamBuyButton course={course} />}

            <Button
              asChild
              variant="outline"
              className="btn-outline-light rounded-full font-semibold"
            >
              <Link href={ROUTES.famCourse(course.slug)}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                {t('fmBackToCourse')}
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function FamGate({
  course,
  moduleNum,
  moduleTitle,
  children,
}: {
  course: FamCourse;
  moduleNum: number;
  moduleTitle: string;
  children: React.ReactNode;
}) {
  const { t } = useLang();
  const { ready, canAccessModule } = useFamAccess(course);
  const title = `${t('fmModule')} ${moduleNum} — ${moduleTitle}`;

  if (isFamModuleFree(course, moduleNum)) return <>{children}</>;

  if (!ready) {
    return (
      <div className="p-4 md:p-8">
        <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardHeader>
            <CardTitle className="font-display text-lg font-extrabold tracking-tight text-[#0b1e3a]">{title}</CardTitle>
          </CardHeader>
          <CardContent className="text-[#334155] text-sm">{t('fbLoading')}</CardContent>
        </Card>
      </div>
    );
  }

  if (!canAccessModule(moduleNum)) {
    return <LockedCard course={course} title={title} moduleNum={moduleNum} />;
  }

  return <>{children}</>;
}
