'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  makeSeed, fetchMathSheet, checkMathItems, sheetScore,
  type MathCheckResult, type MathSheetPayload,
} from '@/lib/math/client';
import {
  MATH_INTERVALS, loadMathStore, saveMathStore, mathSheetState,
  mathAddDays, mathToday, mathMarkToday, mathRecordTelemetry, mathMasteryDays,
} from '@/lib/math/progress';
import MathExerciseCard from './MathExerciseCard';
import './math.css';

// Folha jogável — método Hangar refinado (20/dez/2026): uma mudança
// por folha; ex.1 exemplo anotado, ex.2 falta o último passo, ex.3
// faltam os dois últimos, ex.4–10 solo; escada de ajuda
// pergunta→exemplo→paralelo→solução; verificar só assinala os erros,
// o aluno corrige só os errados até 100% (solução só após a 2ª falha),
// 1ª tentativa registrada à parte; domínio = 6/7 solo na 1ª tentativa
// em 2 dias diferentes; telemetria local por folha.
// mode 'sample': amostra pública sem conta — joga e corrige igual,
// mas não guarda progresso.
// Desde 21/dez/2026 a folha é gerada e corrigida NO SERVIDOR
// (/api/math/*): o curso deixou de viajar nos bundles de cliente
// (auditoria de acessos, §2.3). A experiência é a mesma.
type Phase = 'first' | 'correction' | 'revealed' | 'done';

export default function MathSheetPlayer({
  sheetId, mode = 'course', next = null,
  backHref = '/app/math', backLabel = '← Todas as folhas',
}: {
  sheetId: string; mode?: 'course' | 'sample';
  next?: { id: string; title: string } | null;
  backHref?: string; backLabel?: string;
}) {
  const [payload, setPayload] = useState<MathSheetPayload | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [seed, setSeed] = useState<string | null>(null);
  const [answers, setAnswers] = useState<string[]>(Array(10).fill(''));
  const [results, setResults] = useState<MathCheckResult[] | null>(null);
  const [firstScore, setFirstScore] = useState<{ guided: number; solo: number; mastered: boolean } | null>(null);
  const [phase, setPhase] = useState<Phase>('first');
  const [hintLevels, setHintLevels] = useState<number[]>(Array(10).fill(0));
  const [resultMsg, setResultMsg] = useState<{ title: string; body: string } | null>(null);
  const [mastered, setMastered] = useState(false);
  const [needsConfirm, setNeedsConfirm] = useState(false);
  const [lastTelemetry, setLastTelemetry] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const resultRef = useRef<HTMLElement | null>(null);
  const startedAt = useRef<number>(Date.now());
  const corrections = useRef(0);

  useEffect(() => {
    setSeed(makeSeed(sheetId));
    setPayload(null); setLoadError(false);
    setAnswers(Array(10).fill(''));
    setResults(null); setFirstScore(null); setPhase('first');
    setHintLevels(Array(10).fill(0)); setResultMsg(null);
    startedAt.current = Date.now(); corrections.current = 0;
    if (mode === 'course') {
      const st = loadMathStore().sheets[sheetId];
      setMastered(!!st?.mastered);
      setNeedsConfirm(!!st && !st.mastered && mathMasteryDays(st).length === 1);
      const t = st?.telemetry?.[st.telemetry.length - 1];
      setLastTelemetry(t ? `Última vez: 1ª tentativa sozinho ${t.firstSolo}/7 · ${Math.max(1, Math.round(t.seconds / 60))} min · ${Object.values(t.errorsByKind).reduce((a, b) => a + b, 0)} erro(s) · ${t.hintsUsed} dica(s)` : null);
    }
  }, [sheetId, mode]);

  useEffect(() => {
    if (!seed) return;
    let alive = true;
    fetchMathSheet(sheetId, seed)
      .then((p) => { if (alive) setPayload(p); })
      .catch(() => { if (alive) setLoadError(true); });
    return () => { alive = false; };
  }, [sheetId, seed]);

  const sheet = payload?.sheet ?? null;
  const seq = payload?.sequence ?? null;
  const exs = payload?.exercises ?? [];
  if (loadError) return <p className="text-slate-600">Não foi possível carregar a folha. Recarregue a página.</p>;
  if (!seed || !payload || !sheet) return <p className="text-slate-500">Preparando a folha…</p>;

  function newAttempt() {
    if (answers.some((a) => a.trim() !== '') && phase === 'first' &&
      !window.confirm('Gerar números novos apaga as respostas que você já digitou nesta folha. Continuar?')) return;
    setSeed(makeSeed(sheet!.id));
    setPayload(null);
    setAnswers(Array(10).fill('')); setResults(null); setFirstScore(null);
    setPhase('first'); setHintLevels(Array(10).fill(0)); setResultMsg(null);
    startedAt.current = Date.now(); corrections.current = 0;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function markCorrectedTo100() {
    if (mode !== 'course') return;
    const store = loadMathStore();
    const s = mathSheetState(store, sheet!.id);
    const t = s.telemetry?.[s.telemetry.length - 1];
    if (t && t.seed === seed) { t.correctedTo100 = true; t.corrections = corrections.current; }
    if (store.daily?.date === mathToday() && store.daily.newSheetId === sheet!.id) store.daily.doneNew = true;
    saveMathStore(store);
  }

  async function check() {
    if (checking || !seed) return;
    if (phase === 'done') { newAttempt(); return; }
    setChecking(true);
    try {
      if (phase === 'first') {
        const res = await checkMathItems(exs.map((ex, i) => ({
          sheetId: sheet!.id, seed, index: ex.index, answer: answers[i] || '',
        })));
        const sc = sheetScore(res, hintLevels);
        const split = `Guiados ${sc.guided}/3 · Sozinho ${sc.solo}/7 (1ª tentativa)`;
        const allOk = res.every((r) => r.ok);
        const seconds = Math.round((Date.now() - startedAt.current) / 1000);
        const errorsByKind: Record<string, number> = {};
        res.filter((r) => !r.ok).forEach((r) => { errorsByKind[r.kind] = (errorsByKind[r.kind] || 0) + 1; });
        setResults(res); setFirstScore(sc);
        let msg: { title: string; body: string };
        const correctionNote = allOk ? '' : ' Agora corrija só os exercícios assinalados ✗ — os ✓ estão trancados. A solução só aparece se falhar outra vez.';
        if (mode === 'sample') {
          msg = sc.mastered
            ? { title: `🎉 6/7 sozinho na 1ª tentativa — ${split}`, body: 'No curso, domínio é isto em 2 dias diferentes (hoje + confirmação outro dia, números novos) — é o que prova que ficou. A amostra da casa é a demo pública; o curso completo abre com o passe.' + correctionNote }
            : { title: `${split} — ${sc.solo >= 4 ? 'quase' : 'ainda não, sem drama'}`, body: 'O domínio pede 6 dos 7 sozinho na 1ª tentativa, em 2 dias diferentes — os guiados não mascaram, e acerto com a solução vista não conta solo.' + correctionNote };
        } else {
          const store = loadMathStore();
          const s = mathSheetState(store, sheet!.id);
          const freshSeed = !s.seeds.includes(seed!);
          s.attempts++; s.best = Math.max(s.best, sc.total);
          s.bestSolo = Math.max(s.bestSolo ?? 0, sc.solo); s.lastSolo = sc.solo;
          s.firstAttemptSolo = sc.solo; s.firstAttemptDate = mathToday();
          if (freshSeed) s.seeds.push(seed!);
          mathMarkToday(store);
          mathRecordTelemetry(s, {
            date: mathToday(), seed: seed!, seconds,
            firstGuided: sc.guided, firstSolo: sc.solo, errorsByKind,
            hintsUsed: hintLevels.reduce((a, b) => a + b, 0),
            hintMax: Math.max(...hintLevels), corrections: 0, correctedTo100: allOk,
          });
          if (store.daily?.date === mathToday() && store.daily.newSheetId === sheet!.id && allOk) store.daily.doneNew = true;
          if (sc.mastered && freshSeed) {
            const days = [...new Set([...(s.masteryDays || []), mathToday()])];
            s.masteryDays = days;
            if (days.length >= 2 || s.mastered) {
              s.mastered = true; setMastered(true); setNeedsConfirm(false);
              s.interval = Math.min(s.interval + 1, MATH_INTERVALS.length);
              s.due = mathAddDays(mathToday(), MATH_INTERVALS[s.interval - 1]);
              msg = { title: `🎉 Folha dominada — ${split}`, body: `Domínio confirmado: 6/7 sozinho na 1ª tentativa em 2 dias diferentes, números novos. Volta na revisão em ${MATH_INTERVALS[s.interval - 1]} dia(s) (${s.due}).` + (next ? '' : ' Era a última folha do programa. Escada completa dominada.') + correctionNote };
            } else {
              s.due = mathAddDays(mathToday(), 1); setNeedsConfirm(true);
              msg = { title: `✅ 1º dia de domínio — ${split}`, body: 'Falta confirmar outro dia: amanhã (ou depois) esta folha volta com números novos; outro 6/7 sozinho na 1ª tentativa e está dominada. Pode seguir para a próxima folha — a confirmação entra no pacote de amanhã.' + correctionNote };
            }
          } else if (sc.mastered) {
            msg = { title: `${split} — mas esta semente já foi vista`, body: 'Domínio só conta com números novos. Gere outra tentativa.' + correctionNote };
          } else {
            s.due = mathAddDays(mathToday(), 1);
            msg = { title: `${split} — ${sc.solo >= 4 ? 'quase' : 'ainda não, sem drama'}`, body: 'Domínio = 6/7 sozinho na 1ª tentativa em 2 dias diferentes. A 1ª tentativa ficou registrada à parte; a correção até 100% é aprendizagem, não apaga o registro.' + correctionNote };
          }
          saveMathStore(store);
        }
        setPhase(allOk ? 'done' : 'correction');
        setResultMsg(msg);
      } else {
        // correção: só os errados se mexem; 2ª falha revela a solução
        corrections.current++;
        const wrongIdx = exs.map((_, i) => i).filter((i) => !(results && results[i].ok));
        const checked = await checkMathItems(wrongIdx.map((i) => ({
          sheetId: sheet!.id, seed, index: exs[i].index, answer: answers[i] || '',
          reveal: phase === 'revealed',
        })));
        const res = exs.map((_, i) => {
          const k = wrongIdx.indexOf(i);
          return k >= 0 ? checked[k] : results![i];
        });
        const stillWrong = res.filter((r) => !r.ok).length;
        if (stillWrong === 0) {
          setResults(res); setPhase('done'); markCorrectedTo100();
          setResultMsg({
            title: '✓ Folha corrigida até 100%',
            body: `Todos certos. A 1ª tentativa ficou registrada à parte (sozinho ${firstScore?.solo ?? '—'}/7) — é ela que conta para o domínio em 2 dias. Corrigir o próprio erro é onde o padrão fica.`,
          });
        } else if (phase === 'correction') {
          // 2ª falha nos que restam: agora sim, solução visível neles
          const stillIdx = exs.map((_, i) => i).filter((i) => !res[i].ok);
          const revealedRes = await checkMathItems(stillIdx.map((i) => ({
            sheetId: sheet!.id, seed, index: exs[i].index, answer: answers[i] || '', reveal: true,
          })));
          const revealed = res.map((r, i) => {
            const k = stillIdx.indexOf(i);
            return k >= 0 ? revealedRes[k] : r;
          });
          setResults(revealed); setPhase('revealed');
          setResultMsg({
            title: `${stillWrong} ainda por corrigir — solução agora visível neles`,
            body: 'Leia a solução, refaça no rascunho com as suas mãos e digite até ficar 100%. Ver a solução é o último degrau: esse acerto não conta solo, mas fechar a folha certo conta aprendizagem.',
          });
        } else {
          setResults(res);
          setResultMsg({
            title: `${stillWrong} ainda por corrigir`,
            body: 'A solução está visível nos assinalados. Refaça no rascunho e digite — folha só fecha a 100%.',
          });
        }
      }
    } catch {
      setResultMsg({
        title: 'Não foi possível verificar agora',
        body: 'A correção acontece no servidor e o pedido falhou. As suas respostas ficam nesta página — tente verificar outra vez.',
      });
    } finally {
      setChecking(false);
    }
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
  }

  const wrongCount = results ? results.filter((r) => !r.ok).length : 0;
  const buttonLabel = checking ? 'A verificar…'
    : phase === 'first' ? 'Verificar · Check'
    : phase === 'correction' ? `Corrigi — verificar os ${wrongCount} assinalados`
    : phase === 'revealed' ? 'Verificar correção até 100%'
    : 'Nova tentativa (números novos)';

  return (
    <div className="math-print-area space-y-4">
      <header>
        <Link href={backHref} className="math-no-print inline-block text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">{backLabel}</Link>
        <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
          {sheet.level} · Semente <b>{seed}</b>
          {mastered ? ' · ✓ dominada (2 dias)' : needsConfirm ? ' · ✅ 1º dia de domínio — confirmar outro dia' : ''}
          {mode === 'sample' ? ' · demo' : ''}
        </p>
        <h1 className="mt-1 font-display text-2xl font-black tracking-tight text-[#0b1e3a] md:text-3xl">Folha {sheet.id} · {sheet.title}</h1>
        <p className="mt-2 text-slate-700">
          <b>Hoje você sai capaz de</b> <span className="text-slate-500">(today you will be able to)</span><b>:</b> {sheet.objective}
        </p>
        {seq ? (
          <p className="mt-2 rounded-xl border border-[#d7dee8] bg-slate-50 px-4 py-2.5 text-sm font-semibold text-[#0b1e3a]">
            🪜 {seq.label}
          </p>
        ) : null}
        {lastTelemetry && mode === 'course' ? <p className="mt-1.5 text-sm text-slate-500">{lastTelemetry}</p> : null}
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="rounded-full border border-[#d7dee8] bg-white px-3.5 py-1 text-sm"><b>{sheet.en}</b></span>
          <span className="rounded-full border border-[#d7dee8] bg-white px-3.5 py-1 text-sm">Pacote do dia: esta folha ≈ 12 min</span>
        </div>
      </header>

      <section className="rounded-[20px] border border-amber-200 bg-amber-50/60 px-5 py-3.5">
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">No hangar · In the hangar</span>
        <p className="mt-1 font-bold text-[#0b1e3a]">{sheet.scenario}</p>
      </section>
      <section className="rounded-[20px] border border-[#d7dee8] bg-white px-5 py-3.5 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">Primeiro, a ideia · The idea first</span>
        <div className="mt-1 space-y-1 text-slate-800">
          {sheet.idea.split(/(?<=[.!?])\s+(?=[A-ZÀ-Ú0-9(])/).map((frase, k) => (<p key={k}>{frase}</p>))}
        </div>
      </section>
      <section className="rounded-[20px] border border-[#d7dee8] bg-white px-5 py-3.5 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">Depois, a conta · Then the calculation</span>
        <p className="mt-1 font-display text-xl font-black text-[#0b1e3a] md:text-2xl">{sheet.formula}</p>
        <ol className="mt-1 list-decimal space-y-1.5 pl-5 text-slate-700">
          {sheet.method.split(/(?<=[.!?])\s+(?=[A-ZÀ-Ú0-9(])/).map((frase, k) => (<li key={k}>{frase}</li>))}
        </ol>
        <p className="mt-2 text-sm text-slate-500">
          Ex. 1 é o exemplo anotado; o ex. 2 é quase igual e falta o último passo; no ex. 3 faltam
          os dois últimos; do 4 ao 10 é sozinho. Faça cada conta no rascunho e digite só a solução.
          Travou? Suba a escada de ajuda aos poucos — pergunta, exemplo, exemplo paralelo, solução.
        </p>
      </section>

      <div className="math-no-print flex flex-wrap gap-2.5">
        <button onClick={newAttempt} className="rounded-full border-2 border-[#d7dee8] bg-white px-5 py-2.5 font-extrabold text-slate-600">↻ Números novos</button>
        <button onClick={() => window.print()} className="rounded-full border-2 border-[#d7dee8] bg-white px-5 py-2.5 font-extrabold text-slate-600">🖨 Imprimir folha</button>
      </div>

      <div className="grid gap-3.5">
        {exs.map((ex, i) => (
          <MathExerciseCard key={`${seed}-${i}`} ex={ex} i={i} mode="sheet"
            value={answers[i]}
            onChange={(v) => setAnswers((a) => { const c = [...a]; c[i] = v; return c; })}
            result={results ? results[i] : null}
            hintTarget={{ sheetId: sheet.id, seed: seed!, index: ex.index }}
            hintLevel={hintLevels[i]}
            onHint={(lvl) => setHintLevels((h) => { const c = [...h]; c[i] = lvl; return c; })}
            locked={phase !== 'first' && !!results?.[i]?.ok}
          />
        ))}
      </div>

      <div className="math-no-print sticky bottom-3 z-10 flex items-center gap-3 rounded-full border border-[#d7dee8] bg-white/95 py-2 pl-5 pr-2 shadow-lg backdrop-blur">
        <span className="text-sm font-extrabold text-[#0b1e3a]">
          {firstScore
            ? `1ª tentativa: guiados ${firstScore.guided}/3 · sozinho ${firstScore.solo}/7${phase === 'done' ? ' · folha a 100%' : ` · ${wrongCount} p/ corrigir`}`
            : `${answers.filter((a) => a.trim() !== '').length}/10 respondidos`}
        </span>
        <span className="hidden h-2 flex-1 overflow-hidden rounded-full bg-[#e7e2d4] sm:block">
          <span className="block h-full rounded-full bg-amber-500 transition-all"
            style={{ width: `${(answers.filter((a) => a.trim() !== '').length / 10) * 100}%` }} />
        </span>
        <button onClick={check} disabled={checking} className="rounded-full bg-[#0b1e3a] px-6 py-3 text-base font-extrabold text-white disabled:opacity-60">{buttonLabel}</button>
      </div>

      {resultMsg ? (
        <section ref={resultRef} className="math-no-print rounded-[20px] border border-[#d7dee8] bg-white px-5 py-5 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <h2 className="font-display text-xl font-extrabold text-[#0b1e3a]">{resultMsg.title}</h2>
          <p className="mt-1 text-slate-700">{resultMsg.body}</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {mode === 'course' && next && firstScore?.mastered ? (
              <Link href={`/app/math/${next.id}`} className="rounded-full bg-[#0b1e3a] px-5 py-2.5 font-extrabold text-white">
                Próxima: Folha {next.id} · {next.title}
              </Link>
            ) : null}
            {mode === 'sample' ? (
              <Link href="/auth/register?source=math_sample" className="rounded-full bg-amber-500 px-5 py-2.5 font-extrabold text-[#0b1e3a] hover:bg-amber-400">Criar conta grátis e continuar</Link>
            ) : null}
            <button onClick={newAttempt} className="rounded-full border-2 border-[#d7dee8] bg-white px-5 py-2.5 font-extrabold text-slate-600">↻ Repetir com números novos</button>
            <Link href={backHref} className="rounded-full border-2 border-[#d7dee8] bg-white px-5 py-2.5 font-extrabold text-slate-600">Mapa das folhas</Link>
          </div>
        </section>
      ) : null}
    </div>
  );
}
