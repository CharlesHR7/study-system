'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  SHEETS,
  generateSheet,
  makeSeed,
  checkAnswer,
  type MathCheckResult,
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
import './math.css';

// Folha jogável — porte fiel do app vanilla: ideia primeiro, depois a
// conta; 3 guiados com a mãozinha a sumir, 7 sozinho; rascunho à
// parte, aqui só a solução; gerador por semente (mesma semente =
// mesmos exercícios, para conferir a folha impressa); conferir com
// feedback por exercício; domínio 9/10 só com semente nova; revisão
// espaçada 1→3→7→14→30; imprimir A4.
// mode 'sample': amostra pública sem conta — joga e confere, mas não
// guarda progresso.
export default function MathSheetPlayer({
  sheetId,
  mode = 'course',
  next = null,
  backHref = '/app/math',
  backLabel = '← Todas as folhas',
}: {
  sheetId: string;
  mode?: 'course' | 'sample';
  next?: { id: string; title: string } | null;
  backHref?: string;
  backLabel?: string;
}) {
  const sheet = useMemo(() => SHEETS.find((s) => s.id === String(sheetId)), [sheetId]);
  const [seed, setSeed] = useState<string | null>(null);
  const [answers, setAnswers] = useState<string[]>(Array(10).fill(''));
  const [results, setResults] = useState<MathCheckResult[] | null>(null);
  const [resultMsg, setResultMsg] = useState<{ title: string; body: string } | null>(null);
  const [mastered, setMastered] = useState(false);
  const resultRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setSeed(makeSeed(sheetId));
    setAnswers(Array(10).fill(''));
    setResults(null);
    setResultMsg(null);
    if (mode === 'course') {
      const store = loadMathStore();
      setMastered(!!store.sheets[sheetId]?.mastered);
    }
  }, [sheetId, mode]);

  const exs = useMemo(
    () => (sheet && seed ? generateSheet(sheet, seed) : []),
    [sheet, seed],
  );

  if (!sheet) return <p className="text-slate-600">Folha não encontrada.</p>;
  if (!seed) return <p className="text-slate-500">A preparar a folha…</p>;

  function newAttempt() {
    setSeed(makeSeed(sheet!.id));
    setAnswers(Array(10).fill(''));
    setResults(null);
    setResultMsg(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function check() {
    if (results) {
      newAttempt();
      return;
    }
    const res = exs.map((ex, i) => checkAnswer(ex, answers[i] || ''));
    const score = res.filter((r) => r.ok).length;
    setResults(res);
    let msg: { title: string; body: string };
    if (mode === 'sample') {
      msg =
        score >= 9
          ? {
              title: `🎉 ${score}/10 — folha dominada`,
              body: 'É assim o curso inteiro: um padrão por folha, números novos a cada tentativa. Crie a conta grátis e continue — o Nível 0 inteiro é grátis para registados.',
            }
          : score >= 7
            ? {
                title: `${score}/10 — quase`,
                body: 'Sem drama: repete o mesmo padrão com números novos. O que se repete é o padrão, não as respostas.',
              }
            : {
                title: `${score}/10 — ainda não, sem drama`,
                body: 'Releia o passo a passo do ex. 1 com calma, refaça no rascunho e tente outra folha do mesmo padrão.',
              };
    } else {
      const store = loadMathStore();
      const s = mathSheetState(store, sheet!.id);
      const freshSeed = !s.seeds.includes(seed!);
      s.attempts++;
      s.best = Math.max(s.best, score);
      if (freshSeed) s.seeds.push(seed!);
      mathMarkToday(store);
      if (score >= 9 && freshSeed) {
        s.mastered = true;
        s.interval = Math.min(s.interval + 1, MATH_INTERVALS.length);
        s.due = mathAddDays(mathToday(), MATH_INTERVALS[s.interval - 1]);
        setMastered(true);
        msg = {
          title: `🎉 Folha dominada — ${score}/10`,
          body:
            `Padrão dominado com números novos. Volta na revisão em ${MATH_INTERVALS[s.interval - 1]} dia(s) (${s.due}).` +
            (next ? '' : ' Era a última folha do programa. Escada completa dominada.'),
        };
      } else if (score >= 9) {
        msg = {
          title: `${score}/10 — mas esta semente já foi vista`,
          body: 'Domínio só conta com números novos. Gere outra tentativa.',
        };
      } else if (score >= 7) {
        s.due = mathAddDays(mathToday(), 1);
        msg = {
          title: `${score}/10 — quase`,
          body: 'Sem drama: repete o mesmo padrão com números novos. O que se repete é o padrão, não as respostas.',
        };
      } else {
        s.due = mathAddDays(mathToday(), 1);
        msg = {
          title: `${score}/10 — ainda não, sem drama`,
          body: 'Releia o passo a passo do ex. 1 com calma, refaça no rascunho e tente outra folha do mesmo padrão.',
        };
      }
      saveMathStore(store);
    }
    setResultMsg(msg);
    setTimeout(
      () => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }),
      50,
    );
  }

  return (
    <div className="math-print-area space-y-4">
      <header>
        <Link href={backHref} className="math-no-print text-sm font-bold text-orange-700">
          {backLabel}
        </Link>
        <p className="mt-2 text-sm font-extrabold text-orange-700">
          {sheet.level} · Semente <b>{seed}</b>
          {mastered ? ' · ✓ dominada' : ''}
          {mode === 'sample' ? ' · amostra grátis, sem conta' : ''}
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-[#0c1f3f] md:text-4xl">
          Folha {sheet.id} · {sheet.title}
        </h1>
        <p className="mt-2 text-slate-700">
          <b>Hoje você sai capaz de:</b> {sheet.objective}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="rounded-full border border-[#d7dee8] bg-white px-3.5 py-1 text-sm">
            <b>{sheet.en}</b>
          </span>
        </div>
      </header>

      <section className="rounded-[18px] border border-amber-200 bg-amber-50/60 px-5 py-5">
        <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-orange-700">No hangar</span>
        <p className="mt-1 text-lg font-bold text-[#0c1f3f]">{sheet.scenario}</p>
      </section>
      <section className="rounded-[18px] border border-[#d7dee8] bg-white px-5 py-5 shadow-sm">
        <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-orange-700">Primeiro, a ideia</span>
        <p className="mt-1 text-lg text-slate-800">{sheet.idea}</p>
      </section>
      <section className="rounded-[18px] border border-[#d7dee8] bg-white px-5 py-5 shadow-sm">
        <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-orange-700">Depois, a conta</span>
        <p className="mt-1 text-2xl font-black text-[#0c1f3f] md:text-3xl">{sheet.formula}</p>
        <p className="mt-1 text-slate-700">{sheet.method}</p>
        <p className="mt-2 text-sm text-slate-500">
          Faça cada conta no seu rascunho e digite só a solução. Vírgula decimal e fração (3/8) são
          aceitas; unidade equivalente também.
        </p>
      </section>

      <div className="math-no-print flex flex-wrap gap-2.5">
        <button
          onClick={newAttempt}
          className="rounded-full border-2 border-[#d7dee8] bg-white px-5 py-2.5 font-extrabold text-slate-600"
        >
          ↻ Números novos
        </button>
        <button
          onClick={() => window.print()}
          className="rounded-full border-2 border-[#d7dee8] bg-white px-5 py-2.5 font-extrabold text-slate-600"
        >
          🖨 Imprimir folha
        </button>
      </div>

      <div className="grid gap-3.5">
        {exs.map((ex, i) => (
          <MathExerciseCard
            key={`${seed}-${i}`}
            ex={ex}
            i={i}
            mode="sheet"
            value={answers[i]}
            onChange={(v) =>
              setAnswers((a) => {
                const copy = [...a];
                copy[i] = v;
                return copy;
              })
            }
            result={results ? results[i] : null}
          />
        ))}
      </div>

      <div className="math-no-print flex">
        <button
          onClick={check}
          className="flex-1 rounded-full bg-[#0c1f3f] px-6 py-4 text-lg font-extrabold text-white"
        >
          {results ? 'Nova tentativa (números novos)' : 'Conferir'}
        </button>
      </div>

      {resultMsg ? (
        <section
          ref={resultRef}
          className="math-no-print rounded-[18px] border border-[#d7dee8] bg-white px-5 py-5 shadow-sm"
        >
          <h2 className="text-xl font-extrabold text-[#0c1f3f]">{resultMsg.title}</h2>
          <p className="mt-1 text-slate-700">{resultMsg.body}</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {mode === 'course' && next && results && results.filter((r) => r.ok).length >= 9 ? (
              <Link
                href={`/app/math/${next.id}`}
                className="rounded-full bg-[#0c1f3f] px-5 py-2.5 font-extrabold text-white"
              >
                Próxima: Folha {next.id} · {next.title}
              </Link>
            ) : null}
            {mode === 'sample' ? (
              <Link
                href="/auth/register?source=math_sample"
                className="rounded-full bg-orange-500 px-5 py-2.5 font-extrabold text-white"
              >
                Criar conta grátis e continuar
              </Link>
            ) : null}
            <button
              onClick={newAttempt}
              className="rounded-full border-2 border-[#d7dee8] bg-white px-5 py-2.5 font-extrabold text-slate-600"
            >
              ↻ Repetir com números novos
            </button>
            <Link
              href={backHref}
              className="rounded-full border-2 border-[#d7dee8] bg-white px-5 py-2.5 font-extrabold text-slate-600"
            >
              Mapa das folhas
            </Link>
          </div>
        </section>
      ) : null}
    </div>
  );
}
