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
  // Posse por curso (premium válido) — estado VISUAL do cartão
  // (cores vs. preto e branco + cadeado); null = a carregar.
  const [ownedBySlug, setOwnedBySlug] = useState<Record<string, boolean> | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const student: StudentState | null = await getStudentState().catch(() => null);
      if (!alive) return;
      const map: Record<string, boolean> = {};
      const owned: Record<string, boolean> = {};
      for (const c of courses) {
        owned[c.slug] = hasProductPremium(student, c.product);
        map[c.slug] =
          hasProductPremium(student, c.product) && isFamCourseComplete(c);
      }
      setWingsBySlug(map);
      setOwnedBySlug(owned);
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
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0b1e3a]">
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

        <h1 className="font-display text-2xl md:text-3xl font-black tracking-tight text-[#0b1e3a]">
          {t('trCatalogTitle')}
        </h1>

        <p className="text-sm text-[#334155] max-w-2xl">
          {t('trCatalogIntro')}
        </p>
      </div>

      {/* Prateleira do Training (mock §10 do padrão aprovado,
          20/dez/2026): totais reais computados do registro e a
          faixa do período fundador. */}
      {(() => {
        const totals = {
          courses: courses.length,
          modules: courses.reduce((a, c) => a + c.moduleCount, 0),
          lessons: courses.reduce((a, c) => a + c.lessonCount, 0),
          questions: courses.reduce((a, c) => a + c.questionCount, 0),
        };
        return (
          <section className="rounded-[24px] bg-[#0b1e3a] px-5 py-5 text-white md:px-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
                Shelf 03 — Continuing Training
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-[11px] font-extrabold tracking-[0.06em] text-[#0b1e3a]">
                HUMAN FACTORS ONE · CURSO DEMO ABERTO
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-x-8 gap-y-3">
              {[
                [String(totals.courses), 'cursos'],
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
                O treino que a profissão pede todos os anos, no mesmo cartão de curso das
                outras prateleiras — e uma medalha por curso quando você fecha.
              </span>
            </div>
          </section>
        );
      })()}

      {/* Training ≠ AMO regulatory training — aviso próprio da área */}
      <div className="callout-amber text-sm" role="note">
        {t('trNotCertFull')}
      </div>

      {/* Cursos de treinamento ao vivo. Enquadramento de POSSE
          (dono, 21/dez/2026): a grelha fala como cursos do aluno. */}
      <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0b1e3a]">{t('hsYourCourses')}</h2>
      <div className="space-y-4">
        {courses.map((course) => (
          <TrainingCourseCard
            key={course.slug}
            course={course}
            wings={!!wingsBySlug[course.slug]}
            owned={ownedBySlug === null ? null : !!ownedBySlug[course.slug]}
          />
        ))}
      </div>
    </div>
  );
}
