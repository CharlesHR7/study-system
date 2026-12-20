'use client';
import { useEffect, useState } from 'react';
import {
  SHEETS,
  generateReview,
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
      return { sheet: sh, seed, ex: generateReview(sh, seed) };
    });
    setItems(next);
    setAnswers(Array(next.length).fill(''));
    setResults(null);
  }

  function check() {
    if (!items) return;
    if (results) {
      setItems(null);
      setResults(null);
      onDone?.();
      return;
    }
    const res = items.map((it, i) => checkAnswer(it.ex, answers[i] || ''));
    const store = loadMathStore();
    items.forEach((it, i) => {
      const s = mathSheetState(store, it.sheet.id);
      if (res[i].ok) {
        s.interval = Math.min(s.interval + 1, MATH_INTERVALS.length);
        s.due = mathAddDays(mathToday(), MATH_INTERVALS[s.interval - 1]);
      } else {
        s.interval = 1;
        s.due = mathAddDays(mathToday(), 1);
      }
    });
    mathMarkToday(store);
    saveMathStore(store);
    setResults(res);
    setDueCount(0);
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
        <p className="text-sm font-extrabold text-orange-700">Revisão espaçada · 1→3→7→14→30 dias</p>
        <h2 className="mt-1 text-2xl font-extrabold text-[#0c1f3f]">Revisão de hoje</h2>
        <p className="mt-1 text-slate-700">
          Um exercício novo de cada padrão devido. Acertou, o intervalo cresce; errou, volta amanhã.
        </p>
      </header>
      {items.map((it, i) => (
        <div key={it.seed} className="space-y-1.5">
          <p className="font-extrabold text-orange-700">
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
          />
        </div>
      ))}
      <div className="flex">
        <button
          onClick={check}
          className="flex-1 rounded-full bg-[#0c1f3f] px-6 py-4 text-lg font-extrabold text-white"
        >
          {results ? 'Voltar ao mapa' : 'Conferir revisão'}
        </button>
      </div>
      {results ? (
        <section className="rounded-[18px] border border-[#d7dee8] bg-white px-5 py-5 shadow-sm">
          <h3 className="text-xl font-extrabold text-[#0c1f3f]">
            Revisão: {score}/{items.length}
          </h3>
          <p className="mt-1 text-slate-700">
            {score === items.length
              ? 'Tudo certo — intervalos crescem.'
              : 'Os que você errou voltam amanhã, sem drama.'}
          </p>
        </section>
      ) : null}
    </section>
  );
}
