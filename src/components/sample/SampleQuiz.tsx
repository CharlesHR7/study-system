'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang, type DictKey } from '@/lib/i18n';
import { trackFunnelEvent } from '@/lib/funnelClient';
import { Button } from '@/components/ui/button';

// Quiz público de amostra AME (sem registo) — cliente.
// As respostas vivem no servidor: cada clique é verificado por
// POST /api/sample-quiz e o feedback (certo/errado + explicação)
// volta pronto. O contador de certas/erradas actualiza NO MOMENTO
// da resposta (a falha observada no demo do concorrente — contador
// parado depois de um acerto — não se repete aqui).

type SampleQuestion = {
  id: string;
  stem: string;
  options: { id: string; text: string }[];
  sectionTitle: string;
  topicTitle: string;
};

type CheckResult = {
  correct: boolean;
  correctOptionId: string;
  correctText: string;
  explanation: string;
  chosenWhyWrong: string | null;
  reference: string | null;
};

type Phase = 'loading' | 'error' | 'intro' | 'playing' | 'done';

function fillVars(s: string, vars: Record<string, string | number>): string {
  let out = s;
  for (const [k, v] of Object.entries(vars)) out = out.split(`{${k}}`).join(String(v));
  return out;
}

export default function SampleQuiz() {
  const { t } = useLang();
  const tt = useCallback(
    (k: DictKey, vars?: Record<string, string | number>) =>
      vars ? fillVars(t(k), vars) : t(k),
    [t],
  );

  const [phase, setPhase] = useState<Phase>('loading');
  const [questions, setQuestions] = useState<SampleQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<CheckResult | null>(null);
  const [checking, setChecking] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [incorrectCount, setIncorrectCount] = useState(0);

  const load = useCallback(async () => {
    setPhase('loading');
    try {
      const res = await fetch('/api/sample-quiz');
      const data = await res.json();
      if (!data?.ok || !Array.isArray(data.questions) || data.questions.length === 0) {
        throw new Error('bad payload');
      }
      setQuestions(data.questions as SampleQuestion[]);
      setPhase('intro');
    } catch {
      setPhase('error');
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  // D6: início/conclusão do quiz no funil (beacon anónimo, uma vez
  // por entrada em cada fase — recomeçar volta a contar como início,
  // que é o comportamento honesto). O GET da API é cacheável por
  // desenho, por isso o evento nasce aqui, onde a pessoa está.
  const funnelPhaseRef = React.useRef<Phase>('loading');
  useEffect(() => {
    if (funnelPhaseRef.current === phase) return;
    funnelPhaseRef.current = phase;
    if (phase === 'playing') {
      trackFunnelEvent('sample_quiz_start');
    } else if (phase === 'done') {
      trackFunnelEvent('sample_quiz_complete', {
        meta: { correct: correctCount, total: questions.length },
      });
    }
    // correctCount/questions são lidos no momento da conclusão.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const current = questions[index];

  async function answer(optionId: string) {
    if (!current || feedback || checking) return;
    setSelected(optionId);
    setChecking(true);
    try {
      const res = await fetch('/api/sample-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questionId: current.id, optionId }),
      });
      const data = await res.json();
      if (!data?.ok) throw new Error('check failed');
      const result = data as CheckResult;
      setFeedback(result);
      // O contador move-se com a resposta, antes de qualquer "Next".
      if (result.correct) setCorrectCount((n) => n + 1);
      else setIncorrectCount((n) => n + 1);
    } catch {
      setSelected(null);
    } finally {
      setChecking(false);
    }
  }

  function next() {
    if (index + 1 >= questions.length) {
      setPhase('done');
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setFeedback(null);
  }

  function restart() {
    // Recomeçar = tentativa nova: volta a buscar (o servidor sorteia
    // outras 10 das 30 do banco da amostra, com ordem nova).
    setIndex(0);
    setSelected(null);
    setFeedback(null);
    setCorrectCount(0);
    setIncorrectCount(0);
    void load();
  }

  if (phase === 'loading') {
    return <p className="py-10 text-center text-sm text-[#334155]">{t('sqLoading')}</p>;
  }

  if (phase === 'error') {
    return (
      <div className="space-y-4 py-6 text-center">
        <p className="text-sm text-[#334155]">{t('sqError')}</p>
        <Button onClick={() => void load()} className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
          {t('sqRestart')}
        </Button>
      </div>
    );
  }

  if (phase === 'intro') {
    return (
      <div className="space-y-5">
        <span className="inline-flex items-center rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#b45309]">{t('sqBadge')}</span>
        <h1 className="font-display text-2xl font-black tracking-tight text-[#0b1e3a] md:text-3xl">{t('sqTitle')}</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[#334155] md:text-base">{t('sqIntro')}</p>
        <Button
          size="lg"
          onClick={() => setPhase('playing')}
          className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400"
        >
          <span className="flex items-center gap-2">
            {t('sqStart')} <ArrowRight className="h-4 w-4" />
          </span>
        </Button>
      </div>
    );
  }

  if (phase === 'done') {
    const total = questions.length;
    return (
      <div className="space-y-5">
        <span className="inline-flex items-center rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#b45309]">{t('sqBadge')}</span>
        <h2 className="font-display text-2xl font-black tracking-tight text-[#0b1e3a] md:text-3xl">
          {tt('sqScoreTitle', { n: correctCount, total })}
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-[#334155] md:text-base">{t('sqScoreBody')}</p>
        <div className="flex flex-wrap items-center gap-3">
          <Button asChild size="lg" className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
            <Link href={ROUTES.register} className="flex items-center gap-2">
              {t('sqCtaRegister')} <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
            <Link href={ROUTES.pricing}>{t('sqCtaPricing')}</Link>
          </Button>
          <Button variant="ghost" onClick={restart} className="rounded-full text-[#0b1e3a]">
            <span className="flex items-center gap-2">
              <RotateCcw className="h-4 w-4" /> {t('sqRestart')}
            </span>
          </Button>
        </div>
      </div>
    );
  }

  // playing
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#334155]">
        <span>{tt('sqQuestionOf', { n: index + 1, total: questions.length })}</span>
        <span className="flex items-center gap-3">
          <span className="text-emerald-700">{tt('sqCorrectCount', { n: correctCount })}</span>
          <span className="text-red-700">{tt('sqIncorrectCount', { n: incorrectCount })}</span>
        </span>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e7e2d4]">
        <div
          className="h-full bg-amber-500 transition-all"
          style={{ width: `${((index + (feedback ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>

      {current && (
        <>
          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#64748b]">
              {current.sectionTitle} · {current.topicTitle}
            </p>
            <h2 className="text-lg font-semibold leading-snug text-[#0b1e3a] md:text-xl">{current.stem}</h2>
          </div>

          <div className="space-y-2">
            {current.options.map((o, oi) => {
              const isChosen = selected === o.id;
              const isKey = feedback?.correctOptionId === o.id;
              let cls = 'border-[#d7dee8] bg-white hover:bg-[#f7f8fa]';
              if (feedback) {
                if (isKey) cls = 'border-emerald-500 bg-emerald-50';
                else if (isChosen) cls = 'border-red-400 bg-red-50';
                else cls = 'border-[#d7dee8] bg-white opacity-60';
              } else if (isChosen) {
                cls = 'border-amber-500 bg-amber-50';
              }
              return (
                <button
                  key={o.id}
                  type="button"
                  disabled={!!feedback || checking}
                  onClick={() => void answer(o.id)}
                  className={`flex w-full items-start gap-3 rounded-[20px] border px-4 py-3 text-left text-sm text-[#0b1e3a] transition ${cls}`}
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold">
                    {String.fromCharCode(65 + oi)}
                  </span>
                  <span className="leading-relaxed">{o.text}</span>
                </button>
              );
            })}
          </div>

          {feedback && (
            <div
              className={`space-y-3 rounded-[20px] border px-4 py-4 text-sm leading-relaxed ${
                feedback.correct ? 'border-emerald-200 bg-emerald-50' : 'border-red-200 bg-red-50'
              }`}
              role="status"
            >
              <p className="flex items-center gap-2 font-semibold text-[#0b1e3a]">
                {feedback.correct ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-600" />
                )}
                {feedback.correct ? t('sqCorrect') : t('sqIncorrect')}
              </p>
              {!feedback.correct && (
                <p className="text-[#334155]">
                  <span className="font-semibold">{t('sqCorrectAnswerWas')}</span>{' '}
                  {String.fromCharCode(
                    65 + Math.max(0, current.options.findIndex((o) => o.id === feedback.correctOptionId)),
                  )}
                  : {feedback.correctText}
                </p>
              )}
              {feedback.chosenWhyWrong && (
                <p className="text-[#334155]">
                  <span className="font-semibold">{t('sqWhyYoursWrong')}: </span>
                  {feedback.chosenWhyWrong}
                </p>
              )}
              <p className="text-[#334155]">
                <span className="font-semibold">{t('sqExplanation')}: </span>
                {feedback.explanation}
              </p>
              {feedback.reference && (
                <p className="text-xs text-[#64748b]">
                  {t('sqReference')}: {feedback.reference}
                </p>
              )}
              <Button onClick={next} className="rounded-full bg-[#0b1e3a] font-bold text-white hover:bg-[#0b1e3a]/85">
                <span className="flex items-center gap-2">
                  {index + 1 >= questions.length ? t('sqSeeResult') : t('sqNext')}{' '}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
