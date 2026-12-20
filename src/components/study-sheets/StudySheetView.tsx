'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, ArrowRight, BookOpen, Check, Layers, X } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import type { StudySheet } from '@/lib/studySheets/data';
import {
  fixationQualifies,
  isMastered,
  loadStore,
  recordQualifyingDay,
  saveStore,
  scheduleCard,
  seedCards,
  todayStr,
  type StudySheetsStore,
} from '@/lib/studySheets/progress';

// Leitor interativo de UMA Study Sheet (20/dez/2026): caso real →
// nota → painel (ilustração numerada + diagrama técnico + como
// funciona, HTML da casa) → pegadinhas → faixa de números → fixação
// com porquê na hora → cartões SRS. Progresso local neste aparelho
// (lib/studySheets/progress), domínio ≥5/6 na 1ª tentativa em 2 dias.

const LABELS = {
  en: { caseTag: 'Real case', lesson: 'The lesson', readOriginal: 'Read the full case in the magazine', trainingRef: 'Reference card in Training', note: 'The note — what matters', traps: 'Exam traps — where people fall', numbers: 'Numbers & pairs to memorise', fixation: 'Fixation — answer and see why, right away', done: 'Fixation complete', mastered: 'Sheet mastered', qualifyDay: 'Qualifying day recorded — one more day like this and the sheet is mastered', notYet: 'Not a qualifying day yet — the cards below bring the weak points back', review: 'Review cards', flip: 'Flip card', gotIt: 'I knew it', missed: 'I missed it', next: 'Next sheet', source: 'Source' },
  pt: { caseTag: 'Caso real', lesson: 'A lição', readOriginal: 'Ler o caso completo na revista', trainingRef: 'Cartão de referência no Training', note: 'A nota — o que importa', traps: 'Pegadinhas de prova — onde a galera cai', numbers: 'Números e pares pra decorar', fixation: 'Fixação — responde e vê o porquê na hora', done: 'Fixação completa', mastered: 'Folha dominada', qualifyDay: 'Dia válido registado — mais um dia assim e a folha está dominada', notYet: 'Ainda não foi um dia válido — os cartões abaixo trazem os pontos fracos de volta', review: 'Cartões de revisão', flip: 'Virar cartão', gotIt: 'Eu sabia', missed: 'Errei', next: 'Próxima folha', source: 'Fonte' },
  es: { caseTag: 'Caso real', lesson: 'La lección', readOriginal: 'Leer el caso completo en la revista', trainingRef: 'Tarjeta de referencia en Training', note: 'La nota — lo que importa', traps: 'Trampas de examen — donde la gente cae', numbers: 'Números y pares para memorizar', fixation: 'Fijación — responde y ve el porqué al momento', done: 'Fijación completa', mastered: 'Ficha dominada', qualifyDay: 'Día válido registrado — un día más así y la ficha está dominada', notYet: 'Aún no fue un día válido — las tarjetas de abajo traen los puntos débiles de vuelta', review: 'Tarjetas de repaso', flip: 'Girar tarjeta', gotIt: 'Lo sabía', missed: 'Fallé', next: 'Ficha siguiente', source: 'Fuente' },
  fr: { caseTag: 'Cas réel', lesson: 'La leçon', readOriginal: 'Lire le cas complet dans le magazine', trainingRef: 'Carte de référence dans Training', note: 'La note — ce qui compte', traps: 'Pièges d’examen — là où on tombe', numbers: 'Nombres et paires à mémoriser', fixation: 'Fixation — réponds et vois pourquoi, tout de suite', done: 'Fixation terminée', mastered: 'Fiche maîtrisée', qualifyDay: 'Journée valide enregistrée — encore un jour comme ça et la fiche est maîtrisée', notYet: 'Pas encore une journée valide — les cartes ci-dessous ramènent les points faibles', review: 'Cartes de révision', flip: 'Retourner la carte', gotIt: 'Je savais', missed: 'Raté', next: 'Fiche suivante', source: 'Source' },
} as const;

export default function StudySheetView({
  sheet,
  nextHref,
}: {
  sheet: StudySheet;
  nextHref?: string;
}) {
  const { lang } = useLang();
  const L = LABELS[lang] || LABELS.en;
  const [store, setStore] = useState<StudySheetsStore>(() => loadStore());
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});
  const today = todayStr();

  const firstResults = useMemo(
    () =>
      sheet.fixation.map((f, i) => ({
        ok: answers[i] !== undefined ? answers[i] === f.answer : false,
        answered: answers[i] !== undefined,
      })),
    [answers, sheet.fixation],
  );
  const answeredCount = firstResults.filter((r) => r.answered).length;
  const complete = answeredCount === sheet.fixation.length;
  const qualifies = complete && fixationQualifies(firstResults);
  const mastered = isMastered(store, sheet.id);

  const persist = (next: StudySheetsStore) => {
    setStore(next);
    saveStore(next);
  };

  const answer = (qi: number, oi: number) => {
    if (answers[qi] !== undefined) return;
    const nextAnswers = { ...answers, [qi]: oi };
    setAnswers(nextAnswers);
    const ok = oi === sheet.fixation[qi].answer;
    let next: StudySheetsStore = {
      ...store,
      telemetry: [
        ...store.telemetry.slice(-2000),
        { sheetId: sheet.id, qIndex: qi, ok, trapType: null, ts: Date.now() },
      ],
    };
    if (Object.keys(nextAnswers).length === sheet.fixation.length) {
      const results = sheet.fixation.map((f, i) => ({ ok: nextAnswers[i] === f.answer }));
      const missedCards = new Set<number>();
      results.forEach((r, i) => {
        if (!r.ok) missedCards.add(i);
      });
      next = seedCards(next, sheet.id, sheet.cards.length, missedCards, today);
      next = recordQualifyingDay(next, sheet.id, today, fixationQualifies(results));
    }
    persist(next);
  };

  const gradeCard = (ci: number, correct: boolean) => {
    const key = `${sheet.id}:${ci}`;
    const next = {
      ...store,
      cards: { ...store.cards, [key]: scheduleCard(store.cards[key], correct, today) },
    };
    persist(next);
    setFlipped((f) => ({ ...f, [ci]: false }));
  };

  return (
    <div className="space-y-5">
      {/* Caso real */}
      <section className="rounded-[24px] bg-[#0d213f] p-5 text-white md:p-7">
        <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
          {L.caseTag}
        </div>
        <h2 className="mt-1.5 font-display text-xl font-extrabold tracking-tight">
          {sheet.case.title}
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-slate-200">{sheet.case.text}</p>
        <p className="mt-3 border-l-4 border-amber-400 bg-white/5 px-4 py-3 text-[15px] font-medium">
          {L.lesson}: {sheet.case.lesson}
        </p>
        <p className="mt-3 text-xs text-slate-400">
          {L.source}: {sheet.case.source}
        </p>
        {sheet.caseLink.page ? (
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <a
              href={sheet.caseLink.page}
              className="font-semibold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200"
            >
              {L.readOriginal} →
            </a>
            {sheet.caseLink.training ? (
              <span className="text-slate-300">
                {L.trainingRef}: {sheet.caseLink.training}
              </span>
            ) : null}
          </div>
        ) : null}
      </section>

      {/* A nota */}
      <section className="rounded-[24px] border border-[#d7dee8] bg-white p-5 md:p-7">
        <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-[#0d213f]">
          <BookOpen className="h-5 w-5 text-amber-600" /> {L.note}
        </h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-slate-700">
          {sheet.note.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
        </ul>
      </section>

      {/* Painel: ilustração numerada + diagrama técnico + como funciona */}
      <div dangerouslySetInnerHTML={{ __html: sheet.diagram }} />

      {/* Pegadinhas */}
      <section className="rounded-[24px] border-2 border-red-200 bg-red-50 p-5 md:p-7">
        <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-red-900">
          <AlertTriangle className="h-5 w-5 text-red-600" /> {L.traps}
        </h3>
        <div className="mt-3 space-y-3">
          {sheet.traps.map((tr, i) => (
            <div key={i} className="rounded-xl bg-white/70 px-4 py-3">
              <div className="text-sm font-bold text-red-800">{tr.title}</div>
              <p className="mt-0.5 text-sm leading-relaxed text-red-900/80">{tr.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Faixa de números */}
      <section className="rounded-[24px] bg-[#0d213f] p-5 text-white md:p-7">
        <h3 className="font-display text-base font-extrabold tracking-wide">{L.numbers}</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {sheet.numbers.map((n, i) => (
            <span
              key={i}
              className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-mono text-[13px]"
            >
              {n}
            </span>
          ))}
        </div>
      </section>

      {/* Fixação */}
      <section className="rounded-[24px] border border-[#d7dee8] bg-white p-5 md:p-7">
        <h3 className="font-display text-lg font-extrabold text-[#0d213f]">{L.fixation}</h3>
        <div className="mt-4 space-y-5">
          {sheet.fixation.map((f, qi) => {
            const chosen = answers[qi];
            return (
              <div key={qi} className="rounded-2xl bg-slate-50 px-4 py-4">
                <p className="font-medium text-[#0d213f]">
                  {qi + 1}. {f.q}
                </p>
                <div className="mt-2.5 space-y-2">
                  {f.options.map((opt, oi) => {
                    const isChosen = chosen === oi;
                    const isRight = f.answer === oi;
                    const showState = chosen !== undefined;
                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={showState}
                        onClick={() => answer(qi, oi)}
                        className={`flex w-full items-center gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                          showState && isRight
                            ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-900'
                            : showState && isChosen
                              ? 'border-red-400 bg-red-50 text-red-900'
                              : 'border-slate-200 bg-white hover:border-amber-400'
                        }`}
                      >
                        <span className="flex-1">{opt}</span>
                        {showState && isRight ? <Check className="h-4 w-4 shrink-0" /> : null}
                        {showState && isChosen && !isRight ? <X className="h-4 w-4 shrink-0" /> : null}
                      </button>
                    );
                  })}
                </div>
                {chosen !== undefined ? (
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{f.why}</p>
                ) : null}
              </div>
            );
          })}
        </div>
        {complete ? (
          <div
            className={`mt-5 rounded-2xl px-4 py-3 text-[15px] font-medium ${
              mastered
                ? 'bg-emerald-100 text-emerald-900'
                : qualifies
                  ? 'bg-amber-100 text-amber-900'
                  : 'bg-slate-100 text-slate-700'
            }`}
          >
            {L.done}: {firstResults.filter((r) => r.ok).length}/{sheet.fixation.length}.{' '}
            {mastered ? L.mastered : qualifies ? L.qualifyDay : L.notYet}
          </div>
        ) : null}
      </section>

      {/* Cartões SRS desta folha */}
      <section className="rounded-[24px] border border-[#d7dee8] bg-white p-5 md:p-7">
        <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-[#0d213f]">
          <Layers className="h-5 w-5 text-amber-600" /> {L.review}
        </h3>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {sheet.cards.map((c, ci) => (
            <div key={ci} className="rounded-2xl bg-slate-50 px-4 py-4">
              <p className="text-[15px] font-medium text-[#0d213f]">{c.front}</p>
              {flipped[ci] ? (
                <>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.back}</p>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => gradeCard(ci, true)}
                      className="rounded-full bg-emerald-600 px-3.5 py-1.5 text-sm font-semibold text-white"
                    >
                      {L.gotIt}
                    </button>
                    <button
                      type="button"
                      onClick={() => gradeCard(ci, false)}
                      className="rounded-full bg-red-500 px-3.5 py-1.5 text-sm font-semibold text-white"
                    >
                      {L.missed}
                    </button>
                  </div>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setFlipped((f) => ({ ...f, [ci]: true }))}
                  className="mt-3 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-semibold text-[#0d213f]"
                >
                  {L.flip}
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {nextHref ? (
        <div className="flex justify-end">
          <Link
            href={nextHref}
            className="inline-flex items-center gap-2 rounded-full bg-[#0d213f] px-5 py-2.5 font-semibold text-white"
          >
            {L.next} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : null}
    </div>
  );
}
