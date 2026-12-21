'use client';
import { useEffect, useState } from 'react';
import {
  makeSeed, fetchMathItems, checkMathItems,
  type MathCheckResult, type MathItemView,
} from '@/lib/math/client';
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
// Desde 21/dez/2026 os exercícios da revisão são gerados e
// corrigidos NO SERVIDOR (/api/math/*) — o exercício de revisão é o
// índice 3 da folha gerada pela semente (auditoria de acessos, §2.3).
interface ReviewItem {
  sheetId: string;
  title: string;
  seed: string;
  ex: MathItemView;
}

export default function MathReview({
  unlockedIds,
  unlockedTitles,
  onDone,
}: {
  unlockedIds: string[];
  unlockedTitles: Record<string, string>;
  onDone?: () => void;
}) {
  const [dueCount, setDueCount] = useState(0);
  const [items, setItems] = useState<ReviewItem[] | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);
  const [results, setResults] = useState<MathCheckResult[] | null>(null);
  const [phase, setPhase] = useState<'first' | 'correction' | 'revealed' | 'done'>('first');
  const [hintLevels, setHintLevels] = useState<number[]>([]);
  const [firstScore, setFirstScore] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const store = loadMathStore();
    const unlocked = new Set(unlockedIds);
    setDueCount(
      unlockedIds.filter((id) => {
        const s = store.sheets[id];
        return unlocked.has(id) && s?.mastered && s.due && s.due <= mathToday();
      }).length,
    );
  }, [unlockedIds]);

  async function start() {
    if (busy) return;
    const store = loadMathStore();
    const unlocked = new Set(unlockedIds);
    const due = unlockedIds.filter((id) => {
      const s = store.sheets[id];
      return unlocked.has(id) && s?.mastered && s.due && s.due <= mathToday();
    });
    const pool = due.length
      ? due
      : unlockedIds.filter((id) => store.sheets[id]?.mastered);
    if (!pool.length) return;
    setBusy(true);
    try {
      const picks = pool.slice(0, 6).map((id) => ({ sheetId: id, seed: makeSeed(id), index: 3 }));
      const views = await fetchMathItems(picks);
      const next: ReviewItem[] = [];
      views.forEach((v, k) => {
        if (v) next.push({ sheetId: picks[k].sheetId, title: unlockedTitles[picks[k].sheetId] ?? v.title, seed: picks[k].seed, ex: v });
      });
      if (!next.length) return;
      setItems(next);
      setAnswers(Array(next.length).fill(''));
      setResults(null); setPhase('first'); setFirstScore(null);
      setHintLevels(Array(next.length).fill(0));
    } catch {
      // Sem servidor: a revisão não arranca; o mapa continua utilizável.
    } finally {
      setBusy(false);
    }
  }

  async function check() {
    if (!items || busy) return;
    if (phase === 'done') {
      setItems(null); setResults(null); onDone?.(); return;
    }
    setBusy(true);
    try {
      if (phase === 'first') {
        // 1ª tentativa manda no intervalo; verificar só assinala
        const res = await checkMathItems(items.map((it, i) => ({
          sheetId: it.sheetId, seed: it.seed, index: it.ex.index, answer: answers[i] || '',
        })));
        const store = loadMathStore();
        items.forEach((it, i) => {
          const s = mathSheetState(store, it.sheetId);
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
      const wrongIdx = items.map((_, i) => i).filter((i) => !(results && results[i].ok));
      const checked = await checkMathItems(wrongIdx.map((i) => ({
        sheetId: items[i].sheetId, seed: items[i].seed, index: items[i].ex.index,
        answer: answers[i] || '', reveal: phase === 'revealed',
      })));
      const res = items.map((_, i) => {
        const k = wrongIdx.indexOf(i);
        return k >= 0 ? checked[k] : results![i];
      });
      if (res.every((r) => r.ok)) {
        setResults(res); setPhase('done'); return;
      }
      if (phase === 'correction') {
        // 2ª falha: solução visível só nos que restam
        const stillIdx = items.map((_, i) => i).filter((i) => !res[i].ok);
        const revealedRes = await checkMathItems(stillIdx.map((i) => ({
          sheetId: items[i].sheetId, seed: items[i].seed, index: items[i].ex.index,
          answer: answers[i] || '', reveal: true,
        })));
        setResults(res.map((r, i) => {
          const k = stillIdx.indexOf(i);
          return k >= 0 ? revealedRes[k] : r;
        }));
        setPhase('revealed'); return;
      }
      setResults(res);
    } catch {
      // Falha de rede: resultados ficam como estavam; tentar outra vez.
    } finally {
      setBusy(false);
    }
  }

  if (!items) {
    if (!dueCount) return null;
    return (
      <button
        onClick={start}
        disabled={busy}
        className="rounded-full border-2 border-[#d7dee8] bg-white px-5 py-2.5 font-extrabold text-slate-600 disabled:opacity-60"
      >
        {busy ? 'A preparar a revisão…' : `Revisão de hoje (${dueCount})`}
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
            Folha {it.sheetId} · {it.title} · semente {it.seed}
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
            hintTarget={{ sheetId: it.sheetId, seed: it.seed, index: it.ex.index }}
            hintLevel={hintLevels[i] ?? 0}
            onHint={(lvl) => setHintLevels((h) => { const c = [...h]; c[i] = lvl; return c; })}
            locked={phase !== 'first' && !!results?.[i]?.ok}
          />
        </div>
      ))}
      <div className="flex">
        <button
          onClick={check}
          disabled={busy}
          className="flex-1 rounded-full bg-[#0b1e3a] px-6 py-4 text-lg font-extrabold text-white disabled:opacity-60"
        >
          {busy ? 'A verificar…' : phase === 'done' ? 'Voltar ao mapa' : phase === 'first' ? 'Conferir revisão' : 'Corrigi — verificar os assinalados'}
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
