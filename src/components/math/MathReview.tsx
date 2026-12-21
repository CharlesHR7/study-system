'use client';
import { useEffect, useState } from 'react';
import {
  SHEETS,
  generateReview,
  generateSheet,
  makeSeed,
  checkAnswer,
  type MathCheckResult,
  type MathExercise,
  type MathSheet,
} from '@/lib/math/sheets.mjs';
import {
  MATH_INTERVALS,
  loadMathStore,
  saveMathStore,
  mathSheetState,
  mathAddDays,
  mathToday,
  mathMarkToday,
} from '@/lib/math/progress';
import MathExerciseCard from './MathExerciseCard';

// Revisão espaçada — porte do vanilla: um exercício novo de cada
// padrão devido (máx. 6); acertou, o intervalo cresce
// (1→3→7→14→30); errou, volta amanhã.
interface ReviewItem {
  sheet: MathSheet;
  seed: string;
  ex: MathExercise;
  exampleEx: MathExercise;
}

export default function MathReview({
  unlockedIds,
  onDone,
}: {
  unlockedIds: string[];
  onDone?: () => void;
}) {
  const [dueCount, setDueCount] = useState(0);
  const [items, setItems] = useState<ReviewItem[] | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);
  const [results, setResults] = useState<MathCheckResult[] | null>(null);
  const [phase, setPhase] = useState<'first' | 'correction' | 'revealed' | 'done'>('first');
  const [hintLevels, setHintLevels] = useState<number[]>([]);
  const [firstScore, setFirstScore] = useState<number | null>(null);

  useEffect(() => {
    const store = loadMathStore();
    const unlocked = new Set(unlockedIds);
    setDueCount(
      SHEETS.filter((sh) => {
        const s = store.sheets[sh.id];
        return unlocked.has(sh.id) && s?.mastered && s.due && s.due <= mathToday();
      }).length,
    );
  }, [unlockedIds]);

  function start() {
    const store = loadMathStore();
    const unlocked = new Set(unlockedIds);
    const due = SHEETS.filter((sh) => {
      const s = store.sheets[sh.id];
      return unlocked.has(sh.id) && s?.mastered && s.due && s.due <= mathToday();
    });
    const pool = due.length
      ? due
      : SHEETS.filter((sh) => unlocked.has(sh.id) && store.sheets[sh.id]?.mastered);
    if (!pool.length) return;
    const next = pool.slice(0, 6).map((sh) => {
      const seed = makeSeed(sh.id);
      return { sheet: sh, seed, ex: generateReview(sh, seed), exampleEx: generateSheet(sh, seed)[0] };
    });
    setItems(next);
    setAnswers(Array(next.length).fill(''));
    setResults(null); setPhase('first'); setFirstScore(null);
    setHintLevels(Array(next.length).fill(0));
  }

  function check() {
    if (!items) return;
    if (phase === 'done') {
      setItems(null); setResults(null); onDone?.(); return;
    }
    if (phase === 'first') {
      // 1ª tentativa manda no intervalo; verificar só assinala
      const res = items.map((it, i) => checkAnswer(it.ex, answers[i] || ''));
      const store = loadMathStore();
      items.forEach((it, i) => {
        const s = mathSheetState(store, it.sheet.id);
        const soloOk = res[i].ok && (hintLevels[i] ?? 0) < 4;
        if (soloOk) {
          s.interval = Math.min(s.interval + 1, MATH_INTERVALS.length);
          s.due = mathAddDays(mathToday(), MATH_INTERVALS[s.interval - 1]);
        } else {
          s.interval = 1;
          s.due = mathAddDays(mathToday(), 1);
        }
      });
      mathMarkToday(store);
      if (store.daily?.date === mathToday()) store.daily.doneReviews = true;
      saveMathStore(store);
      setResults(res);
      setFirstScore(res.filter((r) => r.ok).length);
      setPhase(res.every((r) => r.ok) ? 'done' : 'correction');
      setDueCount(0);
      return;
    }
    const res = items.map((it, i) =>
      results && results[i].ok ? results[i] : checkAnswer(it.ex, answers[i] || '', { reveal: phase === 'revealed' }));
    if (res.every((r) => r.ok)) {
      setResults(res); setPhase('done'); return;
    }
    if (phase === 'correction') {
      // 2ª falha: solução visível só nos que restam
      setResults(items.map((it, i) => (res[i].ok ? res[i] : checkAnswer(it.ex, answers[i] || '', { reveal: true }))));
      setPhase('revealed'); return;
    }
    setResults(res);
  }

  if (!items) {
    if (!dueCount) return null;
    return (
      <button
        onClick={start}
        className="rounded-full border-2 border-[#d7dee8] bg-white px-5 py-2.5 font-extrabold text-slate-600"
      >
        Revisão de hoje ({dueCount})
      </button>
    );
  }

  const score = results ? results.filter((r) => r.ok).length : 0;
  return (
    <section className="space-y-3.5">
      <header>
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">Revisão espaçada · 1→3→7→14→30 dias</p>
        <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0b1e3a]">Revisão de hoje</h2>
        <p className="mt-1 text-slate-700">
          Um exercício novo de cada padrão devido A 1ª tentativa manda: acertou sozinho, o intervalo cresce; errou, volta amanhã. Depois corrija só os assinalados até 100% — a solução só aparece após a 2ª falha.
        </p>
      </header>
      {items.map((it, i) => (
        <div key={it.seed} className="space-y-1.5">
          <p className="font-extrabold text-[#b45309]">
            Folha {it.sheet.id} · {it.sheet.title} · semente {it.seed}
          </p>
          <MathExerciseCard
            ex={it.ex}
            i={i}
            mode="review"
            value={answers[i] || ''}
            onChange={(v) =>
              setAnswers((a) => {
                const copy = [...a];
                copy[i] = v;
                return copy;
              })
            }
            result={results ? results[i] : null}
            exampleEx={it.exampleEx}
            hintLevel={hintLevels[i] ?? 0}
            onHint={(lvl) => setHintLevels((h) => { const c = [...h]; c[i] = lvl; return c; })}
            locked={phase !== 'first' && !!results?.[i]?.ok}
          />
        </div>
      ))}
      <div className="flex">
        <button
          onClick={check}
          className="flex-1 rounded-full bg-[#0b1e3a] px-6 py-4 text-lg font-extrabold text-white"
        >
          {phase === 'done' ? 'Voltar ao mapa' : phase === 'first' ? 'Conferir revisão' : 'Corrigi — verificar os assinalados'}
        </button>
      </div>
      {results ? (
        <section className="rounded-[20px] border border-[#d7dee8] bg-white px-5 py-5 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <h3 className="font-display text-xl font-extrabold text-[#0b1e3a]">
            Revisão (1ª tentativa): {firstScore ?? score}/{items.length}{phase === 'done' ? ' · corrigida até 100%' : ''}
          </h3>
          <p className="mt-1 text-slate-700">
            {phase === 'done'
              ? 'Tudo certo e corrigido até 100% — intervalos conforme a 1ª tentativa.'
              : 'Corrija só os assinalados ✗ (os ✓ estão trancados). Os que errou na 1ª tentativa voltam amanhã, sem drama.'}
          </p>
        </section>
      ) : null}
    </section>
  );
}
