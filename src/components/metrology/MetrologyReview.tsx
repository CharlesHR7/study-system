'use client';
import { useEffect, useState } from 'react';
import {
  makeSeed, fetchMetrologyItems, checkMetrologyItems,
  type MetrologyCheckResult, type MetrologyItemView,
} from '@/lib/metrology/client';
import { errorKindCounts } from '@/lib/metrology/method.mjs';
import {
  METROLOGY_INTERVALS, loadMetrologyStore, saveMetrologyStore,
  metrologySheetState, metrologyPeekState, metrologyAddDays, metrologyToday,
  metrologyMarkToday, metrologyLogTelemetry,
} from '@/lib/metrology/progress';
import MetrologyExerciseCard from './MetrologyExerciseCard';

// Revisão espaçada — porte do revisável: um exercício novo de cada
// padrão devido (máx. 6); acertou sozinho na 1ª tentativa, o
// intervalo cresce (1→3→7→14→30); errou, volta amanhã. Correção
// até 100% depois, solução só após a 2ª falha no item.
// Desde 21/dez/2026 os exercícios da revisão são gerados e
// corrigidos NO SERVIDOR (/api/metrology/*) — o exercício de
// revisão é o índice 3 da folha gerada pela semente (auditoria, §2.3).
interface ReviewItem {
  sheetId: string;
  title: string;
  seed: string;
  ex: MetrologyItemView;
}

export default function MetrologyReview({
  unlockedIds,
  unlockedTitles,
  sheetIds,
  onDone,
  autoStart = false,
}: {
  unlockedIds: string[];
  unlockedTitles: Record<string, string>;
  sheetIds?: string[];
  onDone?: () => void;
  autoStart?: boolean;
}) {
  const [dueCount, setDueCount] = useState(0);
  const [items, setItems] = useState<ReviewItem[] | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);
  const [results, setResults] = useState<MetrologyCheckResult[] | null>(null);
  const [phase, setPhase] = useState<'first' | 'correction' | 'done'>('first');
  const [hintLevels, setHintLevels] = useState<number[]>([]);
  const [firstScore, setFirstScore] = useState<number | null>(null);
  const [corrFails, setCorrFails] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const store = loadMetrologyStore();
    const unlocked = new Set(unlockedIds);
    setDueCount(
      unlockedIds.filter((id) => {
        const s = metrologyPeekState(store, id);
        return unlocked.has(id) && s.mastered && s.due && s.due <= metrologyToday();
      }).length,
    );
    if (autoStart) void start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unlockedIds.join(',')]);

  async function start() {
    if (busy) return;
    const store = loadMetrologyStore();
    const unlocked = new Set(unlockedIds);
    const wanted = sheetIds && sheetIds.length
      ? sheetIds.filter((id) => unlocked.has(id))
      : unlockedIds.filter((id) => {
          const s = metrologyPeekState(store, id);
          return unlocked.has(id) && s.mastered && s.due && s.due <= metrologyToday();
        });
    const pool = wanted.length
      ? wanted
      : unlockedIds.filter((id) => metrologyPeekState(store, id).mastered);
    if (!pool.length) return;
    setBusy(true);
    try {
      const picks = pool.slice(0, 6).map((id) => ({ sheetId: id, seed: makeSeed(id), index: 3 }));
      const views = await fetchMetrologyItems(picks);
      const next: ReviewItem[] = [];
      views.forEach((v, k) => {
        if (v) next.push({ sheetId: picks[k].sheetId, title: unlockedTitles[picks[k].sheetId] ?? v.title, seed: picks[k].seed, ex: v });
      });
      if (!next.length) return;
      setItems(next);
      setAnswers(Array(next.length).fill(''));
      setResults(null); setPhase('first'); setFirstScore(null);
      setHintLevels(Array(next.length).fill(0));
      setCorrFails(Array(next.length).fill(0));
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
        const res = await checkMetrologyItems(items.map((it, i) => ({
          sheetId: it.sheetId, seed: it.seed, index: it.ex.index, answer: answers[i] || '',
        })));
        const store = loadMetrologyStore();
        items.forEach((it, i) => {
          const s = metrologySheetState(store, it.sheetId);
          const soloOk = res[i].ok && (hintLevels[i] ?? 0) < 4;
          if (soloOk) {
            s.interval = Math.min(s.interval + 1, METROLOGY_INTERVALS.length);
            s.due = metrologyAddDays(metrologyToday(), METROLOGY_INTERVALS[s.interval - 1]);
          } else {
            s.interval = 1;
            s.due = metrologyAddDays(metrologyToday(), 1);
          }
          metrologyLogTelemetry(store, {
            type: 'review', sheetId: it.sheetId,
            firstTotal: res[i].ok ? 1 : 0,
            errorKinds: errorKindCounts([res[i]]),
            hintLevelsUsed: hintLevels[i] ?? 0,
          });
        });
        metrologyMarkToday(store);
        const pkg = store.daily[metrologyToday()];
        if (pkg) {
          const item = pkg.items.find((it) => !it.done && it.kind === 'review');
          if (item) item.done = true;
        }
        saveMetrologyStore(store);
        setResults(res);
        setFirstScore(res.filter((r) => r.ok).length);
        setPhase(res.every((r) => r.ok) ? 'done' : 'correction');
        setDueCount(0);
        return;
      }
      const fails = [...corrFails];
      const wrongIdx = items.map((_, i) => i).filter((i) => !(results && results[i].ok));
      const checked = await checkMetrologyItems(wrongIdx.map((i) => ({
        sheetId: items[i].sheetId, seed: items[i].seed, index: items[i].ex.index,
        answer: answers[i] || '',
        reveal: (fails[i] + 1 >= 2 ? 'review' : undefined) as 'review' | undefined,
      })));
      const res = items.map((_, i) => {
        const k = wrongIdx.indexOf(i);
        if (k < 0) return results![i];
        const r = checked[k];
        if (!r.ok) fails[i]++;
        return r;
      });
      setCorrFails(fails);
      setResults(res);
      if (res.every((r) => r.ok)) setPhase('done');
    } catch {
      // Falha de rede: resultados ficam como estavam; tentar outra vez.
    } finally {
      setBusy(false);
    }
  }

  if (!items) {
    if (!dueCount && !autoStart) return null;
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
          Um exercício novo de cada padrão devido. A 1ª tentativa manda: acertou sozinho, o
          intervalo cresce; errou, volta amanhã. Depois corrija só os assinalados até 100% — a
          solução só aparece após a 2ª falha no item.
        </p>
      </header>
      {items.map((it, i) => (
        <div key={it.seed} className="space-y-1.5">
          <p className="font-extrabold text-[#b45309]">
            Folha {it.sheetId} · {it.title} · semente {it.seed}
          </p>
          <MetrologyExerciseCard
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
