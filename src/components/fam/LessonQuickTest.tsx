'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, ClipboardCheck, RotateCcw, X } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import type { RawQuestion } from '@/components/study/AdvancedEngine';
import {
  isQuickTestPassed,
  quickTestPassed,
  recordQuickTestResult,
} from '@/lib/fam/progression';

/**
 * Teste rápido de fim de lição (regra de progressão da tríade
 * Training, 6/dez/2026 — ver src/lib/fam/progression.ts). Vive no fim
 * de cada seção de lição da página de aulas: busca as questões do
 * módulo à MESMA API da prova de módulo, filtra as da lição
 * (tcTopicCode), corrige no cliente como o AdvancedEngine faz nas
 * provas de módulo, e ao aprovar grava o destrave da lição seguinte.
 */
export default function LessonQuickTest({
  courseSlug,
  moduleId,
  topicCode,
  sectionId,
  glossarySectionId,
  isLastLessonOfModule,
  nextAnchorId,
  nextHref,
  onPassed,
}: {
  courseSlug: string;
  moduleId: string;
  topicCode: string;
  sectionId: string;
  glossarySectionId?: string | null;
  isLastLessonOfModule: boolean;
  /** Próxima lição na mesma página (âncora)… */
  nextAnchorId?: string | null;
  /** …ou a página das lições do módulo seguinte. */
  nextHref?: string | null;
  onPassed?: () => void;
}) {
  const { t } = useLang();
  const [alreadyPassed, setAlreadyPassed] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'loading' | 'answering' | 'graded' | 'unavailable'>('idle');
  const [questions, setQuestions] = useState<RawQuestion[]>([]);
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [lastScore, setLastScore] = useState<{ correct: number; total: number } | null>(null);

  useEffect(() => {
    setAlreadyPassed(isQuickTestPassed(courseSlug, moduleId, topicCode));
  }, [courseSlug, moduleId, topicCode]);

  async function start() {
    setPhase('loading');
    try {
      const res = await fetch(`/api/fam/${courseSlug}/questions?module=${moduleId}`);
      const data = await res.json();
      const all = (data?.questions ?? []) as RawQuestion[];
      const mine = all.filter((q) => q.tcTopicCode === topicCode);
      if (!res.ok || mine.length === 0) {
        setPhase('unavailable');
        return;
      }
      setQuestions(mine);
      setPicks({});
      setLastScore(null);
      setPhase('answering');
    } catch {
      setPhase('unavailable');
    }
  }

  function grade() {
    let correct = 0;
    for (const q of questions) if (picks[q.id] === q.correctOptionId) correct++;
    const total = questions.length;
    setLastScore({ correct, total });
    recordQuickTestResult({
      courseSlug,
      moduleId,
      topic: topicCode,
      correct,
      total,
      sectionId,
      glossarySectionId,
      isLastLessonOfModule,
    });
    setPhase('graded');
    if (quickTestPassed(correct, total)) {
      setAlreadyPassed(true);
      onPassed?.();
    }
  }

  function markRead() {
    recordQuickTestResult({
      courseSlug,
      moduleId,
      topic: topicCode,
      correct: 0,
      total: 0,
      sectionId,
      glossarySectionId,
      isLastLessonOfModule,
    });
    setAlreadyPassed(true);
    setPhase('idle');
    onPassed?.();
  }

  const passedNow =
    phase === 'graded' && lastScore !== null && quickTestPassed(lastScore.correct, lastScore.total);

  return (
    <div className="mt-6 rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] p-4 md:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#0d213f]">
          <ClipboardCheck className="h-4 w-4" />
          {t('qtTitle')} · {topicCode}
        </p>
        {alreadyPassed && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
            <Check className="h-3 w-3" />
            {t('qtPassedBadge')}
          </span>
        )}
      </div>

      {phase === 'idle' && !alreadyPassed && (
        <>
          <p className="mt-2 text-[13px] leading-relaxed text-[#334155]">{t('qtIntro')}</p>
          <button
            type="button"
            onClick={start}
            className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#0b1e3a] bg-[#0b1e3a] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#122e56]"
          >
            <ClipboardCheck className="h-4 w-4" />
            {t('qtTake')}
          </button>
        </>
      )}

      {phase === 'idle' && alreadyPassed && (
        <div className="mt-3">
          <button
            type="button"
            onClick={start}
            className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#334155] hover:bg-[#f7f8fa]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t('qtRetry')}
          </button>
        </div>
      )}

      {phase === 'loading' && <p className="mt-3 text-[13px] text-[#64748b]">…</p>}

      {phase === 'unavailable' && (
        <>
          <p className="mt-2 text-[13px] text-[#334155]">{t('qtUnavailable')}</p>
          {!alreadyPassed && (
            <button
              type="button"
              onClick={markRead}
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#0b1e3a] bg-white px-4 py-2 text-[13px] font-semibold text-[#0b1e3a] hover:bg-[#eef2f7]"
            >
              {t('qtMarkRead')}
            </button>
          )}
        </>
      )}

      {(phase === 'answering' || phase === 'graded') && (
        <div className="mt-3 space-y-4">
          {questions.map((q, qi) => {
            const pick = picks[q.id];
            const graded = phase === 'graded';
            const isRight = pick === q.correctOptionId;
            return (
              <fieldset key={q.id} className="rounded-xl border border-[#e2e8f0] bg-white p-3.5">
                <legend className="px-1 text-[13px] font-medium text-[#0d213f]">
                  {qi + 1}. {q.stem}
                </legend>
                <div className="mt-1.5 space-y-1.5">
                  {q.options.map((o) => {
                    const chosen = pick === o.id;
                    const showRight = graded && o.id === q.correctOptionId;
                    const showWrong = graded && chosen && o.id !== q.correctOptionId;
                    return (
                      <label
                        key={o.id}
                        className={`flex cursor-pointer items-start gap-2 rounded-lg border px-3 py-2 text-[13px] ${
                          showRight
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                            : showWrong
                              ? 'border-red-300 bg-red-50 text-red-900'
                              : chosen
                                ? 'border-[#0b1e3a] bg-[#eef2f7] text-[#0d213f]'
                                : 'border-[#e2e8f0] bg-white text-[#334155] hover:bg-[#f7f8fa]'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`qt-${q.id}`}
                          className="mt-0.5"
                          checked={chosen}
                          disabled={graded}
                          onChange={() => setPicks((p) => ({ ...p, [q.id]: o.id }))}
                        />
                        <span>
                          <strong>{o.id}.</strong> {o.text}
                        </span>
                        {showRight && <Check className="ml-auto h-4 w-4 shrink-0 text-emerald-600" />}
                        {showWrong && <X className="ml-auto h-4 w-4 shrink-0 text-red-500" />}
                      </label>
                    );
                  })}
                </div>
                {graded && (
                  <div className="mt-2.5 rounded-lg bg-[#f7f8fa] px-3 py-2 text-[12.5px] leading-relaxed text-[#334155]">
                    <p>{q.explanation?.correct}</p>
                    {!isRight && pick && q.explanation?.whyOthersAreWrong?.[pick as 'A' | 'B' | 'C' | 'D'] && (
                      <p className="mt-1">
                        <strong>{pick}:</strong> {q.explanation.whyOthersAreWrong[pick as 'A' | 'B' | 'C' | 'D']}
                      </p>
                    )}
                  </div>
                )}
              </fieldset>
            );
          })}

          {phase === 'answering' && (
            <button
              type="button"
              onClick={grade}
              disabled={questions.some((q) => !picks[q.id])}
              className="inline-flex items-center gap-2 rounded-full border border-[#0b1e3a] bg-[#0b1e3a] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#122e56] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {t('qtSubmit')}
            </button>
          )}

          {phase === 'graded' && lastScore && (
            <div
              className={`rounded-xl border px-4 py-3 ${
                passedNow ? 'border-emerald-200 bg-emerald-50' : 'border-amber-200 bg-amber-50'
              }`}
            >
              <p className={`text-sm font-semibold ${passedNow ? 'text-emerald-800' : 'text-amber-800'}`}>
                {lastScore.correct}/{lastScore.total} {t('qtCorrect')} —{' '}
                {passedNow ? t('qtPassedTitle') : t('qtFailedTitle')}
              </p>
              {!passedNow && (
                <>
                  <p className="mt-1 text-[13px] text-amber-800">{t('qtFailedBody')}</p>
                  <button
                    type="button"
                    onClick={start}
                    className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-[#0b1e3a] bg-[#0b1e3a] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#122e56]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    {t('qtRetry')}
                  </button>
                </>
              )}
              {passedNow && nextAnchorId && (
                <a
                  href={`#${nextAnchorId}`}
                  className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-[#0b1e3a] bg-[#0b1e3a] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#122e56]"
                >
                  {t('qtNextTopic')}
                  <ArrowRight className="h-4 w-4" />
                </a>
              )}
              {passedNow && !nextAnchorId && nextHref && (
                <Link
                  href={nextHref}
                  className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-[#0b1e3a] bg-[#0b1e3a] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#122e56]"
                >
                  {t('qtNextTopic')}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          )}
        </div>
      )}

      {phase !== 'answering' && phase !== 'graded' && alreadyPassed && nextAnchorId && (
        <a
          href={`#${nextAnchorId}`}
          className="mt-3 inline-flex items-center gap-2 text-[13px] font-semibold text-[#0b1e3a] hover:underline"
        >
          {t('qtNextTopic')}
          <ArrowRight className="h-4 w-4" />
        </a>
      )}
      {phase !== 'answering' && phase !== 'graded' && alreadyPassed && !nextAnchorId && nextHref && (
        <Link
          href={nextHref}
          className="mt-3 inline-flex items-center gap-2 text-[13px] font-semibold text-[#0b1e3a] hover:underline"
        >
          {t('qtNextTopic')}
          <ArrowRight className="h-4 w-4" />
        </Link>
      )}

    </div>
  );
}
