'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, ArrowLeft, ArrowRight, Check, Flag, Timer, X } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import {
  fixationQualifies,
  loadStore,
  recordQualifyingDay,
  saveStore,
  seedCards,
  todayStr,
  type StudySheetsStore,
} from '@/lib/studySheets/progress';
import type { StudySheet } from '@/lib/studySheets/data';

// Corredor de quiz das folhas (mock §6–§7 do padrão aprovado):
// prática = uma questão de cada vez, feedback dividido na hora
// (por que está certa + a armadilha por trás, vinda das traps da
// folha) e o caminho de volta à folha; exame = relógio (1 min por
// questão), marcar para rever, sem feedback até enviar, modal a
// avisar que em branco conta como erro, resultados com selo de
// aprovado/reprovado contra o corte e revisão com as respostas.
// As questões são as de fixação das folhas (6 por folha) — o
// simulado das folhas, não o exame do banco. Telemetria e dias
// válidos gravam no mesmo progresso local das folhas.

export type QuizQuestion = {
  sheetId: string;
  sheetTitle: string;
  sheetHref: string;
  q: string;
  options: string[];
  answer: number;
  why: string;
  trapTitle?: string;
  trapText?: string;
  cardCount: number;
};

const QL = {
  en: { question: 'Question', of: 'of', flag: 'Review later', flagged: 'Marked', next: 'Next', prev: 'Previous', finish: 'See the result', whyRight: 'Why it is right', whyTrap: 'The trap behind this question', backToSheet: 'Review the sheet', submit: 'Submit the exam', submitWarn: 'questions are still blank — in the exam, a blank counts as wrong. Submit anyway?', cancel: 'Keep answering', timeLeft: 'Time left', result: 'Result', correct: 'correct', approved: 'PASS', failed: 'NOT YET', cutLine: 'Pass mark', officialCut: 'official pass mark of the written exam', houseTarget: 'house training target (not an official rule)', review: 'Review — the right answers and why', yourAnswer: 'Your answer', rightAnswer: 'Right answer', blank: 'Blank', back: 'Back', medal: 'House medal band', again: 'Run it again', timeUp: 'Time is up — the exam was submitted as it stood.' },
  pt: { question: 'Questão', of: 'de', flag: 'Rever depois', flagged: 'Marcada', next: 'Próxima', prev: 'Anterior', finish: 'Ver o resultado', whyRight: 'Por que está certa', whyTrap: 'A armadilha por trás desta questão', backToSheet: 'Rever a folha', submit: 'Enviar o exame', submitWarn: 'questões ainda estão em branco — no exame, em branco conta como erro. Enviar mesmo assim?', cancel: 'Continuar respondendo', timeLeft: 'Tempo restante', result: 'Resultado', correct: 'certas', approved: 'APROVADO', failed: 'AINDA NÃO', cutLine: 'Corte', officialCut: 'corte oficial do exame escrito', houseTarget: 'meta de treino da casa (não é regra oficial)', review: 'Revisão — as respostas certas e o porquê', yourAnswer: 'A sua resposta', rightAnswer: 'Resposta certa', blank: 'Em branco', back: 'Voltar', medal: 'Faixa de medalha da casa', again: 'Rodar de novo', timeUp: 'O tempo acabou — o exame foi enviado como estava.' },
  es: { question: 'Pregunta', of: 'de', flag: 'Revisar después', flagged: 'Marcada', next: 'Siguiente', prev: 'Anterior', finish: 'Ver el resultado', whyRight: 'Por qué es correcta', whyTrap: 'La trampa detrás de esta pregunta', backToSheet: 'Repasar la ficha', submit: 'Enviar el examen', submitWarn: 'preguntas todavía están en blanco — en el examen, en blanco cuenta como error. ¿Enviar de todos modos?', cancel: 'Seguir respondiendo', timeLeft: 'Tiempo restante', result: 'Resultado', correct: 'correctas', approved: 'APROBADO', failed: 'TODAVÍA NO', cutLine: 'Nota de corte', officialCut: 'nota de corte oficial del examen escrito', houseTarget: 'meta de entrenamiento de la casa (no es una regla oficial)', review: 'Revisión — las respuestas correctas y el porqué', yourAnswer: 'Tu respuesta', rightAnswer: 'Respuesta correcta', blank: 'En blanco', back: 'Volver', medal: 'Franja de medalla de la casa', again: 'Hacerlo de nuevo', timeUp: 'Se acabó el tiempo — el examen se envió como estaba.' },
  fr: { question: 'Question', of: 'sur', flag: 'Revoir plus tard', flagged: 'Marquée', next: 'Suivante', prev: 'Précédente', finish: 'Voir le résultat', whyRight: 'Pourquoi c’est juste', whyTrap: 'Le piège derrière cette question', backToSheet: 'Revoir la fiche', submit: 'Envoyer l’examen', submitWarn: 'questions sont encore blanches — à l’examen, un blanc compte comme faux. Envoyer quand même ?', cancel: 'Continuer', timeLeft: 'Temps restant', result: 'Résultat', correct: 'justes', approved: 'REÇU', failed: 'PAS ENCORE', cutLine: 'Seuil', officialCut: 'seuil officiel de l’examen écrit', houseTarget: 'objectif d’entraînement de la maison (pas une règle officielle)', review: 'Révision — les bonnes réponses et pourquoi', yourAnswer: 'Ta réponse', rightAnswer: 'Bonne réponse', blank: 'Blanc', back: 'Retour', medal: 'Tranche de médaille de la maison', again: 'Recommencer', timeUp: 'Temps écoulé — l’examen a été envoyé en l’état.' },
};

function medalBand(pct: number): string | null {
  if (pct >= 100) return 'Ouro · Gold';
  if (pct >= 90) return 'Prata · Silver';
  if (pct >= 80) return 'Bronze';
  if (pct >= 70) return 'Latão · Brass';
  return null;
}

export default function SheetQuiz({
  title,
  subtitle,
  questions,
  mode,
  cutPct,
  cutOfficial,
  backHref,
  backLabel,
}: {
  title: string;
  subtitle?: string;
  questions: QuizQuestion[];
  mode: 'practice' | 'exam';
  cutPct: number;
  cutOfficial: boolean;
  backHref: string;
  backLabel: string;
}) {
  const { lang } = useLang();
  const L = (QL as Record<string, (typeof QL)['en']>)[lang] ?? QL.en;
  const [store, setStore] = useState<StudySheetsStore>(() => loadStore());
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Set<number>>(new Set());
  const [finished, setFinished] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [timeUp, setTimeUp] = useState(false);
  const totalSeconds = questions.length * 60;
  const [remaining, setRemaining] = useState(totalSeconds);
  const recordedRef = useRef<Set<number>>(new Set());
  const today = todayStr();

  const current = questions[idx];
  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter((q, i) => answers[i] === q.answer).length;
  const blanks = questions.length - answeredCount;
  const pct = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;
  const passed = pct >= cutPct;

  useEffect(() => {
    if (mode !== 'exam' || finished) return;
    const t = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(t);
          setTimeUp(true);
          setFinished(true);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [mode, finished]);

  const persist = (next: StudySheetsStore) => {
    setStore(next);
    saveStore(next);
  };

  const answer = (qi: number, oi: number) => {
    if (mode === 'practice' && answers[qi] !== undefined) return;
    const nextAnswers = { ...answers, [qi]: oi };
    setAnswers(nextAnswers);
    if (recordedRef.current.has(qi)) return;
    recordedRef.current.add(qi);
    const q = questions[qi];
    const ok = oi === q.answer;
    let next: StudySheetsStore = {
      ...store,
      telemetry: [
        ...store.telemetry.slice(-2000),
        { sheetId: q.sheetId, qIndex: qi, ok, trapType: null, ts: Date.now() },
      ],
    };
    if (mode === 'practice') {
      // Se este conjunto traz a fixação completa de uma folha,
      // alimenta o domínio dela como na página da folha.
      const sheetIdxs = questions
        .map((qq, i) => (qq.sheetId === q.sheetId ? i : -1))
        .filter((i) => i >= 0);
      if (
        sheetIdxs.length === 6 &&
        sheetIdxs.every((i) => nextAnswers[i] !== undefined)
      ) {
        const results = sheetIdxs.map((i) => ({ ok: nextAnswers[i] === questions[i].answer }));
        const missed = new Set<number>();
        results.forEach((r, k) => {
          if (!r.ok) missed.add(k);
        });
        next = seedCards(next, q.sheetId, q.cardCount || 6, missed, today);
        next = recordQualifyingDay(next, q.sheetId, today, fixationQualifies(results));
      }
    }
    persist(next);
  };

  const toggleFlag = (qi: number) => {
    setFlagged((prev) => {
      const next = new Set(prev);
      if (next.has(qi)) next.delete(qi);
      else next.add(qi);
      return next;
    });
  };

  const mm = String(Math.floor(remaining / 60)).padStart(2, '0');
  const ss = String(remaining % 60).padStart(2, '0');

  if (!questions.length) {
    return (
      <div className="mx-auto max-w-3xl rounded-[20px] border border-[#d7dee8] bg-white p-6 text-center text-slate-600">
        —
      </div>
    );
  }

  if (finished) {
    const medal = medalBand(pct);
    return (
      <div className="mx-auto max-w-4xl space-y-5">
        <section className="rounded-[24px] bg-[#0b1e3a] px-6 py-7 text-center text-white">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-amber-400">
            {L.result} · {title}
          </div>
          <div className="mt-3 font-display text-5xl font-black">
            {correctCount}/{questions.length} · {pct}%
          </div>
          <div className="mt-2 text-sm text-slate-300">
            {correctCount} {L.correct}
          </div>
          <div
            className={`mt-4 inline-block rounded-full px-5 py-2 font-display text-sm font-extrabold tracking-[0.1em] ${
              passed ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'
            }`}
          >
            {passed ? L.approved : L.failed} · {L.cutLine} {cutPct}% (
            {cutOfficial ? L.officialCut : L.houseTarget})
          </div>
          {medal ? (
            <div className="mt-3 text-sm font-semibold text-amber-300">
              {L.medal}: {medal}
            </div>
          ) : null}
          {timeUp ? <p className="mt-3 text-sm text-amber-200">{L.timeUp}</p> : null}
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href={backHref}
              className="rounded-full bg-amber-500 px-5 py-2.5 text-sm font-bold text-[#0b1e3a]"
            >
              {backLabel}
            </Link>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white"
            >
              {L.again}
            </button>
          </div>
        </section>

        <section className="rounded-[24px] border border-[#d7dee8] bg-white p-5 md:p-6">
          <h2 className="font-display text-lg font-extrabold text-[#0b1e3a]">{L.review}</h2>
          <div className="mt-4 space-y-4">
            {questions.map((q, i) => {
              const chosen = answers[i];
              const ok = chosen === q.answer;
              return (
                <div key={i} className="rounded-[14px] bg-slate-50 px-4 py-4">
                  <div className="flex flex-wrap items-center gap-2 text-[12px] font-bold uppercase tracking-wide text-slate-500">
                    <span>
                      {q.sheetId} — {q.sheetTitle}
                    </span>
                    {ok ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <X className="h-4 w-4 text-red-500" />
                    )}
                    {flagged.has(i) ? <Flag className="h-3.5 w-3.5 text-amber-500" /> : null}
                  </div>
                  <p className="mt-1.5 font-medium text-[#0b1e3a]">
                    {i + 1}. {q.q}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-600">
                    {L.yourAnswer}:{' '}
                    <b className={ok ? 'text-emerald-700' : 'text-red-600'}>
                      {chosen === undefined ? L.blank : q.options[chosen]}
                    </b>
                    {!ok ? (
                      <>
                        {' · '}
                        {L.rightAnswer}: <b className="text-emerald-700">{q.options[q.answer]}</b>
                      </>
                    ) : null}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{q.why}</p>
                  <Link
                    href={q.sheetHref}
                    className="mt-2 inline-block text-[13px] font-bold text-[#b45309] underline decoration-amber-500/50 underline-offset-4"
                  >
                    {L.backToSheet} →
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  const chosen = answers[idx];
  const showFeedback = mode === 'practice' && chosen !== undefined;

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4"
        >
          <ArrowLeft className="h-4 w-4" /> {backLabel}
        </Link>
        <div className="min-w-0 flex-1">
          <h1 className="truncate font-display text-xl font-extrabold text-[#0b1e3a]">{title}</h1>
          {subtitle ? <p className="truncate text-[13px] text-slate-500">{subtitle}</p> : null}
        </div>
        {mode === 'exam' ? (
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-sm font-bold ${
              remaining <= 60 ? 'bg-red-100 text-red-700' : 'bg-[#0b1e3a] text-white'
            }`}
          >
            <Timer className="h-4 w-4" /> {mm}:{ss}
          </span>
        ) : null}
      </div>

      {/* Pills de progresso (mock §6) */}
      <div className="flex flex-wrap gap-1.5">
        {questions.map((_, i) => {
          const answered = answers[i] !== undefined;
          const right = answered && answers[i] === questions[i].answer;
          return (
            <button
              key={i}
              type="button"
              onClick={() => mode === 'exam' && setIdx(i)}
              className={`relative h-7 w-7 rounded-full text-[11px] font-bold ${
                i === idx
                  ? 'bg-[#0b1e3a] text-white ring-2 ring-amber-400'
                  : answered
                    ? mode === 'practice'
                      ? right
                        ? 'bg-emerald-500 text-white'
                        : 'bg-red-400 text-white'
                      : 'bg-amber-400 text-[#0b1e3a]'
                    : 'bg-[#e7e2d4] text-slate-500'
              }`}
            >
              {i + 1}
              {flagged.has(i) ? (
                <Flag className="absolute -right-1 -top-1 h-3 w-3 fill-amber-500 text-amber-600" />
              ) : null}
            </button>
          );
        })}
      </div>

      <section className="rounded-[24px] border border-[#d7dee8] bg-white p-5 md:p-7">
        <div className="flex flex-wrap items-center gap-2 text-[12px] font-bold uppercase tracking-wide text-slate-500">
          <span>
            {L.question} {idx + 1} {L.of} {questions.length}
          </span>
          <span className="rounded-full bg-[#fef3c7] px-2.5 py-0.5 text-[11px] font-extrabold text-[#92400e]">
            {current.sheetId} — {current.sheetTitle}
          </span>
          <button
            type="button"
            onClick={() => toggleFlag(idx)}
            className={`ml-auto inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-bold ${
              flagged.has(idx)
                ? 'border-amber-500 bg-[#fef3c7] text-[#92400e]'
                : 'border-slate-200 text-slate-500 hover:border-amber-400'
            }`}
          >
            <Flag className="h-3.5 w-3.5" /> {flagged.has(idx) ? L.flagged : L.flag}
          </button>
        </div>

        <p className="mt-3 font-display text-lg font-bold leading-snug text-[#0b1e3a] md:text-xl">
          {current.q}
        </p>

        <div className="mt-4 space-y-2">
          {current.options.map((opt, oi) => {
            const isChosen = chosen === oi;
            const isRight = current.answer === oi;
            return (
              <button
                key={oi}
                type="button"
                disabled={showFeedback}
                onClick={() => answer(idx, oi)}
                className={`flex w-full items-center gap-2 rounded-[12px] border px-4 py-3 text-left text-[15px] transition ${
                  showFeedback && isRight
                    ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-900'
                    : showFeedback && isChosen
                      ? 'border-red-400 bg-red-50 text-red-900'
                      : isChosen
                        ? 'border-amber-500 bg-[#fef3c7] font-semibold text-[#0b1e3a]'
                        : 'border-slate-200 bg-white hover:border-amber-400'
                }`}
              >
                <span className="flex-1">{opt}</span>
                {showFeedback && isRight ? <Check className="h-4 w-4 shrink-0" /> : null}
                {showFeedback && isChosen && !isRight ? <X className="h-4 w-4 shrink-0" /> : null}
              </button>
            );
          })}
        </div>

        {showFeedback ? (
          <div className="mt-4 grid gap-2 md:grid-cols-2">
            <div className="rounded-[12px] border border-emerald-200 bg-emerald-50 px-4 py-3">
              <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-emerald-800">
                {L.whyRight}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-emerald-900">{current.why}</p>
            </div>
            {current.trapTitle ? (
              <div className="rounded-[12px] border-2 border-[#f59e0b] bg-[#fef3c7] px-4 py-3">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#92400e]">
                  <AlertTriangle className="h-3.5 w-3.5" /> {L.whyTrap}
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  <b className="text-[#92400e]">{current.trapTitle}.</b> {current.trapText}
                </p>
              </div>
            ) : (
              <div className="flex items-center rounded-[12px] border border-[#e3ddcb] bg-[#fffdf7] px-4 py-3">
                <Link
                  href={current.sheetHref}
                  className="text-sm font-bold text-[#b45309] underline decoration-amber-500/50 underline-offset-4"
                >
                  {L.backToSheet} →
                </Link>
              </div>
            )}
          </div>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={idx === 0}
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-[#0b1e3a] disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" /> {L.prev}
          </button>
          {mode === 'exam' ? (
            <button
              type="button"
              onClick={() => (blanks > 0 ? setConfirmSubmit(true) : setFinished(true))}
              className="inline-flex items-center gap-2 rounded-full bg-[#0b1e3a] px-5 py-2.5 text-sm font-bold text-white"
            >
              {L.submit}
            </button>
          ) : null}
          {idx < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => setIdx((i) => Math.min(questions.length - 1, i + 1))}
              className="inline-flex items-center gap-2 rounded-full bg-[#0b1e3a] px-4 py-2 text-sm font-semibold text-white"
            >
              {L.next} <ArrowRight className="h-4 w-4" />
            </button>
          ) : mode === 'practice' ? (
            <button
              type="button"
              onClick={() => setFinished(true)}
              className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-4 py-2 text-sm font-bold text-[#0b1e3a]"
            >
              {L.finish}
            </button>
          ) : (
            <span />
          )}
        </div>
      </section>

      {confirmSubmit ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b1e3a]/60 p-4">
          <div className="w-full max-w-md rounded-[20px] bg-white p-6 text-center shadow-2xl">
            <AlertTriangle className="mx-auto h-8 w-8 text-amber-500" />
            <p className="mt-3 text-[15px] font-medium leading-relaxed text-slate-700">
              <b>{blanks}</b> {L.submitWarn}
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setConfirmSubmit(false)}
                className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#0b1e3a]"
              >
                {L.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmSubmit(false);
                  setFinished(true);
                }}
                className="rounded-full bg-[#0b1e3a] px-5 py-2.5 text-sm font-bold text-white"
              >
                {L.submit}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

// Re-export para as páginas do servidor montarem as questões.
export type { StudySheet };
