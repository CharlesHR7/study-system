'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  SHEETS,
  generateSheet,
  makeSeed,
  checkAnswer,
  sheetScore,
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
// feedback por exercício (unidade/sinal/conversão/operação);
// domínio = 6/7 sozinho (guiados não mascaram), só com semente nova; revisão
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
    // Aviso: números novos apagam as respostas digitadas.
    if (
      answers.some((a) => a.trim() !== '') &&
      !window.confirm(
        'Gerar números novos apaga as respostas que você já digitou nesta folha. Continuar?',
      )
    )
      return;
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
    const sc = sheetScore(res);
    const score = sc.total;
    const split = `Guiados ${sc.guided}/3 · Sozinho ${sc.solo}/7`;
    setResults(res);
    let msg: { title: string; body: string };
    if (mode === 'sample') {
      msg = sc.mastered
        ? {
            title: `🎉 Folha dominada — ${split}`,
            body: 'Domínio conta pelo sozinho: pelo menos 6 dos 7 sem ajuda. É assim o curso inteiro: um padrão por folha, números novos a cada tentativa. Crie a conta grátis e continue — o Nível 0 inteiro é grátis para registados.',
          }
        : sc.solo >= 4
          ? {
              title: `${split} — quase`,
              body: 'O domínio pede 6 dos 7 sozinho — os guiados são aprendizagem, não contam para mascarar. Sem drama: repete o mesmo padrão com números novos.',
            }
          : {
              title: `${split} — ainda não, sem drama`,
              body: 'Releia o passo a passo do ex. 1 com calma, refaça no rascunho e tente outra folha do mesmo padrão. O domínio pede 6 dos 7 sozinho.',
            };
    } else {
      const store = loadMathStore();
      const s = mathSheetState(store, sheet!.id);
      const freshSeed = !s.seeds.includes(seed!);
      s.attempts++;
      s.best = Math.max(s.best, score);
      s.bestSolo = Math.max(s.bestSolo ?? 0, sc.solo);
      s.lastSolo = sc.solo;
      if (freshSeed) s.seeds.push(seed!);
      mathMarkToday(store);
      if (sc.mastered && freshSeed) {
        s.mastered = true;
        s.interval = Math.min(s.interval + 1, MATH_INTERVALS.length);
        s.due = mathAddDays(mathToday(), MATH_INTERVALS[s.interval - 1]);
        setMastered(true);
        msg = {
          title: `🎉 Folha dominada — ${split}`,
          body:
            `Domínio pelo sozinho (6/7 ou mais), com números novos. Volta na revisão em ${MATH_INTERVALS[s.interval - 1]} dia(s) (${s.due}).` +
            (next ? '' : ' Era a última folha do programa. Escada completa dominada.'),
        };
      } else if (sc.mastered) {
        msg = {
          title: `${split} — mas esta semente já foi vista`,
          body: 'Domínio só conta com números novos. Gere outra tentativa.',
        };
      } else if (sc.solo >= 4) {
        s.due = mathAddDays(mathToday(), 1);
        msg = {
          title: `${split} — quase`,
          body: 'O domínio pede 6 dos 7 sozinho — os guiados não mascaram. Repete o mesmo padrão com números novos; o que se repete é o padrão, não as respostas.',
        };
      } else {
        s.due = mathAddDays(mathToday(), 1);
        msg = {
          title: `${split} — ainda não, sem drama`,
          body: 'Releia o passo a passo do ex. 1 com calma, refaça no rascunho e tente outra folha do mesmo padrão. O domínio pede 6 dos 7 sozinho.',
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
        <h1 className="mt-1 text-2xl font-extrabold text-[#0c1f3f] md:text-3xl">
          Folha {sheet.id} · {sheet.title}
        </h1>
        <p className="mt-2 text-slate-700">
          <b>Hoje você sai capaz de</b> <span className="text-slate-500">(today you will be able to)</span><b>:</b> {sheet.objective}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="rounded-full border border-[#d7dee8] bg-white px-3.5 py-1 text-sm">
            <b>{sheet.en}</b>
          </span>
        </div>
      </header>

      <section className="rounded-[18px] border border-amber-200 bg-amber-50/60 px-5 py-3.5">
        <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-orange-700">No hangar · In the hangar</span>
        <p className="mt-1 font-bold text-[#0c1f3f]">{sheet.scenario}</p>
      </section>
      <section className="rounded-[18px] border border-[#d7dee8] bg-white px-5 py-3.5 shadow-sm">
        <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-orange-700">Primeiro, a ideia · The idea first</span>
        <div className="mt-1 space-y-1 text-slate-800">
          {sheet.idea
            .split(/(?<=[.!?])\s+(?=[A-ZÀ-Ú0-9(])/)
            .map((frase, k) => (
              <p key={k}>{frase}</p>
            ))}
        </div>
      </section>
      <section className="rounded-[18px] border border-[#d7dee8] bg-white px-5 py-3.5 shadow-sm">
        <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-orange-700">Depois, a conta · Then the calculation</span>
        <p className="mt-1 text-xl font-black text-[#0c1f3f] md:text-2xl">{sheet.formula}</p>
        <ol className="mt-1 list-decimal space-y-1.5 pl-5 text-slate-700">
          {sheet.method
            .split(/(?<=[.!?])\s+(?=[A-ZÀ-Ú0-9(])/)
            .map((frase, k) => (
              <li key={k}>{frase}</li>
            ))}
        </ol>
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

      <div className="math-no-print sticky bottom-3 z-10 flex items-center gap-3 rounded-full border border-[#d7dee8] bg-white/95 py-2 pl-5 pr-2 shadow-lg backdrop-blur">
        <span className="text-sm font-extrabold text-[#0c1f3f]">
          {results
            ? `Guiados ${sheetScore(results).guided}/3 · Sozinho ${sheetScore(results).solo}/7`
            : `${answers.filter((a) => a.trim() !== '').length}/10 respondidos`}
        </span>
        <span className="hidden h-2 flex-1 overflow-hidden rounded-full bg-slate-100 sm:block">
          <span
            className="block h-full rounded-full bg-orange-500 transition-all"
            style={{
              width: `${(answers.filter((a) => a.trim() !== '').length / 10) * 100}%`,
            }}
          />
        </span>
        <button
          onClick={check}
          className="rounded-full bg-[#0c1f3f] px-6 py-3 text-base font-extrabold text-white"
        >
          {results ? 'Nova tentativa (números novos)' : 'Verificar · Check'}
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
            {mode === 'course' && next && results && sheetScore(results).mastered ? (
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
