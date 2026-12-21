'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Lock, RotateCcw, XCircle } from 'lucide-react';

import type { RawQuestion } from '@/components/study/AdvancedEngine';
import { useLang } from '@/lib/i18n';
import {
  FAM_PASS_MARK,
  loadLessonTests,
  recordLessonTest,
  type LessonTestRecord,
} from '@/lib/fam/completion';

import { Button } from '@/components/ui/button';

// Teste rápido de fim de lição (cursos Training — regra da tríade,
// proprietário 2026-12-06): as perguntas DA PRÓPRIA lição (o conjunto do
// pool com o tcTopicCode da lição), apresentadas no fim da lição;
// ≥70% (FAM_PASS_MARK) destrava o próximo tópico. Tentativas ilimitadas,
// ordem das perguntas baralhada a cada tentativa, revisão com as
// explicações do pool após cada tentativa — a repetição é um ciclo de
// estudo, não um muro. O resultado fica no registro local de progresso
// (completion.ts), como todo o progresso FAM neste aparelho.

const moduleQuestionsCache = new Map<string, Promise<RawQuestion[]>>();

function fetchModuleQuestions(courseSlug: string, moduleId: string): Promise<RawQuestion[]> {
  const key = `${courseSlug}:${moduleId}`;
  let p = moduleQuestionsCache.get(key);
  if (!p) {
    p = (async () => {
      const res = await fetch(`/api/fam/${courseSlug}/questions?module=${moduleId}`);
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error('questions unavailable');
      return data.questions as RawQuestion[];
    })();
    moduleQuestionsCache.set(key, p);
  }
  return p;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function FamLessonQuickTest({
  courseSlug,
  moduleId,
  topicCode,
  onPassed,
  onNext,
  onActiveChange,
  suppressEmptyAutoPass = false,
}: {
  courseSlug: string;
  moduleId: string;
  topicCode: string;
  /** Chamado quando a lição fica aprovada (inclui o caso sem perguntas). */
  onPassed?: () => void;
  /** Preview do dono (21/dez/2026): numa lição aberta SÓ pela leitura
   *  do dono (cadeia não cumprida), o caso "sem perguntas" NÃO dispara
   *  onPassed — abrir para rever nunca escreve progresso. Uma
   *  tentativa real continua a contar normalmente (submit → onPassed). */
  suppressEmptyAutoPass?: boolean;
  /** CTA pós-aprovação: avançar para o próximo tópico. */
  onNext?: () => void;
  /** Avisa o fluxo quando uma tentativa está a decorrer (fase 'active'),
   *  para o corpo da lição ficar desfocado durante a tentativa —
   *  "prova sem cola" (proprietário 2026-12-06 ~23:09). */
  onActiveChange?: (active: boolean) => void;
}) {
  const { t } = useLang();
  const [all, setAll] = useState<RawQuestion[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [record, setRecord] = useState<LessonTestRecord | null>(null);
  const [phase, setPhase] = useState<'idle' | 'active' | 'result'>('idle');
  const [round, setRound] = useState<RawQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [lastScore, setLastScore] = useState<number | null>(null);

  const set_ = useMemo(
    () => (all ?? []).filter((q) => q.tcTopicCode === topicCode),
    [all, topicCode],
  );

  useEffect(() => {
    setRecord(loadLessonTests(courseSlug, moduleId)[topicCode] ?? null);
    let alive = true;
    fetchModuleQuestions(courseSlug, moduleId)
      .then((qs) => {
        if (alive) setAll(qs);
      })
      .catch(() => {
        if (alive) setLoadError(true);
      });
    return () => {
      alive = false;
    };
  }, [courseSlug, moduleId, topicCode]);

  // Lição sem conjunto de perguntas: não há teste que possa trancar o
  // aluno — o fluxo trata a lição como atravessável (a marca manual de
  // concluída continua a contar para a conclusão do módulo).
  // EXCEPÇÃO (preview do dono, 21/dez/2026): se a lição só está aberta
  // pela leitura do dono (suppressEmptyAutoPass), montar o componente
  // não aprova nada — ler não escreve progresso.
  useEffect(() => {
    if (all !== null && set_.length === 0 && !suppressEmptyAutoPass) onPassed?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, set_.length]);

  // Durante a tentativa ('active'), o corpo da lição fica desfocado no
  // fluxo (anti-cola): o aluno responde de memória. Ao terminar a
  // tentativa (passar ou falhar) o aviso desfaz o desfoque — quem falhou
  // revê as explicações e pode reler a lição antes de tentar outra vez.
  useEffect(() => {
    onActiveChange?.(phase === 'active');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  useEffect(() => {
    return () => onActiveChange?.(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function start() {
    setRound(shuffle(set_));
    setAnswers({});
    setLastScore(null);
    setPhase('active');
  }

  function submit() {
    const correct = round.filter((q) => answers[q.id] === q.correctOptionId).length;
    const pct = round.length > 0 ? Math.round((100 * correct) / round.length) : 0;
    setLastScore(pct);
    const rec = recordLessonTest(courseSlug, moduleId, topicCode, pct);
    setRecord(rec);
    setPhase('result');
    if (rec.passed) onPassed?.();
  }

  if (loadError) return null; // sem API, sem teste — nunca trancar por falha técnica
  if (all === null) return null;
  if (set_.length === 0) {
    return <p className="mt-5 text-sm text-[#64748b]">{t('ltNoQuickTest')}</p>;
  }

  const passed = record?.passed === true;

  return (
    <div className="mt-6 overflow-hidden rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0b1e3a] px-4 py-3 md:px-5">
        <h3 className="flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-wide text-white">
          <Lock className="h-4 w-4 text-amber-400" /> {t('ltQuickTest')}{' '}
          <span className="font-mono font-semibold normal-case tracking-[0.08em] text-amber-400">
            {topicCode}
          </span>
        </h3>
        {record && record.attempts > 0 && (
          <span className="font-mono text-xs font-semibold text-slate-300">
            {t('ltYourBest')}: {record.best}% · {record.attempts}×
          </span>
        )}
      </div>
      <div className="p-4 md:p-5">

      {phase === 'idle' && (
        <>
          <p className="mt-2 text-sm text-[#334155]">{t('ltQuickTestIntro')}</p>
          {passed && (
            <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-emerald-700">
              <CheckCircle2 className="h-4 w-4" /> {t('ltPassed')} — {record?.best}%
            </p>
          )}
          <Button
            size="sm"
            onClick={start}
            className="mt-3 rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400"
          >
            {t('ltTakeQuickTest')} ({set_.length})
          </Button>
        </>
      )}

      {phase === 'active' && (
        <div className="mt-3 space-y-5">
          {round.map((q, qi) => (
            <fieldset key={q.id} className="space-y-2">
              <legend className="font-display text-sm font-bold text-[#0b1e3a]">
                <span className="mr-1.5 font-mono text-xs font-bold text-[#b45309]">
                  {qi + 1}
                </span>
                {q.stem}
              </legend>
              <div className="space-y-1.5">
                {q.options.map((o) => (
                  <label
                    key={o.id}
                    className={`flex cursor-pointer items-start gap-2 rounded-xl border px-3 py-2 text-sm transition ${
                      answers[q.id] === o.id
                        ? 'border-amber-500 bg-[#fef3c7] font-medium text-[#0b1e3a]'
                        : 'border-[#d7dee8] bg-white text-[#334155] hover:border-amber-400'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`qt-${q.id}`}
                      className="mt-0.5"
                      checked={answers[q.id] === o.id}
                      onChange={() => setAnswers((a) => ({ ...a, [q.id]: o.id }))}
                    />
                    <span>
                      <strong>{o.id}.</strong> {o.text}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <Button
            size="sm"
            disabled={round.some((q) => !answers[q.id])}
            onClick={submit}
            className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400 disabled:opacity-40"
          >
            {t('ltCheckAnswers')}
          </Button>
        </div>
      )}

      {phase === 'result' && lastScore !== null && (
        <div className="mt-3 space-y-4">
          {lastScore >= FAM_PASS_MARK ? (
            <p className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-3.5 py-1.5 text-sm font-bold text-white">
              <CheckCircle2 className="h-4 w-4" /> {t('ltPassed')} —{' '}
              <span className="font-display">{lastScore}%</span>
            </p>
          ) : (
            <p className="inline-flex items-center gap-1.5 rounded-full bg-[#fef3c7] px-3.5 py-1.5 text-sm font-bold text-[#92400e]">
              <XCircle className="h-4 w-4" />{' '}
              <span className="font-display">{lastScore}%</span> — {t('ltNotYet')}
            </p>
          )}
          <div className="space-y-3">
            {round.map((q, qi) => {
              const chosen = answers[q.id];
              const ok = chosen === q.correctOptionId;
              return (
                <div key={q.id} className="rounded-xl border border-[#e2e8f0] bg-white px-3 py-2.5 text-sm">
                  <p className="font-medium text-[#0b1e3a]">
                    {qi + 1}. {q.stem}
                  </p>
                  <p className={ok ? 'mt-1 font-medium text-emerald-700' : 'mt-1 font-medium text-red-600'}>
                    {ok ? t('ltCorrect') : t('ltWrong')} —{' '}
                    {q.options.find((o) => o.id === q.correctOptionId)?.text}
                  </p>
                  {q.explanation?.correct && (
                    <div className="mt-2 rounded-[10px] border border-emerald-200 bg-emerald-50 px-3 py-2">
                      <p className="text-emerald-900">{q.explanation.correct}</p>
                    </div>
                  )}
                  {!ok &&
                    chosen &&
                    (q.explanation?.whyOthersAreWrong as Record<string, string> | undefined)?.[
                      chosen
                    ] && (
                      <div className="mt-2 rounded-[10px] border-2 border-[#f59e0b] bg-[#fef3c7] px-3 py-2">
                        <p className="text-[#92400e]">
                          {
                            (q.explanation?.whyOthersAreWrong as Record<string, string>)[
                              chosen
                            ]
                          }
                        </p>
                      </div>
                    )}
                </div>
              );
            })}
          </div>
          {lastScore >= FAM_PASS_MARK ? (
            <Button
              size="sm"
              onClick={onNext}
              className="rounded-full bg-[#0b1e3a] font-semibold text-white hover:bg-[#122e56]"
            >
              {t('ltGoNextTopic')} <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          ) : (
            <Button
              size="sm"
              variant="outline"
              onClick={start}
              className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]"
            >
              <RotateCcw className="mr-1.5 h-4 w-4" /> {t('ltTryAgain')}
            </Button>
          )}
        </div>
      )}
      </div>
    </div>
  );
}
