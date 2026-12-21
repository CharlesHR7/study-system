'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, RotateCcw, XCircle } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang, type DictKey } from '@/lib/i18n';
import { EASA_TRACKS, trackAvailability, type EasaLicenceId } from '@/lib/easa';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

// Exam Readiness Check — cliente. Diagnóstico cronometrado de
// 20 questões / 20 minutos sobre os módulos abertos da trilha.
// O sorteio vem de GET /api/study/readiness (sem respostas) e a
// pontuação é recomputada no servidor (POST) — o cliente nunca vê
// a chave; o resultado é um resumo por módulo.

type RQuestion = {
  id: string;
  stem: string;
  options: { id: string; text: string }[];
  moduleNumber: number;
  moduleTitle: string;
};

type ModuleScore = { moduleNumber: number; moduleTitle: string; correct: number; total: number; pct: number };

type ScoreResult = {
  correct: number;
  total: number;
  pct: number;
  passMark: number;
  passed: boolean;
  perModule: ModuleScore[];
  weakModules: ModuleScore[];
  elapsedSeconds: number | null;
};

type Phase = 'select' | 'loading' | 'error' | 'running' | 'result';

function fillVars(s: string, vars: Record<string, string | number>): string {
  let out = s;
  for (const [k, v] of Object.entries(vars)) out = out.split(`{${k}}`).join(String(v));
  return out;
}

function mmss(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export default function ReadinessCheck() {
  const { t } = useLang();
  const tt = useCallback(
    (k: DictKey, vars?: Record<string, string | number>) => (vars ? fillVars(t(k), vars) : t(k)),
    [t],
  );

  const [phase, setPhase] = useState<Phase>('select');
  const [track, setTrack] = useState<EasaLicenceId | null>(null);
  const [questions, setQuestions] = useState<RQuestion[]>([]);
  const [totalSeconds, setTotalSeconds] = useState(1200);
  const [secondsLeft, setSecondsLeft] = useState(1200);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<ScoreResult | null>(null);
  const [submitError, setSubmitError] = useState(false);
  const startedAt = useRef<number>(0);

  const start = useCallback(async (licenceId: EasaLicenceId) => {
    setTrack(licenceId);
    setPhase('loading');
    setSubmitError(false);
    try {
      const res = await fetch(`/api/study/readiness?track=${licenceId}`);
      const data = await res.json();
      if (!data?.ok || !Array.isArray(data.questions) || data.questions.length === 0) {
        throw new Error('bad payload');
      }
      setQuestions(data.questions as RQuestion[]);
      setTotalSeconds(Number(data.seconds) || 1200);
      setSecondsLeft(Number(data.seconds) || 1200);
      setAnswers({});
      setIndex(0);
      startedAt.current = Date.now();
      setPhase('running');
    } catch {
      setPhase('error');
    }
  }, []);

  const submit = useCallback(async () => {
    if (!track) return;
    const elapsed = Math.min(totalSeconds, Math.round((Date.now() - startedAt.current) / 1000));
    try {
      const res = await fetch('/api/study/readiness', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          track,
          elapsedSeconds: elapsed,
          answers: questions.map((q) => ({ questionId: q.id, optionId: answers[q.id] ?? null })),
        }),
      });
      const data = await res.json();
      if (!data?.ok) throw new Error('score failed');
      setResult(data as ScoreResult);
      setPhase('result');
    } catch {
      setSubmitError(true);
    }
  }, [track, questions, answers, totalSeconds]);

  // Relógio da prova: ao zerar, submete sozinho (condição de exame).
  useEffect(() => {
    if (phase !== 'running') return;
    const iv = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(iv);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(iv);
  }, [phase]);

  useEffect(() => {
    if (phase === 'running' && secondsLeft === 0) void submit();
  }, [phase, secondsLeft, submit]);

  if (phase === 'select' || phase === 'error') {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <span className="chip-std">{t('rcFreeNote')}</span>
          <h1 className="font-display text-2xl font-black tracking-tight text-[#0b1e3a] md:text-3xl">{t('rcTitle')}</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[#334155]">{t('rcIntro')}</p>
        </div>

        {phase === 'error' && (
          <div className="callout-amber text-sm" role="alert">
            {t('rcErrorLoad')}
          </div>
        )}

        <div className="space-y-3">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">{t('rcChooseTrack')}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {EASA_TRACKS.map((tr) => {
              const avail = trackAvailability(tr.licenceId);
              return (
                <Card key={tr.licenceId} className="rounded-[24px] border-[#d7dee8] bg-white shadow-sm">
                  <CardContent className="space-y-3 px-5 py-5">
                    <div className="space-y-1">
                      <p className="font-display text-base font-extrabold text-[#0b1e3a]">{tr.name}</p>
                      <p className="text-xs text-[#64748b]">{tr.subcategories}</p>
                      <p className="text-xs font-medium text-[#334155]">
                        {tt('rcOpenModules', { n: avail.available.length, total: avail.total })}
                      </p>
                    </div>
                    <Button
                      onClick={() => void start(tr.licenceId)}
                      disabled={avail.available.length === 0}
                      className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-[#fbbf24]"
                    >
                      <span className="flex items-center gap-2">
                        {t('rcStart')} <ArrowRight className="h-4 w-4" />
                      </span>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <Button asChild variant="ghost" className="rounded-full text-[#0d213f]">
          <Link href={ROUTES.easa} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" /> {t('rcBack')}
          </Link>
        </Button>
      </div>
    );
  }

  if (phase === 'loading') {
    return <p className="py-10 text-center text-sm text-[#334155]">{t('rcLoading')}</p>;
  }

  if (phase === 'result' && result) {
    const focus = result.weakModules
      .map((m) => tt('rcModuleLine', { n: m.moduleNumber, title: m.moduleTitle }))
      .join(' · ');
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-black tracking-tight text-[#0b1e3a] md:text-3xl">{t('rcResultTitle')}</h1>
          <p className="flex items-center gap-2 text-sm font-medium text-[#334155]">
            {result.passed ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            ) : (
              <XCircle className="h-5 w-5 text-red-600" />
            )}
            {result.passed ? t('rcPassed') : t('rcBelow')}
          </p>
        </div>

        <Card className="rounded-[24px] border-[#d7dee8] bg-white shadow-sm">
          <CardContent className="space-y-4 px-5 py-6">
            <div className="flex flex-wrap items-end gap-x-8 gap-y-2">
              <p className="font-display text-5xl font-black tracking-tight text-[#0b1e3a]">{result.pct}%</p>
              <div className="space-y-1 text-sm text-[#334155]">
                <p>{tt('rcCorrectOf', { c: result.correct, t: result.total })}</p>
                {result.elapsedSeconds != null && <p>{tt('rcTimeUsed', { time: mmss(result.elapsedSeconds) })}</p>}
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">{t('rcPerModule')}</h2>
              {result.perModule.map((m) => (
                <div key={m.moduleNumber} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-medium text-[#334155]">
                    <span>{tt('rcModuleLine', { n: m.moduleNumber, title: m.moduleTitle })}</span>
                    <span>
                      {m.correct}/{m.total} · {m.pct}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#e7e2d4]">
                    <div
                      className={`h-full ${m.pct >= result.passMark ? 'bg-emerald-500' : 'bg-[#f59e0b]'}`}
                      style={{ width: `${m.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="text-sm leading-relaxed text-[#334155]">
              {result.weakModules.length > 0 ? tt('rcFocusOn', { topics: focus }) : t('rcAllStrong')}
            </p>
          </CardContent>
        </Card>

        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={() => setPhase('select')} className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-[#fbbf24]">
            <span className="flex items-center gap-2">
              <RotateCcw className="h-4 w-4" /> {t('rcRetake')}
            </span>
          </Button>
          <Button asChild variant="outline" className="btn-outline-light rounded-full">
            <Link href={ROUTES.easa}>{t('rcBack')}</Link>
          </Button>
        </div>
      </div>
    );
  }

  // running
  const current = questions[index];
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="font-display text-lg font-extrabold tracking-tight text-[#0b1e3a] md:text-xl">{t('rcTitle')}</h1>
        <span
          className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-sm font-bold ${
            secondsLeft <= 60 ? 'border-red-300 bg-red-50 text-red-700' : 'border-transparent bg-[#0b1e3a] text-white'
          }`}
          aria-label={t('rcTitle')}
        >
          <Clock className="h-4 w-4" /> {mmss(secondsLeft)}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {questions.map((q, i) => (
          <button
            key={q.id}
            type="button"
            onClick={() => setIndex(i)}
            className={`h-8 w-8 rounded-full border text-xs font-semibold transition ${
              i === index
                ? 'border-[#0b1e3a] bg-[#0b1e3a] text-white'
                : answers[q.id]
                  ? 'border-amber-500 bg-[#fef3c7] text-[#92400e]'
                  : 'border-[#d7dee8] bg-white text-[#334155] hover:border-amber-500'
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {submitError && (
        <div className="callout-amber text-sm" role="alert">
          {t('rcErrorSubmit')}
        </div>
      )}

      {current && (
        <Card className="rounded-[24px] border-[#d7dee8] bg-white shadow-sm">
          <CardContent className="space-y-4 px-5 py-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b45309]">
              {tt('rcModuleLine', { n: current.moduleNumber, title: current.moduleTitle })} ·{' '}
              {tt('rcQuestionOf', { n: index + 1, total: questions.length })}
            </p>
            <h2 className="font-display text-lg font-bold leading-snug text-[#0b1e3a]">{current.stem}</h2>
            <div className="space-y-2">
              {current.options.map((o) => {
                const chosen = answers[current.id] === o.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => setAnswers((a) => ({ ...a, [current.id]: o.id }))}
                    className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3 text-left text-sm text-[#0d213f] transition ${
                      chosen ? 'border-[#f59e0b] bg-amber-50' : 'border-[#d7dee8] bg-white hover:bg-[#f7f8fa]'
                    }`}
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold">
                      {o.id}
                    </span>
                    <span className="leading-relaxed">{o.text}</span>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex items-center justify-between gap-3">
        <Button
          variant="outline"
          className="btn-outline-light rounded-full"
          disabled={index === 0}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
        >
          <span className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" /> {t('rcPrevious')}
          </span>
        </Button>
        {index + 1 < questions.length ? (
          <Button
            onClick={() => setIndex((i) => Math.min(questions.length - 1, i + 1))}
            className="rounded-full bg-[#0b1e3a] text-white hover:bg-[#122e56]"
          >
            <span className="flex items-center gap-2">
              {t('rcNext')} <ArrowRight className="h-4 w-4" />
            </span>
          </Button>
        ) : (
          <Button onClick={() => void submit()} className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-[#fbbf24]">
            {t('rcFinish')}
          </Button>
        )}
      </div>
      {index + 1 < questions.length && (
        <div className="text-right">
          <Button variant="ghost" onClick={() => void submit()} className="rounded-full text-[#0d213f]">
            {t('rcFinish')}
          </Button>
        </div>
      )}
    </div>
  );
}
