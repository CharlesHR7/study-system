'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';

import AdvancedEngine, {
  type DeckSection,
  type RawQuestion,
} from '@/components/study/AdvancedEngine';
import FamGate from '@/components/fam/FamGate';

import {
  getFamCourse,
  getFamModule,
  isTrainingCourse,
  parseFamModuleParam,
} from '@/lib/fam/courses';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Corpo partilhado da prova de módulo de um curso FAM (era a página
// /app/fam/[course]/[module]/test). As duas rotas que o servem —
// /app/fam/<curso>/<módulo>/test e a casa canónica de treinamento
// /app/training/hf1/<módulo>/test — são cascas finas que só passam o
// curso e o módulo por prop: a rota de treinamento não tem o segmento
// [course], por isso não pode ler o curso de useParams.
export default function FamTestContent({
  courseSlug,
  moduleParam,
}: {
  courseSlug: string;
  moduleParam: string;
}) {
  const { t } = useLang();
  const course = getFamCourse(courseSlug);
  const num =
    course !== undefined ? parseFamModuleParam(course, moduleParam) : null;
  const mod = course && num !== null ? getFamModule(course, num) : undefined;

  // Questions come from /api/fam/<slug>/questions (session + entitlement
  // checked on the server) — the bank never ships in the client bundle.
  const [questions, setQuestions] = useState<RawQuestion[] | null>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (!course || !mod) return;
    let alive = true;
    (async () => {
      try {
        const res = await fetch(`/api/fam/${course.slug}/questions?module=${mod.id}`);
        const data = await res.json().catch(() => null);
        if (alive && res.ok && data?.ok) setQuestions(data.questions as RawQuestion[]);
        else if (alive) setLoadError(true);
      } catch {
        if (alive) setLoadError(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, [course, mod]);

  const sections: DeckSection[] = useMemo(() => {
    if (!course || !mod || !questions) return [];
    return [
      {
        id: `fam-${course.slug}-m${mod.id}`,
        title: `${t('fmModule')} ${mod.id} — ${mod.title}`,
        shortTitle: mod.id,
        subtitle: isTrainingCourse(course)
          ? `${t('trChip')} · ${course.title}`
          : `FAM One · ${course.aircraft} Familiarization`,
        topics: mod.lessons
          .filter((l) => l.toLowerCase().startsWith('lesson'))
          .map((l) => l.replace(/^Lesson\s+[\d.]+\s+—\s+/, '')),
        weight: 1,
        questions,
      },
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course, mod, questions, t]);

  if (!course || !mod) {
    return (
      <div className="p-4 md:p-8">
        <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardHeader>
            <CardTitle className="font-display text-lg font-extrabold tracking-tight text-[#0b1e3a]">{t('fmModuleNotFound')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-[#334155]">
            <p>{t('fmModuleNotExist')}</p>
            <Button
              asChild
              className="rounded-full bg-[#0b1e3a] font-semibold text-white hover:bg-[#122e56]"
            >
              <Link href={course ? ROUTES.famCourse(course.slug) : ROUTES.fam}>
                {t('fmBackToCourse')}
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const title = `${t('fmModule')} ${mod.num} — ${mod.title}`;

  return (
    <FamGate course={course} moduleNum={mod.num} moduleTitle={mod.title}>
      {questions ? (
        <AdvancedEngine
          moduleId={`fam-${course.slug}-m${mod.id}`}
          moduleTitle={title}
          moduleDescription={`${t('fmTestDescA')} ${mod.id}${t('fmTestDescB')}`}
          sections={sections}
          backHref={ROUTES.famCourse(course.slug)}
          backLabel={t('fmBackToCourse')}
          defaultTestQuestionCount={questions.length}
        />
      ) : loadError ? (
        <div className="p-4 md:p-8 space-y-3">
          <p className="text-sm text-[#334155]">
            The questions could not be loaded. Please check your connection
            and try again.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full border border-[#0b1e3a] bg-[#0b1e3a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#122e56]"
          >
            Reload
          </button>
        </div>
      ) : (
        <div className="p-4 md:p-8 text-sm text-[#334155]">Loading…</div>
      )}
    </FamGate>
  );
}
