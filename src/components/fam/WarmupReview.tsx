'use client';

import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Flame, RotateCcw, XCircle } from 'lucide-react';

import { useLang } from '@/lib/i18n';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type WarmupQuestion = {
  id: string;
  stem: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
  explanation: {
    correct?: string;
    whyOthersAreWrong?: Record<string, string>;
  } | null;
};

/**
 * Quiz de aquecimento pré-Prova Final (camada de revisão, decisão do
 * proprietário 16/dez/2026): sorteio estratificado servido por
 * /api/fam/<slug>/review, uma pergunta de cada vez, feedback imediato
 * com a explicação do banco após cada resposta. É treino puro: o
 * componente não grava nada, não conhece nota de corte e o tela final
 * diz exactamente isso. Repetível à vontade — cada ronda é um sorteio
 * novo vindo do servidor.
 */
export default function WarmupReview({
  slug,
  onExit,
}: {
  slug: string;
  onExit: () => void;
}) {
  const { t } = useLang();
  const [phase, setPhase] = useState<'loading' | 'running' | 'done' | 'error'>('loading');
  const [questions, setQuestions] = useState<WarmupQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  /** Resposta escolhida na pergunta atual; null = ainda não respondeu. */
  const [picked, setPicked] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [round, setRound] = useState(0);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch(`/api/fam/${slug}/review`, { cache: 'no-store' });
        const j = await res.json().catch(() => null);
        if (!alive) return;
        if (!res.ok || !j?.ok || !Array.isArray(j.questions) || j.questions.length === 0) {
          setPhase('error');
          return;
        }
        setQuestions(j.questions as WarmupQuestion[]);
        setIdx(0);
        setPicked(null);
        setCorrectCount(0);
        setPhase('running');
      } catch {
        if (alive) setPhase('error');
      }
    })();
    return () => {
      alive = false;
    };
  }, [slug, round]);

  const q = questions[idx];
  const revealed = picked !== null;
  const wasCorrect = revealed && picked === q?.correctOptionId;

  function pick(optionId: string) {
    if (revealed || !q) return;
    setPicked(optionId);
    if (optionId === q.correctOptionId) setCorrectCount((c) => c + 1);
  }

  function next() {
    if (idx < questions.length - 1) {
      setIdx((i) => i + 1);
      setPicked(null);
    } else {
      setPhase('done');
    }
  }

  return (
    <div className="space-y-4">
      <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-[#0b1e3a]">
            <Flame className="h-5 w-5 text-[#b45309]" /> {t('cmWarmupTitle')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-[#334155]">
          {phase === 'loading' && <p>…</p>}

          {phase === 'error' && (
            <>
              <p>{t('cmLoadError')}</p>
              <Button
                onClick={onExit}
                className="rounded-full bg-[#0b1e3a] font-semibold text-white hover:bg-[#122e56]"
              >
                <ArrowLeft className="mr-1 h-4 w-4" /> {t('cmWarmupBack')}
              </Button>
            </>
          )}

          {phase === 'running' && q && (
            <>
              <div className="flex items-center justify-between text-sm text-[#334155]">
                <span className="rounded-full bg-[#0b1e3a] px-3 py-1 font-mono text-xs font-bold text-white">
                  {t('cmQuestionOf')
                    .replace('{n}', String(idx + 1))
                    .replace('{total}', String(questions.length))}
                </span>
                <span className="font-mono text-sm font-bold text-[#0b1e3a]">
                  {correctCount}/{questions.length}
                </span>
              </div>

              <p className="font-display text-base font-bold leading-snug text-[#0b1e3a]">{q.stem}</p>

              <div className="space-y-2">
                {q.options.map((o) => {
                  const isKey = o.id === q.correctOptionId;
                  const isPicked = picked === o.id;
                  const cls = !revealed
                    ? 'border-[#d7dee8] bg-white text-[#334155] hover:border-amber-400'
                    : isKey
                      ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-900'
                      : isPicked
                        ? 'border-red-400 bg-red-50 text-red-900'
                        : 'border-[#d7dee8] bg-white text-[#64748b]';
                  return (
                    <button
                      key={o.id}
                      type="button"
                      disabled={revealed}
                      onClick={() => pick(o.id)}
                      className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition-colors ${cls}`}
                    >
                      <span className="font-bold">{o.id}</span>
                      <span>{o.text}</span>
                    </button>
                  );
                })}
              </div>

              {revealed && (
                <div className="space-y-2">
                  {wasCorrect ? (
                    <p className="flex items-center gap-1.5 font-medium text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" /> {t('ltCorrect')}
                    </p>
                  ) : (
                    <p className="flex items-center gap-1.5 font-medium text-red-600">
                      <XCircle className="h-4 w-4" /> {t('ltWrong')} —{' '}
                      {q.options.find((o) => o.id === q.correctOptionId)?.text}
                    </p>
                  )}
                  {q.explanation?.correct && (
                    <div className="rounded-[12px] border border-emerald-200 bg-emerald-50 px-4 py-3">
                      <p className="text-emerald-900">{q.explanation.correct}</p>
                    </div>
                  )}
                  {!wasCorrect &&
                    picked &&
                    q.explanation?.whyOthersAreWrong?.[picked] && (
                      <div className="rounded-[12px] border-2 border-[#f59e0b] bg-[#fef3c7] px-4 py-3">
                        <p className="text-[#92400e]">
                          {q.explanation.whyOthersAreWrong[picked]}
                        </p>
                      </div>
                    )}
                </div>
              )}

              <div className="flex items-center justify-between gap-3">
                <Button
                  variant="outline"
                  onClick={onExit}
                  className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a]"
                >
                  <ArrowLeft className="mr-1 h-4 w-4" /> {t('cmWarmupBack')}
                </Button>
                <Button
                  onClick={next}
                  disabled={!revealed}
                  className="rounded-full bg-[#0b1e3a] font-semibold text-white hover:bg-[#122e56] disabled:opacity-40"
                >
                  {t('cmNext')} <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </>
          )}

          {phase === 'done' && (
            <>
              <p className="flex items-center gap-1.5 font-display text-base font-extrabold text-[#0b1e3a]">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" /> {t('cmWarmupDone')}
              </p>
              <p className="font-display text-2xl font-black text-[#0b1e3a]">
                {t('cmWarmupScore')
                  .replace('{correct}', String(correctCount))
                  .replace('{total}', String(questions.length))}
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={() => {
                    setPhase('loading');
                    setRound((r) => r + 1);
                  }}
                  className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400"
                >
                  <RotateCcw className="mr-2 h-4 w-4" /> {t('cmWarmupAgain')}
                </Button>
                <Button
                  variant="outline"
                  onClick={onExit}
                  className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]"
                >
                  <ArrowLeft className="mr-1 h-4 w-4" /> {t('cmWarmupBack')}
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
