'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { Lock } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import { getFamCourse } from '@/lib/fam/courses';
import { ROUTES } from '@/lib/routes';
import {
  isLessonUnlocked,
  isQuickTestPassed,
  lessonTopicsOf,
  lockingTopic,
  topicFromSectionTitle,
} from '@/lib/fam/progression';
import LessonQuickTest from './LessonQuickTest';

export type GatedSection = { id: string; title: string | null; html: string };

/**
 * Renderização das lições com a regra de progressão da tríade
 * Training (6/dez/2026 — src/lib/fam/progression.ts): a lição seguinte
 * só abre quando o teste rápido da anterior é aprovado. Seções
 * bloqueadas mostram o título e o cartão de bloqueio — o corpo não é
 * renderizado. O estado vive neste aparelho (localStorage), como todo
 * o progresso FAM: até à leitura do estado, mostra-se um esqueleto
 * neutro em vez de conteúdo que talvez esteja bloqueado.
 */
export default function GatedLessonSections({
  courseSlug,
  moduleNum,
  sections,
}: {
  courseSlug: string;
  moduleNum: number;
  sections: GatedSection[];
}) {
  const { t } = useLang();
  const [ready, setReady] = useState(false);
  const [, setVersion] = useState(0);

  useEffect(() => {
    setReady(true);
  }, []);

  const refresh = useCallback(() => setVersion((v) => v + 1), []);

  const course = getFamCourse(courseSlug);
  const mod = course?.modules.find((m) => m.num === moduleNum);
  if (!course || !mod) return null;

  const lessonSections = sections.filter(
    (s) => s.title && topicFromSectionTitle(s.title) !== null,
  );
  const glossarySection = sections.find(
    (s) => s.title && /glossary/i.test(s.title),
  );
  const topics = lessonTopicsOf(mod);
  const lastTopic = topics[topics.length - 1];

  const nextModule =
    moduleNum < course.modules.length - 1
      ? course.modules.find((m) => m.num === moduleNum + 1)
      : undefined;
  const nextModuleHref = nextModule
    ? ROUTES.famCourseSub(courseSlug, `${nextModule.id}/lessons`)
    : ROUTES.famCourse(courseSlug);

  if (!ready) {
    return (
      <div className="space-y-6">
        {sections.map((s) => (
          <section
            key={s.id}
            className="scroll-mt-24 rounded-[30px] border border-[#d7dee8] bg-white p-5 md:p-7 shadow-sm"
          >
            {s.title ? (
              <h2 className="text-lg font-semibold text-[#0d213f]">{s.title}</h2>
            ) : (
              <div
                className="lesson-prose"
                dangerouslySetInnerHTML={{ __html: s.html }}
              />
            )}
          </section>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {sections.map((s) => {
        // Introdução do módulo: sempre aberta.
        if (!s.title) {
          return (
            <section
              key={s.id}
              id={s.id}
              className="scroll-mt-24 rounded-[30px] border border-[#d7dee8] bg-white p-5 md:p-7 shadow-sm"
            >
              <div
                className="lesson-prose"
                dangerouslySetInnerHTML={{ __html: s.html }}
              />
            </section>
          );
        }

        const topic = topicFromSectionTitle(s.title);
        const isGlossary = /glossary/i.test(s.title);

        // Glossário: a cauda de referência do módulo — abre com a
        // aprovação da última lição.
        if (isGlossary || topic === null) {
          const open = lastTopic
            ? isQuickTestPassed(courseSlug, mod.id, lastTopic)
            : true;
          if (!open) {
            return (
              <section
                key={s.id}
                id={s.id}
                className="scroll-mt-24 rounded-[30px] border border-dashed border-[#d7dee8] bg-[#f7f8fa] p-5 md:p-7"
              >
                <h2 className="inline-flex items-center gap-2 text-lg font-semibold text-[#64748b]">
                  <Lock className="h-4 w-4" />
                  {s.title}
                </h2>
                <p className="mt-2 text-sm text-[#64748b]">{t('qtLockedBody')}</p>
              </section>
            );
          }
          return (
            <section
              key={s.id}
              id={s.id}
              className="scroll-mt-24 rounded-[30px] border border-[#d7dee8] bg-white p-5 md:p-7 shadow-sm"
            >
              <div
                className="lesson-prose"
                dangerouslySetInnerHTML={{ __html: s.html }}
              />
            </section>
          );
        }

        const unlocked = isLessonUnlocked(course, mod, topic);
        if (!unlocked) {
          const lock = lockingTopic(course, mod, topic);
          return (
            <section
              key={s.id}
              id={s.id}
              className="scroll-mt-24 rounded-[30px] border border-dashed border-[#d7dee8] bg-[#f7f8fa] p-5 md:p-7"
            >
              <h2 className="inline-flex items-center gap-2 text-lg font-semibold text-[#64748b]">
                <Lock className="h-4 w-4" />
                {s.title}
              </h2>
              <p className="mt-2 text-sm text-[#64748b]">
                {t('qtLockedTitle')} — {t('qtLockedBody')}
                {lock ? ` (${lock})` : ''}
              </p>
            </section>
          );
        }

        const myIdx = lessonSections.findIndex((x) => x.id === s.id);
        const nextSection = lessonSections[myIdx + 1];
        const isLast = topic === lastTopic;
        return (
          <section
            key={s.id}
            id={s.id}
            className="scroll-mt-24 rounded-[30px] border border-[#d7dee8] bg-white p-5 md:p-7 shadow-sm"
          >
            <div
              className="lesson-prose"
              dangerouslySetInnerHTML={{ __html: s.html }}
            />
            <LessonQuickTest
              courseSlug={courseSlug}
              moduleId={mod.id}
              topicCode={topic}
              sectionId={s.id}
              glossarySectionId={glossarySection?.id ?? null}
              isLastLessonOfModule={isLast}
              nextAnchorId={nextSection?.id ?? null}
              nextHref={isLast ? nextModuleHref : null}
              onPassed={refresh}
            />
          </section>
        );
      })}
    </div>
  );
}
