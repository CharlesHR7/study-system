'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Award, ClipboardCheck, Flame } from 'lucide-react';

import { getFamCourse, type FamCourse } from '@/lib/fam/courses';
import { useFamCourseComplete } from '@/lib/fam/completion';
import {
  COURSE_TIER_NAME_KEYS,
  courseMedalCourse,
  type CourseTier,
} from '@/lib/courseMedals';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';
import { useFamAccess } from '@/components/fam/FamGate';
import { CourseMedalPin } from '@/components/fam/CourseMedalPin';
import WarmupReview from '@/components/fam/WarmupReview';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type FinalQuestion = {
  id: string;
  stem: string;
  options: { id: string; text: string }[];
};

type Status = {
  tiersHeld: CourseTier[];
  standing: {
    bestPct: number;
    bestTier: CourseTier | null;
    totalAttempts: number;
  } | null;
  retryAt: string | null;
  hasOpenSession: boolean;
};

type Result = {
  pct: number;
  correct: number;
  total: number;
  tier: CourseTier | null;
  newTiers: CourseTier[];
  position: number | null;
  passMark: number;
};

function formatWhen(iso: string, lang: string): string {
  try {
    return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

/**
 * A Prova Final de curso (K-17): uma sessão contínua de 40 questões
 * sorteadas no servidor, sem feedback por questão. A folha chega SEM
 * respostas certas; a correção é recomputada no servidor a partir das
 * respostas submetidas — esta página nunca sabe a nota antes do
 * servidor a dizer.
 */
export default function FinalExamClient({ slug }: { slug: string }) {
  const { t, lang } = useLang();
  const course = getFamCourse(slug) as FamCourse;
  const reg = courseMedalCourse(slug)!;
  const { ready, premium } = useFamAccess(course);
  const courseComplete = useFamCourseComplete(course);

  const [phase, setPhase] = useState<
    | 'intro'
    | 'warmup'
    | 'starting'
    | 'running'
    | 'submitting'
    | 'result'
    | 'error'
    | 'gone'
  >('intro');
  const [status, setStatus] = useState<Status | null>(null);
  const [retryAt, setRetryAt] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState('');
  const [questions, setQuestions] = useState<FinalQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [idx, setIdx] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch(`/api/fam/${slug}/final/status`, { cache: 'no-store' });
        const j = await res.json().catch(() => null);
        if (alive && j?.ok) {
          setStatus(j.status as Status);
          setRetryAt((j.status as Status).retryAt);
        }
      } catch {
        /* fail-soft: a introdução mostra o estado vazio */
      }
    })();
    return () => {
      alive = false;
    };
  }, [slug]);

  useEffect(() => {
    if (phase !== 'running') return;
    const iv = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(iv);
  }, [phase]);

  const answeredCount = useMemo(
    () => questions.filter((q) => answers[q.id]).length,
    [questions, answers],
  );

  async function start() {
    setPhase('starting');
    try {
      const res = await fetch(`/api/fam/${slug}/final/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: courseComplete }),
      });
      const j = await res.json().catch(() => null);
      if (res.status === 429 && j?.retryAt) {
        setRetryAt(j.retryAt as string);
        setPhase('intro');
        return;
      }
      if (!res.ok || !j?.ok) {
        setPhase('error');
        return;
      }
      setSessionId(j.sessionId as string);
      setQuestions(j.questions as FinalQuestion[]);
      setAnswers({});
      setIdx(0);
      setElapsed(0);
      setPhase('running');
    } catch {
      setPhase('error');
    }
  }

  async function submit() {
    setPhase('submitting');
    try {
      const res = await fetch(`/api/fam/${slug}/final/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          answers: Object.entries(answers).map(([questionId, optionId]) => ({
            questionId,
            optionId,
          })),
        }),
      });
      const j = await res.json().catch(() => null);
      if (res.status === 409) {
        setPhase('gone');
        return;
      }
      if (!res.ok || !j?.ok) {
        setPhase('error');
        return;
      }
      setResult(j as Result);
      setPhase('result');
    } catch {
      setPhase('error');
    }
  }

  const courseName = t(reg.nameKey);
  const boundary = t(reg.boundaryKey);
  const cooldownActive = retryAt ? new Date(retryAt).getTime() > Date.now() : false;

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 md:p-8">
      <div>
        <Link
          href={ROUTES.famCourse(slug)}
          className="inline-flex items-center gap-1 text-sm font-medium text-[#1d4ed8] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> {t('cmBackToCourse')}
        </Link>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#0d213f] md:text-3xl">
          {t('cmExamTitle').replace('{course}', courseName)}
        </h1>
      </div>

      {phase === 'intro' && (
        <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#0d213f]">
              <ClipboardCheck className="h-5 w-5" /> {t('cmCardTitle')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-[#334155]">
            <p>{t('cmExamIntro')}</p>
            <p className="font-medium text-[#0d213f]">{t('cmTierLine')}</p>
            {status?.standing?.bestTier ? (
              <p>
                {t('cmYourBest').replace('{score}', String(status.standing.bestPct))} ·{' '}
                {status.standing.totalAttempts === 1
                  ? t('cmAttemptOneWord')
                  : t('cmAttemptsWord').replace('{count}', String(status.standing.totalAttempts))}
              </p>
            ) : null}

            {!ready ? (
              <p>…</p>
            ) : !premium ? (
              <p className="font-medium text-[#92400e]">{t('cmLockedAccess')}</p>
            ) : !courseComplete ? (
              <p className="font-medium text-[#92400e]">{t('cmLockedComplete')}</p>
            ) : cooldownActive ? (
              <p className="font-medium text-[#92400e]">
                {t('cmCooldown').replace('{when}', formatWhen(retryAt!, lang))}
              </p>
            ) : (
              <Button
                onClick={start}
                className="border border-[#0b1e3a] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
              >
                {status?.hasOpenSession ? t('cmResumeFinal') : t('cmExamStart')}
              </Button>
            )}

            <p className="border-t border-[#e6ebf1] pt-3 text-xs text-[#64748b]">{boundary}</p>
          </CardContent>
        </Card>
      )}

      {/* Aquecimento (camada de revisão, 16/dez/2026): oferecido a
          quem tem o acesso da Prova Final, quer o curso esteja
          completo ou não — é treino, não desbloqueia nada. */}
      {phase === 'intro' && ready && premium && (
        <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#0d213f]">
              <Flame className="h-5 w-5" /> {t('cmWarmupTitle')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-[#334155]">
            <p>{t('cmWarmupIntro')}</p>
            <Button
              onClick={() => setPhase('warmup')}
              className="border border-[#0b1e3a] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
            >
              {t('cmWarmupStart')}
            </Button>
          </CardContent>
        </Card>
      )}

      {phase === 'warmup' && (
        <WarmupReview slug={slug} onExit={() => setPhase('intro')} />
      )}

      {phase === 'starting' && <p className="text-sm text-[#334155]">…</p>}

      {(phase === 'running' || phase === 'submitting') && questions.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm text-[#334155]">
            <span className="font-medium">
              {t('cmQuestionOf')
                .replace('{n}', String(idx + 1))
                .replace('{total}', String(questions.length))}
            </span>
            <span className="tabular-nums">
              {String(Math.floor(elapsed / 60)).padStart(2, '0')}:
              {String(elapsed % 60).padStart(2, '0')}
            </span>
            <span>
              {answeredCount}/{questions.length}
            </span>
          </div>

          <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
            <CardContent className="space-y-4 px-5 py-5">
              <p className="text-base font-medium text-[#0d213f]">{questions[idx].stem}</p>
              <div className="space-y-2">
                {questions[idx].options.map((o) => {
                  const chosen = answers[questions[idx].id] === o.id;
                  return (
                    <button
                      key={o.id}
                      type="button"
                      disabled={phase === 'submitting'}
                      onClick={() =>
                        setAnswers((a) => ({ ...a, [questions[idx].id]: o.id }))
                      }
                      className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition-colors ${
                        chosen
                          ? 'border-[#0b1e3a] bg-[#0b1e3a] text-white'
                          : 'border-[#d7dee8] bg-white text-[#334155] hover:bg-[#f7f8fa]'
                      }`}
                    >
                      <span className="font-bold">{o.id}</span>
                      <span>{o.text}</span>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-wrap items-center gap-1.5">
            {questions.map((q, i) => (
              <button
                key={q.id}
                type="button"
                onClick={() => setIdx(i)}
                className={`h-8 w-8 rounded-full border text-xs font-semibold ${
                  i === idx
                    ? 'border-[#0b1e3a] bg-[#0b1e3a] text-white'
                    : answers[q.id]
                      ? 'border-[#15803d] bg-[#dcfce7] text-[#15803d]'
                      : 'border-[#d7dee8] bg-white text-[#64748b]'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3">
            <Button
              variant="outline"
              disabled={idx === 0 || phase === 'submitting'}
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
              className="border-[#d7dee8] bg-white text-[#0d213f]"
            >
              <ArrowLeft className="mr-1 h-4 w-4" /> {t('cmPrevious')}
            </Button>
            {idx < questions.length - 1 ? (
              <Button
                disabled={phase === 'submitting'}
                onClick={() => setIdx((i) => Math.min(questions.length - 1, i + 1))}
                className="border border-[#0b1e3a] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
              >
                {t('cmNext')} <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            ) : (
              <span />
            )}
          </div>

          <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
            <CardContent className="flex flex-col items-start gap-3 px-5 py-4">
              <p className="text-sm text-[#334155]">
                {answeredCount === questions.length
                  ? t('cmAnsweredAll')
                  : t('cmUnanswered').replace(
                      '{count}',
                      String(questions.length - answeredCount),
                    )}
              </p>
              <Button
                onClick={submit}
                disabled={phase === 'submitting'}
                className="border border-[#b8860b] bg-[#b8860b] text-white hover:bg-[#9a7209]"
              >
                <Award className="mr-2 h-4 w-4" />
                {phase === 'submitting' ? t('cmSubmitting') : t('cmSubmitTest')}
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {phase === 'result' && result && (
        <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-[#0d213f]">{t('cmResultTitle')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-[#334155]">
            <p className="text-lg font-semibold text-[#0d213f]">
              {t('cmResultScore')
                .replace('{score}', String(result.pct))
                .replace('{correct}', String(result.correct))
                .replace('{total}', String(result.total))}
            </p>
            {result.tier ? (
              <>
                <div className="flex items-center gap-3">
                  <CourseMedalPin tier={result.tier} label={reg.shortLabel} size="lg" />
                  <p className="font-medium text-[#0d213f]">
                    {t('cmResultPassed').replace('{tier}', t(COURSE_TIER_NAME_KEYS[result.tier]))}
                  </p>
                </div>
                {result.newTiers.filter((x) => x !== result.tier).length > 0 && (
                  <p>
                    {t('cmResultAlsoEarned').replace(
                      '{tiers}',
                      result.newTiers
                        .filter((x) => x !== result.tier)
                        .map((x) => t(COURSE_TIER_NAME_KEYS[x]))
                        .join(' · '),
                    )}
                  </p>
                )}
                {result.position ? (
                  <p>{t('cmResultPosition').replace('{position}', String(result.position))}</p>
                ) : null}
              </>
            ) : (
              <p className="font-medium text-[#92400e]">
                {t('cmResultFailed')
                  .replace('{score}', String(result.pct))
                  .replace('{pass}', String(result.passMark))}
              </p>
            )}
            <div className="flex flex-wrap gap-2 pt-1">
              <Button
                asChild
                className="border border-[#0b1e3a] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
              >
                <Link href={ROUTES.famCourse(slug)}>{t('cmBackToCourse')}</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-[#d7dee8] bg-white text-[#0d213f] hover:bg-[#f7f8fa]"
              >
                <Link href={ROUTES.famCourseSub(slug, 'mural')}>{t('cmSeeMural')}</Link>
              </Button>
            </div>
            <p className="border-t border-[#e6ebf1] pt-3 text-xs text-[#64748b]">{boundary}</p>
          </CardContent>
        </Card>
      )}

      {phase === 'error' && (
        <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
          <CardContent className="space-y-3 px-5 py-5 text-sm text-[#334155]">
            <p>{t('cmLoadError')}</p>
            <Button
              onClick={() => window.location.reload()}
              className="border border-[#0b1e3a] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
            >
              Reload
            </Button>
          </CardContent>
        </Card>
      )}

      {phase === 'gone' && (
        <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
          <CardContent className="space-y-3 px-5 py-5 text-sm text-[#334155]">
            <p>{t('cmSessionGone')}</p>
            <Button
              asChild
              className="border border-[#0b1e3a] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
            >
              <Link href={ROUTES.famCourse(slug)}>{t('cmBackToCourse')}</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
