'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

import { FAM_COURSES, isTrainingCourse } from '@/lib/fam/courses';
import { isFamCourseComplete } from '@/lib/fam/completion';
import { getStudentState, hasProductPremium, type StudentState } from '@/lib/entitlementsClient';
import { useLang } from '@/lib/i18n';
import { TrainingCourseCard } from '@/components/fam/TrainingCourseCard';

/**
 * Índice da área de TREINAMENTO (decisão do proprietário, 6/dez/2026):
 * a área tem casa própria — cartão próprio no Lobby e índice próprio
 * em /app/training — e o Human Factors One SAIU do catálogo FAM One
 * ("tira ele de dentro do FAM One", 6/dez/2026 ~22:03). Este índice
 * lista os cursos de treinamento do registro (lib/fam/courses,
 * isTrainingCourse) — hoje só o Human Factors One; cursos novos de
 * treinamento aparecem aqui ao entrarem no registro, sem tocar nesta
 * página. A casca (título/aviso curto) é do layout da área.
 */
export default function TrainingIndexPage() {
  const { t } = useLang();
  const courses = FAM_COURSES.filter((c) => isTrainingCourse(c));
  // Asas de conclusão: curso próprio (premium) + concluído neste aparelho.
  const [wingsBySlug, setWingsBySlug] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let alive = true;
    (async () => {
      const student: StudentState | null = await getStudentState().catch(() => null);
      if (!alive) return;
      const map: Record<string, boolean> = {};
      for (const c of courses) {
        map[c.slug] =
          hasProductPremium(student, c.product) && isFamCourseComplete(c);
      }
      setWingsBySlug(map);
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
          {/* Moeda da área (arte aprovada pelo proprietário,
              6/dez/2026 ~23:19) no lugar do ícone provisório. */}
          <Image
            src="/emblems/training.png"
            alt=""
            width={16}
            height={16}
            className="h-4 w-4 shrink-0"
            aria-hidden
          />
          <span>{t('trChip')}</span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
          {t('trCatalogTitle')}
        </h1>

        <p className="text-sm text-[#334155] max-w-2xl">
          {t('trCatalogIntro')}
        </p>
      </div>

      {/* Training ≠ AMO regulatory training — aviso próprio da área */}
      <div className="callout-amber text-sm" role="note">
        {t('trNotCertFull')}
      </div>

      {/* Cursos de treinamento ao vivo */}
      <div className="space-y-4">
        {courses.map((course) => (
          <TrainingCourseCard key={course.slug} course={course} wings={!!wingsBySlug[course.slug]} />
        ))}
      </div>
    </div>
  );
}
