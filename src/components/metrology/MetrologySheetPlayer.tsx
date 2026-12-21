'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  SHEETS, generateSheet, generateShortSet, generateWorkedExample, makeSeed,
  checkAnswer, sheetScore, fmt,
  type MetrologyCheckResult,
} from '@/lib/metrology/sheets.mjs';
import { annotateSteps, errorKindCounts, recordQualifyingDay, timeTrend } from '@/lib/metrology/method.mjs';
import {
  METROLOGY_INTERVALS, loadMetrologyStore, saveMetrologyStore,
  metrologySheetState, metrologyPeekState, metrologyAddDays, metrologyToday,
  metrologyMarkToday, metrologyLogTelemetry,
} from '@/lib/metrology/progress';
import MetrologyExerciseCard from './MetrologyExerciseCard';
import MetrologyBrief from './MetrologyBrief';
import './metrology.css';

// Folha jogável — método Hangar refinado (20/dez/2026), porte do
// app revisável: brief da ferramenta antes dos exercícios; uma
// mudança por folha; exemplo resolvido anotado + ex.1 quase
// idêntico; ex.2 falta o último passo, ex.3 faltam os dois
// últimos (backward fading); ex.4–10 solo; escada de dicas
// pergunta→apontar o passo→exemplo paralelo→solução; verificar só
// assinala erro+tipo sem revelar resposta, corrige só os errados
// até 100% (solução de um item só após a 2ª falha nele), 1ª
// tentativa registrada à parte; domínio = 6/7 solo na 1ª tentativa
// em 2 dias diferentes, números novos; 2 falhas = recuar um
// padrão com conjunto curto; telemetria local por folha.
// mode 'sample': amostra pública sem conta — joga e corrige igual,
// mas não guarda progresso. mode 'short': conjunto curto de reforço
// (5 itens solo, não conta para domínio).
type Phase = 'first' | 'correction' | 'done';

export default function MetrologySheetPlayer({
  sheetId, mode = 'course', next = null,
  backHref = '/app/metrology', backLabel = '← Todas as folhas',
}: {
  sheetId: string;
  mode?: 'course' | 'sample' | 'short';
  next?: { id: string; title: string } | null;
  backHref?: string;
  backLabel?: string;
}) {
  const sheet = useMemo(() => SHEETS.find((s) => s.id === String(sheetId)), [sheetId]);
  const count = mode === 'short' ? 5 : 10;
  const [seed, setSeed] = useState<string | null>(null);
  const [answers, setAnswers] = useState<string[]>(Array(count).fill(''));
  const [results, setResults] = useState<MetrologyCheckResult[] | null>(null);
  const [firstScore, setFirstScore] = useState<{ guided: number; solo: number; total: number; qualifies: boolean } | null>(null);
  const [phase, setPhase] = useState<Phase>('first');
  const [hintLevels, setHintLevels] = useState<number[]>(Array(count).fill(0));
  const [resultMsg, setResultMsg] = useState<{ title: string; body: string } | null>(null);
  const [mastered, setMastered] = useState(false);
  const [needsConfirm, setNeedsConfirm] = useState(false);
  const [stepBackId, setStepBackId] = useState<string | null>(null);
  const resultRef = useRef<HTMLElement | null>(null);
  const startedAt = useRef<number>(Date.now());
  const corrFails = useRef<number[]>(Array(count).fill(0));

  useEffect(() => {
    setSeed(makeSeed(sheetId));
    setAnswers(Array(count).fill(''));
    setResults(null); setFirstScore(null); setPhase('first');
    setHintLevels(Array(count).fill(0)); setResultMsg(null); setStepBackId(null);
    startedAt.current = Date.now(); corrFails.current = Array(count).fill(0);
    if (mode === 'course') {
      const st = metrologyPeekState(loadMetrologyStore(), sheetId);
      setMastered(st.mastered);
      setNeedsConfirm(!st.mastered && st.qualifyingDays.length === 1);
    }
  }, [sheetId, mode, count]);

  const exs = useMemo(
    () => (sheet && seed ? (mode === 'short' ? generateShortSet(sheet, seed) : generateSheet(sheet, seed)) : []),
    [sheet, seed, mode],
  );
  const example = useMemo(
    () => (sheet && seed && mode !== 'short' ? generateWorkedExample(sheet, seed) : null),
    [sheet, seed, mode],
  );
  if (!sheet) return <p className="text-slate-600">Folha não encontrada.</p>;
  if (!seed) return <p className="text-slate-500">Preparando a folha…</p>;

  function newAttempt() {
    if (answers.some((a) => a.trim() !== '') && phase === 'first' &&
      !window.confirm('Gerar números novos apaga as respostas que você já digitou nesta folha. Continuar?')) return;
    setSeed(makeSeed(sheet!.id));
    setAnswers(Array(count).fill('')); setResults(null); setFirstScore(null);
    setPhase('first'); setHintLevels(Array(count).fill(0)); setResultMsg(null); setStepBackId(null);
    startedAt.current = Date.now(); corrFails.current = Array(count).fill(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function revealMsg(i: number, res: MetrologyCheckResult): MetrologyCheckResult {
    if (res.ok || corrFails.current[i] < 2) return res;
    const ex = exs[i];
    return {
      ...res,
      msg: `${res.msg} Solução: ${ex.steps.join(' ')} Resposta: ${fmt(ex.answer)} ${ex.unit}. Refaça no rascunho e digite — este acerto não conta solo.`,
    };
  }

  function markDailyDone() {
    if (mode === 'sample') return;
    const store = loadMetrologyStore();
    const pkg = store.daily[metrologyToday()];
    if (pkg) {
      const kinds = mode === 'short' ? ['short'] : ['new', 'confirm'];
      const item = pkg.items.find((it) => !it.done && kinds.includes(it.kind) && it.sheetId === sheet!.id);
      if (item) item.done = true;
    }
    saveMetrologyStore(store);
  }

  function check() {
    if (phase === 'done') { newAttempt(); return; }
    if (phase === 'first') {
      const res = exs.map((ex, i) => checkAnswer(ex, answers[i] || ''));
      const sc = sheetScore(res, hintLevels);
      const seconds = Math.round((Date.now() - startedAt.current) / 1000);
      setResults(res);
      if (mode === 'short') setFirstScore(null); else setFirstScore(sc);
      const allOk = res.every((r) => r.ok);
      const wrong = res.filter((r) => !r.ok).length;
      const correctionNote = allOk ? '' : ` Agora a correção: ${wrong} item(ns) assinalado(s) com o tipo de erro — sem a resposta. Corrija só a parte errada; a solução de um item só abre após a 2ª falha nele.`;
      let msg: { title: string; body: string };
      if (mode === 'sample') {
        const split = `Guiados ${sc.guided}/3 · Sozinho ${sc.solo}/7 (1ª tentativa)`;
        msg = sc.qualifies
          ? { title: `🎉 6/7 sozinho na 1ª tentativa — ${split}`, body: 'No curso, domínio é isto em 2 dias diferentes (hoje + confirmação outro dia, números novos) — é o que prova que ficou. Crie a conta grátis: o Nível 0 inteiro é grátis para registrados.' + correctionNote }
          : { title: `${split} — ${sc.solo >= 4 ? 'quase' : 'ainda não, sem drama'}`, body: 'O domínio pede 6 dos 7 sozinho na 1ª tentativa, em 2 dias diferentes — os guiados não mascaram, e acerto com a solução vista não conta solo.' + correctionNote };
      } else if (mode === 'short') {
        const store = loadMetrologyStore();
        metrologyMarkToday(store);
        metrologyLogTelemetry(store, {
          type: 'short', sheetId: sheet!.id, durationSec: seconds,
          firstTotal: res.filter((r) => r.ok).length,
          errorKinds: errorKindCounts(res),
          hintLevelsUsed: hintLevels.reduce((a, b) => a + b, 0),
        });
        saveMetrologyStore(store);
        msg = {
          title: `Conjunto curto (1ª tentativa): ${res.filter((r) => r.ok).length}/5`,
          body: 'Reforço no gargalo — não conta para domínio; prepara o próximo dia.' + correctionNote,
        };
      } else {
        const split = `Guiados ${sc.guided}/3 · Sozinho ${sc.solo}/7 (1ª tentativa)`;
        const store = loadMetrologyStore();
        const s = metrologySheetState(store, sheet!.id);
        const freshSeed = !s.seeds.includes(seed!);
        s.attempts++;
        s.best = Math.max(s.best, sc.total);
        s.bestSolo = Math.max(s.bestSolo, sc.solo);
        s.lastSolo = sc.solo;
        s.lastDate = metrologyToday();
        s.times = [...s.times, seconds].slice(-10);
        s.hintUses += hintLevels.reduce((a, b) => a + b, 0);
        for (const [k, v] of Object.entries(errorKindCounts(res))) {
          s.errorKinds[k] = (s.errorKinds[k] || 0) + v;
        }
        if (freshSeed) s.seeds.push(seed!);
        metrologyMarkToday(store);
        metrologyLogTelemetry(store, {
          type: 'sheet', sheetId: sheet!.id, seed, durationSec: seconds,
          firstTotal: sc.total, firstSolo: sc.solo,
          errorKinds: errorKindCounts(res),
          hintLevelsUsed: hintLevels.reduce((a, b) => a + b, 0),
        });
        if (sc.qualifies && freshSeed) {
          s.fails = 0;
          const rec = recordQualifyingDay(s.qualifyingDays, metrologyToday(), true, true);
          s.qualifyingDays = rec.days;
          if (rec.mastered || s.mastered) {
            s.mastered = true; setMastered(true); setNeedsConfirm(false);
            s.interval = Math.min(s.interval + 1, METROLOGY_INTERVALS.length);
            s.due = metrologyAddDays(metrologyToday(), METROLOGY_INTERVALS[s.interval - 1]);
            msg = { title: `🎉 Folha dominada — ${split}`, body: `Domínio confirmado: 6/7 sozinho na 1ª tentativa em 2 dias diferentes, números novos. Volta na revisão em ${METROLOGY_INTERVALS[s.interval - 1]} dia(s) (${s.due}).` + (next ? '' : ' Era a última folha do programa. Escada completa dominada.') + correctionNote };
          } else {
            s.due = metrologyAddDays(metrologyToday(), 1); setNeedsConfirm(true);
            msg = { title: `✅ 1º dia de domínio — ${split}`, body: 'Falta confirmar outro dia: amanhã (ou depois) esta folha volta com números novos; outro 6/7 sozinho na 1ª tentativa e está dominada. Pode seguir para a próxima folha — a confirmação entra no pacote de amanhã.' + correctionNote };
          }
        } else if (sc.qualifies) {
          msg = { title: `${split} — mas esta semente já foi vista`, body: 'Domínio só conta com números novos. Gere outra tentativa.' + correctionNote };
        } else {
          s.fails++;
          s.due = metrologyAddDays(metrologyToday(), 1);
          const idx = SHEETS.findIndex((x) => x.id === sheet!.id);
          if (s.fails >= 2 && idx > 0) {
            setStepBackId(SHEETS[idx - 1].id);
            msg = { title: `${split} — recuar um padrão`, body: `Duas tentativas sem qualificar: o passo estava grande. Recue um padrão — conjunto curto (5 itens) da Folha ${SHEETS[idx - 1].id} · ${SHEETS[idx - 1].title} — e volte amanhã. Corrige-se o caminho, não se força a folha.` + correctionNote };
          } else {
            msg = { title: `${split} — ${sc.solo >= 4 ? 'quase' : 'ainda não, sem drama'}`, body: 'Domínio = 6/7 sozinho na 1ª tentativa em 2 dias diferentes. A 1ª tentativa ficou registrada à parte; a correção até 100% é aprendizagem, não apaga o registro.' + correctionNote };
          }
        }
        saveMetrologyStore(store);
      }
      setPhase(allOk ? 'done' : 'correction');
      if (allOk) markDailyDone();
      setResultMsg(msg);
    } else {
      // correção: só os errados se mexem; 2ª falha num item revela a solução dele
      const res = exs.map((ex, i) => {
        if (results && results[i].ok) return results[i];
        const r = checkAnswer(ex, answers[i] || '');
        if (!r.ok) corrFails.current[i]++;
        return revealMsg(i, r);
      });
      const stillWrong = res.filter((r) => !r.ok).length;
      setResults(res);
      if (stillWrong === 0) {
        setPhase('done'); markDailyDone();
        setResultMsg({
          title: '✓ Folha corrigida até 100%',
          body: mode === 'short'
            ? 'Todos certos. Reforço fechado — volte à folha quando o pacote chamar.'
            : `Todos certos. A 1ª tentativa ficou registrada à parte (sozinho ${firstScore?.solo ?? '—'}/7) — é ela que conta para o domínio em 2 dias. Corrigir o próprio erro é onde o padrão fica.`,
        });
      } else {
        setResultMsg({
          title: `${stillWrong} ainda por corrigir`,
          body: 'Corrija só os assinalados ✗ (os ✓ estão trancados). A solução de um item abre após a 2ª falha nele — folha só fecha a 100%.',
        });
      }
    }
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
  }

  const wrongCount = results ? results.filter((r) => !r.ok).length : 0;
  const buttonLabel = phase === 'first' ? 'Verificar · Check'
    : phase === 'correction' ? `Corrigi — verificar os ${wrongCount} assinalados`
    : 'Nova tentativa (números novos)';
  const st = mode === 'course' ? metrologyPeekState(loadMetrologyStore(), sheet.id) : null;

  return (
    <div className="metrology-print-area space-y-4">
      <header>
        <Link href={backHref} className="metrology-no-print inline-block text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">{backLabel}</Link>
        <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
          {sheet.level} · Semente <b>{seed}</b>
          {mastered ? ' · ✓ dominada (2 dias)' : needsConfirm ? ' · ✅ 1º dia de domínio — confirmar outro dia' : ''}
          {mode === 'sample' ? ' · amostra grátis, sem conta' : ''}
          {mode === 'short' ? ' · conjunto curto de reforço' : ''}
        </p>
        <h1 className="mt-1 font-display text-2xl font-black tracking-tight text-[#0b1e3a] md:text-3xl">
          {mode === 'short' ? `Conjunto curto · Folha ${sheet.id} · ${sheet.title}` : `Folha ${sheet.id} · ${sheet.title}`}
        </h1>
        <p className="mt-2 text-slate-700">
          <b>A única mudança desta folha:</b> {sheet.change}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="rounded-full border border-[#d7dee8] bg-white px-3.5 py-1 text-sm"><b>{sheet.en}</b></span>
          {st && st.attempts > 0 ? (
            <span className="rounded-full border border-[#d7dee8] bg-white px-3.5 py-1 text-sm">
              tentativas: {st.attempts} · melhor solo 1ª tent.: {st.bestSolo}/7 · {timeTrend(st.times)}
            </span>
          ) : null}
        </div>
      </header>

      <section className="rounded-[20px] border border-[#d7dee8] bg-white px-5 py-3.5 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">Primeiro, a ideia · The idea first</span>
        <p className="mt-1 font-semibold text-slate-800">{sheet.idea}</p>
      </section>
      <section className="rounded-[20px] border border-[#d7dee8] bg-white px-5 py-3.5 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">Depois, a conta · Then the calculation</span>
        <p className="mt-1 font-display text-xl font-black text-[#0b1e3a] md:text-2xl">{sheet.formula}</p>
        <p className="mt-1 text-slate-700">{sheet.method}</p>
        <p className="mt-2 text-sm text-slate-500">
          Faça cada conta no rascunho e digite só a solução. Vírgula decimal e fração (3/8) são
          aceitas; unidade equivalente também. Travou? Suba a escada de ajuda aos poucos —
          pergunta, apontar o passo, exemplo paralelo, solução.
        </p>
      </section>

      {mode !== 'short' ? <MetrologyBrief sheet={sheet} /> : null}

      {example ? (
        <section className="rounded-[20px] border border-amber-200 bg-amber-50/60 px-5 py-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
            Exemplo resolvido · estude o movimento
          </span>
          <p className="mt-1 text-[17px] font-semibold text-slate-800">{example.prompt}</p>
          {example.svg ? (
            <div className="mt-2 overflow-x-auto rounded-xl border border-[#d7dee8] bg-white p-2.5 [&>svg]:mx-auto [&>svg]:h-auto [&>svg]:max-w-full" dangerouslySetInnerHTML={{ __html: example.svg }} />
          ) : null}
          <p className="mt-2 font-extrabold text-[#0b1e3a]">Resolução anotada — o porquê ao lado de cada passo:</p>
          <ol className="mt-1 list-decimal space-y-2 pl-5 text-slate-700">
            {annotateSteps(example, sheet).map((a, k) => (
              <li key={k}>
                {a.text}
                <small className="block text-slate-500">{a.why}</small>
              </li>
            ))}
          </ol>
          <p className="mt-2 text-sm text-slate-600">
            O ex. 1 é quase idêntico a este, só mudam os números. Tente inferir o caminho antes
            de abrir a resolução dele.
          </p>
        </section>
      ) : null}

      <div className="metrology-no-print flex flex-wrap gap-2.5">
        <button onClick={newAttempt} className="rounded-full border-2 border-[#d7dee8] bg-white px-5 py-2.5 font-extrabold text-slate-600">↻ Números novos</button>
        <button onClick={() => window.print()} className="rounded-full border-2 border-[#d7dee8] bg-white px-5 py-2.5 font-extrabold text-slate-600">🖨 Imprimir folha</button>
      </div>

      <div className="grid gap-3.5">
        {exs.map((ex, i) => (
          <MetrologyExerciseCard key={`${seed}-${i}`} sheet={sheet} ex={ex} i={i}
            mode={mode === 'short' ? 'short' : 'sheet'}
            seed={seed}
            value={answers[i]}
            onChange={(v) => setAnswers((a) => { const c = [...a]; c[i] = v; return c; })}
            result={results ? results[i] : null}
            hintLevel={hintLevels[i]}
            onHint={(lvl) => setHintLevels((h) => { const c = [...h]; c[i] = lvl; return c; })}
            locked={phase !== 'first' && !!results?.[i]?.ok}
          />
        ))}
      </div>

      <div className="metrology-no-print sticky bottom-3 z-10 flex items-center gap-3 rounded-full border border-[#d7dee8] bg-white/95 py-2 pl-5 pr-2 shadow-lg backdrop-blur">
        <span className="text-sm font-extrabold text-[#0b1e3a]">
          {firstScore
            ? `1ª tentativa: guiados ${firstScore.guided}/3 · sozinho ${firstScore.solo}/7${phase === 'done' ? ' · folha a 100%' : ` · ${wrongCount} p/ corrigir`}`
            : results && phase !== 'first'
              ? `${count - wrongCount}/${count} certos${phase === 'done' ? ' · corrigido até 100%' : ` · ${wrongCount} p/ corrigir`}`
              : `${answers.filter((a) => a.trim() !== '').length}/${count} respondidos`}
        </span>
        <span className="hidden h-2 flex-1 overflow-hidden rounded-full bg-[#e7e2d4] sm:block">
          <span className="block h-full rounded-full bg-amber-500 transition-all"
            style={{ width: `${(answers.filter((a) => a.trim() !== '').length / count) * 100}%` }} />
        </span>
        <button onClick={check} className="rounded-full bg-[#0b1e3a] px-6 py-3 text-base font-extrabold text-white">{buttonLabel}</button>
      </div>

      {resultMsg ? (
        <section ref={resultRef} className="metrology-no-print rounded-[20px] border border-[#d7dee8] bg-white px-5 py-5 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <h2 className="font-display text-xl font-extrabold text-[#0b1e3a]">{resultMsg.title}</h2>
          <p className="mt-1 text-slate-700">{resultMsg.body}</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {mode === 'course' && next && firstScore?.qualifies ? (
              <Link href={`/app/metrology/${next.id}`} className="rounded-full bg-[#0b1e3a] px-5 py-2.5 font-extrabold text-white">
                Próxima: Folha {next.id} · {next.title}
              </Link>
            ) : null}
            {mode === 'course' && stepBackId ? (
              <Link href={`/app/metrology/${stepBackId}?mode=short`} className="rounded-full bg-amber-500 px-5 py-2.5 font-extrabold text-[#0b1e3a] hover:bg-amber-400">
                Conjunto curto da Folha {stepBackId} (recuar um padrão)
              </Link>
            ) : null}
            {mode === 'short' ? (
              <Link href={`/app/metrology/${sheet.id}`} className="rounded-full bg-[#0b1e3a] px-5 py-2.5 font-extrabold text-white">
                Voltar à Folha {sheet.id}
              </Link>
            ) : null}
            {mode === 'sample' ? (
              <Link href="/auth/register?source=metrology_sample" className="rounded-full bg-amber-500 px-5 py-2.5 font-extrabold text-[#0b1e3a] hover:bg-amber-400">Criar conta grátis e continuar</Link>
            ) : null}
            <button onClick={newAttempt} className="rounded-full border-2 border-[#d7dee8] bg-white px-5 py-2.5 font-extrabold text-slate-600">↻ Repetir com números novos</button>
            <Link href={backHref} className="rounded-full border-2 border-[#d7dee8] bg-white px-5 py-2.5 font-extrabold text-slate-600">Mapa das folhas</Link>
          </div>
        </section>
      ) : null}
    </div>
  );
}
