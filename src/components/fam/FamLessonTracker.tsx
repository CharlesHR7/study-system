'use client';

import React, { useEffect, useState } from 'react';
import { Check, Circle, ClipboardCheck } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import {
  bestModuleTestPercentage,
  hasPassedModuleTest,
  loadLessonsDone,
  saveLessonsDone,
} from '@/lib/fam/completion';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export type FamTrackerSection = { id: string; title: string };

/**
 * Progresso do módulo FAM na página de aulas: o aluno marca cada aula
 * como concluída (registro local `..._lessonsDone_v1`, com o total =
 * seções com título DESTA página) e vê o estado da prova do módulo
 * (histórico real do AdvancedEngine). É a fonte dos dados de conclusão
 * que o pin de asas (FAM) lê — ver src/lib/fam/completion.ts.
 */
export default function FamLessonTracker({
  courseSlug,
  moduleId,
  sections,
  variant = 'full',
}: {
  courseSlug: string;
  moduleId: string;
  sections: FamTrackerSection[];
  /**
   * 'full' (default): contagem + barra + a lista de aulas com o botão
   * "Marcar como concluída" de cada uma. 'status': só contagem, barra
   * e estado da prova — para as páginas onde OUTRA lista já é a lista
   * única de aulas (cursos Training, com o FamLessonFlow): a página
   * mostrava a lista DUAS vezes, cada uma com o seu controlo
   * (QA logado, 21/dez/2026 — P1.9).
   */
  variant?: 'full' | 'status';
}) {
  const { t } = useLang();
  const [done, setDone] = useState<string[]>([]);
  const [best, setBest] = useState<number | null>(null);
  const [passed, setPassed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reload = () => {
      const ids = new Set(sections.map((s) => s.id));
      const rec = loadLessonsDone(courseSlug, moduleId);
      const kept = rec.done.filter((id) => ids.has(id));
      // A página é a fonte da verdade do total: regrava já saneado.
      saveLessonsDone(courseSlug, moduleId, { total: sections.length, done: kept });
      setDone(kept);
      setBest(bestModuleTestPercentage(courseSlug, moduleId));
      setPassed(hasPassedModuleTest(courseSlug, moduleId));
      setReady(true);
    };
    reload();
    // O teste rápido de lição (FamLessonFlow) marca lições como
    // concluídas ao aprovar — este cartão relê quando isso acontece.
    window.addEventListener('fam:lessonsDoneChanged', reload);
    return () => window.removeEventListener('fam:lessonsDoneChanged', reload);
    // sections é estável por página (server render)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseSlug, moduleId]);

  function toggle(id: string) {
    setDone((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      saveLessonsDone(courseSlug, moduleId, { total: sections.length, done: next });
      return next;
    });
  }

  const lessonsDone = ready && sections.length > 0 && done.length >= sections.length;
  const moduleComplete = lessonsDone && passed;

  return (
    <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
      <CardHeader className="px-5 pt-5 pb-2">
        <CardTitle className="flex flex-wrap items-center justify-between gap-2 font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">
          <span>{t('fmProgress')}</span>
          <span className="font-display text-sm font-extrabold text-[#0b1e3a]">
            {done.length}/{sections.length}{' '}
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#64748b]">
              {t('fmLessonsDone')}
            </span>
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 px-5 pb-5 pt-0">
        <div>
          <div className="h-2 overflow-hidden rounded-full bg-[#e7e2d4]">
            <div
              className="h-full rounded-full bg-amber-500"
              style={{
                width: `${sections.length ? Math.round((done.length / sections.length) * 100) : 0}%`,
              }}
            />
          </div>
          <div className="mt-1.5 text-[12px] font-bold text-[#0b1e3a]">
            {sections.length ? Math.round((done.length / sections.length) * 100) : 0}%
          </div>
        </div>
        {variant === 'full' ? (
        <ul className="divide-y divide-[#eef1f5]">
          {sections.map((s) => {
            const isDone = done.includes(s.id);
            return (
              <li key={s.id} className="flex items-center justify-between gap-3 py-2">
                <a
                  href={`#${s.id}`}
                  className="min-w-0 truncate text-[13px] text-[#334155] hover:text-[#0b1e3a] hover:underline"
                >
                  {s.title.replace(/^Lesson\s+/, '')}
                </a>
                <button
                  type="button"
                  onClick={() => toggle(s.id)}
                  aria-pressed={isDone}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                    isDone
                      ? 'border-[#0b1e3a] bg-[#0b1e3a] text-white'
                      : 'border-[#d7dee8] bg-white text-[#64748b] hover:bg-[#f7f8fa]'
                  }`}
                >
                  {isDone ? <Check className="h-3 w-3" /> : <Circle className="h-3 w-3" />}
                  {isDone ? t('fmCompletedWord') : t('fmMarkComplete')}
                </button>
              </li>
            );
          })}
        </ul>
        ) : null}

        <div className="flex flex-wrap items-center gap-2 border-t border-[#eef1f5] pt-3 text-xs">
          <ClipboardCheck className="h-3.5 w-3.5 text-[#64748b]" />
          {passed ? (
            <span className="font-medium text-emerald-700">
              {t('fmTestPassedLine')}
              {best !== null ? ` · ${Math.round(best)}%` : ''}
            </span>
          ) : (
            <span className="text-[#64748b]">
              {t('fmTestPendingLine')}
              {best !== null ? ` · ${Math.round(best)}%` : ''}
            </span>
          )}
        </div>

        {moduleComplete && (
          <p className="text-sm font-medium text-emerald-700">{t('fmModuleComplete')}</p>
        )}
      </CardContent>
    </Card>
  );
}
