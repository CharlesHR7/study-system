'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  loadMathStore, saveMathStore,
  mathStreak, mathToday, mathMasteryDays,
  type MathStore,
} from '@/lib/math/progress';
import {
  makeSeed, fetchMathItems, checkMathItems, type MathItemView,
} from '@/lib/math/client';
import MathExerciseCard from './MathExerciseCard';
import MathBuy from './MathBuy';
import MathReview from './MathReview';

// Mapa das 84 folhas em 6 níveis, com progresso local (dominadas,
// dias seguidos, revisões de hoje) — porte da home vanilla. Folha
// trancada mostra a compra em vez de abrir.
export interface MathSheetMeta {
  id: string;
  title: string;
  level: string;
  en: string;
  locked: boolean;
}

export default function MathMap({ sheets }: { sheets: MathSheetMeta[] }) {
  const [store, setStore] = useState<MathStore | null>(null);
  const [buyFor, setBuyFor] = useState<string | null>(null);
  const [refresh, setRefresh] = useState(0);
  const [diag, setDiag] = useState<(MathItemView & { title: string })[] | null>(null);
  const [diagAnswers, setDiagAnswers] = useState<string[]>([]);
  const [diagResult, setDiagResult] = useState<string | null>(null);
  const [diagBusy, setDiagBusy] = useState(false);

  useEffect(() => {
    setStore(loadMathStore());
  }, [refresh]);

  const levels = useMemo(() => [...new Set(sheets.map((s) => s.level))], [sheets]);
  const unlockedIds = useMemo(
    () => sheets.filter((s) => !s.locked).map((s) => s.id),
    [sheets],
  );

  if (!store) return <p className="text-slate-500">Carregando o seu progresso…</p>;

  const st = (id: string) => store.sheets[id];
  const mastered = sheets.filter((s) => st(s.id)?.mastered).length;
  const due = sheets.filter((s) => {
    const x = st(s.id);
    return !s.locked && x?.mastered && x.due && x.due <= mathToday();
  }).length;
  const confirmDue = sheets.filter((s) => !s.locked && !st(s.id)?.mastered && mathMasteryDays(st(s.id)).length === 1 && st(s.id)?.due && st(s.id)!.due! <= mathToday());
  const placementSheet = store.placement ? sheets.find((s) => s.id === store.placement!.sheetId && !s.locked) : undefined;
  const next = sheets.find((s) => !s.locked && !st(s.id)?.mastered && mathMasteryDays(st(s.id)).length === 0)
    || (placementSheet && !st(placementSheet.id)?.attempts ? placementSheet : undefined)
    || sheets.find((s) => !s.locked && !st(s.id)?.mastered);
  // Dificuldades: tentadas, ainda não dominadas, mais tentativas primeiro.
  const struggling = sheets
    .filter((s) => !s.locked && st(s.id)?.attempts && !st(s.id)?.mastered && mathMasteryDays(st(s.id)).length === 0)
    .sort((a, b) => (st(b.id)?.attempts ?? 0) - (st(a.id)?.attempts ?? 0))
    .slice(0, 3);
  const anyAttempt = sheets.some((s) => st(s.id)?.attempts);
  const effectiveNext = !anyAttempt && placementSheet ? placementSheet : next;
  const dailyReviews = sheets.filter((s) => { const x = st(s.id); return !s.locked && x?.mastered && x.due && x.due <= mathToday(); }).slice(0, 6);
  const dailyDone = store.daily?.date === mathToday() && store.daily.doneNew && (dailyReviews.length === 0 || store.daily.doneReviews);
  const nextStep =
    confirmDue.length > 0
      ? `Confirmação de domínio hoje: Folha ${confirmDue[0].id} · ${confirmDue[0].title} — outro 6/7 sozinho na 1ª tentativa (números novos) e está dominada. Depois, o pacote do dia.`
      : due > 0
        ? `Primeiro a revisão de hoje (${due} folha${due > 1 ? 's' : ''} devida${due > 1 ? 's' : ''}) — é ela que faz o padrão ficar. Depois, a próxima folha nova.`
        : mastered === 0 && !placementSheet
          ? 'Comece pelo diagnóstico rápido (6 exercícios) ou pela Folha 1. Domínio = 6/7 sozinho na 1ª tentativa em 2 dias diferentes.'
          : effectiveNext
            ? `Próximo passo: Folha ${effectiveNext.id} · ${effectiveNext.title}. Um padrão de cada vez, um pouco todo dia.`
            : 'Todas as folhas ao seu alcance estão dominadas. Mantenha com as revisões.';
  async function startDiagnostic() {
    // Diagnóstico servido pelo servidor (21/dez/2026): os exercícios
    // (índice 3 de cada folha sonda) chegam sem respostas — §2.3.
    const unlocked = sheets.filter((s) => !s.locked);
    const picks: typeof unlocked = [];
    const step = Math.max(1, Math.floor(unlocked.length / 6));
    for (let k = 0; k < unlocked.length && picks.length < 6; k += step) picks.push(unlocked[k]);
    if (!picks.length) { setDiag([]); setDiagAnswers([]); setDiagResult(null); return; }
    setDiagBusy(true);
    try {
      const views = await fetchMathItems(picks.map((meta) => ({
        sheetId: meta.id, seed: makeSeed(meta.id), index: 3,
      })));
      const items = picks
        .map((meta, k) => (views[k] ? { ...views[k], title: meta.title } : null))
        .filter((x): x is MathItemView & { title: string } => !!x);
      setDiag(items); setDiagAnswers(Array(items.length).fill('')); setDiagResult(null);
    } catch {
      setDiagResult('Não foi possível preparar o diagnóstico agora. Tente outra vez.');
    } finally {
      setDiagBusy(false);
    }
  }
  async function finishDiagnostic() {
    if (!diag || diagBusy) return;
    setDiagBusy(true);
    let probes: { sheetId: string; ok: boolean }[];
    try {
      const res = await checkMathItems(diag.map((d, i) => ({
        sheetId: d.sheetId, seed: d.seed, index: d.index, answer: diagAnswers[i] || '',
      })));
      probes = diag.map((d, i) => ({ sheetId: d.sheetId, ok: !!res[i]?.ok }));
    } catch {
      setDiagResult('Não foi possível corrigir o diagnóstico agora. Tente outra vez.');
      setDiagBusy(false);
      return;
    }
    setDiagBusy(false);
    const firstFail = probes.findIndex((p) => !p.ok);
    const unlocked = sheets.filter((s) => !s.locked);
    // partida um passo abaixo do limite: folha anterior à 1ª falha
    let startId = unlocked[0].id;
    if (firstFail === -1) startId = diag[diag.length - 1].sheetId;
    else if (firstFail > 0) {
      const failIdx = unlocked.findIndex((s) => s.id === diag[firstFail].sheetId);
      startId = unlocked[Math.max(0, failIdx - 1)].id;
    }
    const store2 = loadMathStore();
    store2.placement = { sheetId: startId, date: mathToday(), probes };
    saveMathStore(store2);
    const startSheet = sheets.find((s) => s.id === startId);
    setDiagResult(`Diagnóstico: ${probes.filter((p) => p.ok).length}/${probes.length} certos. Você começa um passo abaixo do seu limite — Folha ${startId} · ${startSheet?.title} — para partir fácil e subir sem travar. Folhas anteriores ficam abertas se quiser confirmar.`);
    setDiag(null); setRefresh((r) => r + 1);
  }
  function planDaily() {
    const store2 = loadMathStore();
    store2.daily = { date: mathToday(), newSheetId: effectiveNext?.id ?? null, reviewIds: dailyReviews.map((s) => s.id), doneNew: false, doneReviews: dailyReviews.length === 0 };
    saveMathStore(store2); setRefresh((r) => r + 1);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-[24px] border border-[#d7dee8] bg-white px-5 py-6 shadow-[0_8px_28px_rgba(13,33,63,0.05)] md:px-8">
        <div className="flex flex-wrap gap-3.5">
          <div className="min-w-[120px] rounded-[20px] border border-[#d7dee8] px-5 py-3">
            <b className="block font-display text-2xl font-extrabold text-[#0b1e3a]">
              {mastered}/{sheets.length}
            </b>
            <span className="text-sm text-slate-500">folhas dominadas</span>
          </div>
          <div className="min-w-[120px] rounded-[20px] border border-[#d7dee8] px-5 py-3">
            <b className="block font-display text-2xl font-extrabold text-[#0b1e3a]">{mathStreak(store)} 🔥</b>
            <span className="text-sm text-slate-500">dias seguidos</span>
          </div>
          <div className="min-w-[120px] rounded-[20px] border border-[#d7dee8] px-5 py-3">
            <b className="block font-display text-2xl font-extrabold text-[#0b1e3a]">{due}</b>
            <span className="text-sm text-slate-500">revisões hoje</span>
          </div>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#e7e2d4]">
          <div
            className="h-full rounded-full bg-amber-500 transition-all"
            style={{ width: `${(mastered / sheets.length) * 100}%` }}
          />
        </div>
        <p className="mt-2 text-[12px] font-bold text-[#0b1e3a]">
          {Math.round((mastered / sheets.length) * 100)}% dominado · {mastered}/{sheets.length} folhas
        </p>
        <p className="mt-4 rounded-[20px] bg-slate-50 px-4 py-3 font-semibold text-[#0b1e3a]">
          {nextStep}
        </p>
        <div className="mt-3 rounded-[20px] border border-[#d7dee8] px-4 py-3">
          <p className="font-extrabold text-[#0b1e3a]">📦 Pacote de hoje · ~20 min {dailyDone ? '— feito ✓ vitória do dia' : ''}</p>
          <p className="mt-1 text-sm text-slate-600">
            1 folha nova (≈12 min){confirmDue.length ? ` + confirmação da Folha ${confirmDue[0].id}` : ''} + {dailyReviews.length} revisão(ões) curta(s) (≈1–2 min cada). Fechar o pacote é a vitória do dia — mais que isso é bônus, não obrigação.
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {confirmDue[0] ? (<Link href={`/app/math/${confirmDue[0].id}`} className="rounded-full bg-amber-500 px-4 py-1.5 text-sm font-extrabold text-[#0b1e3a] hover:bg-amber-400">Confirmar: Folha {confirmDue[0].id}</Link>) : null}
            {effectiveNext ? (<Link href={`/app/math/${effectiveNext.id}`} onClick={planDaily} className="rounded-full bg-[#0b1e3a] px-4 py-1.5 text-sm font-extrabold text-white">Nova: Folha {effectiveNext.id} · {effectiveNext.title}</Link>) : null}
            {!anyAttempt && !store.placement ? (
              <button onClick={startDiagnostic} disabled={diagBusy} className="rounded-full border-2 border-[#d7dee8] bg-white px-4 py-1.5 text-sm font-extrabold text-slate-600 disabled:opacity-60">{diagBusy ? 'A preparar…' : 'Diagnóstico rápido (6 exercícios)'}</button>
            ) : null}
            {store.placement ? <span className="rounded-full bg-[#fef3c7] px-4 py-1.5 text-sm font-bold text-[#92400e]">Partida pelo diagnóstico: Folha {store.placement.sheetId}</span> : null}
          </div>
          {diagResult ? <p className="mt-2 rounded-xl bg-green-50 px-3 py-2 text-sm font-semibold text-green-800">{diagResult}</p> : null}
          {diag ? (
            <div className="mt-3 space-y-3">
              <p className="text-sm font-semibold text-slate-600">Diagnóstico: 6 exercícios solo, sem ajuda, do fácil ao difícil. Errou não é nota — só marca onde começar, um passo abaixo do limite.</p>
              {diag.map((d, i) => (
                <div key={d.sheetId}>
                  <p className="text-sm font-extrabold text-[#b45309]">Sonda {i + 1}/6 · padrão da Folha {d.sheetId}</p>
                  <MathExerciseCard ex={d} i={i} mode="review" value={diagAnswers[i] || ''}
                    onChange={(v) => setDiagAnswers((a) => { const c = [...a]; c[i] = v; return c; })} />
                </div>
              ))}
              <button onClick={finishDiagnostic} disabled={diagBusy} className="rounded-full bg-[#0b1e3a] px-6 py-3 font-extrabold text-white disabled:opacity-60">{diagBusy ? 'A corrigir…' : 'Ver onde começo'}</button>
            </div>
          ) : null}
        </div>
        {struggling.length ? (
          <div className="mt-3">
            <p className="text-sm font-extrabold uppercase tracking-wide text-[#b45309]">
              Para reforçar
            </p>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {struggling.map((s) => (
                <Link
                  key={s.id}
                  href={`/app/math/${s.id}`}
                  className="rounded-full border-2 border-amber-300 bg-amber-50 px-4 py-1.5 text-sm font-bold text-[#0b1e3a]"
                >
                  Folha {s.id} · {s.title} — melhor sozinho {st(s.id)?.bestSolo ?? '—'}/7
                </Link>
              ))}
            </div>
          </div>
        ) : null}
        <div className="mt-4 flex flex-wrap gap-2.5">
          {effectiveNext ? (
            <Link href={`/app/math/${effectiveNext.id}`} className="rounded-full bg-[#0b1e3a] px-5 py-2.5 font-extrabold text-white">
              Continuar: Folha {effectiveNext.id} · {effectiveNext.title}
            </Link>
          ) : null}
          <MathReview
            key={refresh}
            unlockedIds={unlockedIds}
            unlockedTitles={Object.fromEntries(sheets.map((s) => [s.id, s.title]))}
            onDone={() => setRefresh((r) => r + 1)}
          />
        </div>
      </section>

      <details
        open={mastered === 0 && !sheets.some((s) => st(s.id)?.attempts)}
        className="rounded-[24px] border border-[#d7dee8] bg-white px-5 py-6 shadow-[0_8px_28px_rgba(13,33,63,0.05)] md:px-8"
      >
        <summary className="cursor-pointer font-display text-xl font-extrabold text-[#0b1e3a]">
          Como funciona <small className="text-sm font-semibold text-slate-500">How it works</small>
        </summary>
        <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-slate-700">
          <li>Uma <b>mudança só por folha</b> em relação à anterior — passo pequeno, sem saltos.</li>
          <li>
            <b>Ex. 1</b> exemplo resolvido e anotado (o porquê de cada passo); <b>ex. 2</b> quase
            igual, falta o último passo; <b>ex. 3</b> faltam os dois últimos — a ajuda some de
            trás para a frente.
          </li>
          <li>
            <b>Ex. 4–10</b> sozinho, no rascunho. Travou? Escada de ajuda: pergunta → apontar o
            exemplo → exemplo paralelo → solução (acerto com solução vista não conta solo).
          </li>
          <li>
            Verificar só <b>assinala os erros</b>: corrija só os errados até 100% (solução só após
            a 2ª falha). A <b>1ª tentativa</b> fica registrada à parte.
          </li>
          <li>
            <b>Domínio = 6/7 sozinho na 1ª tentativa em 2 dias diferentes</b>, números novos. Depois
            volta na revisão espaçada (1→3→7→14→30 dias). Pacote do dia ≈20 min: 1 folha nova +
            revisões.
          </li>
          <li>
            Cada tentativa tem <b>semente</b> (ex. F37-8K2Q): mesma semente = mesmos exercícios,
            para conferir a folha impressa.
          </li>
        </ol>
      </details>

      {levels.map((lv) => {
        const inLevel = sheets.filter((s) => s.level === lv);
        const doneInLevel = inLevel.filter((s) => st(s.id)?.mastered).length;
        return (
          <section key={lv}>
            <h2 className="font-display text-xl font-extrabold text-[#0b1e3a]">
              {lv}{' '}
              <small className="text-sm font-semibold text-slate-500">
                {doneInLevel}/{inLevel.length}
                {inLevel[0]?.locked ? ' · 🔒 abre com o passe' : ''}
              </small>
            </h2>
            <div className="mt-3 grid gap-2.5">
              {inLevel.map((sh) => {
                const idx = sheets.indexOf(sh);
                const s = st(sh.id);
                const inner = (
                  <>
                    <span
                      className={`grid h-10 w-10 flex-none place-items-center rounded-full font-black ${
                        s?.mastered
                          ? 'bg-green-600 text-white'
                          : sh.locked
                            ? 'bg-slate-100 text-slate-400'
                            : 'bg-slate-50 text-[#0b1e3a]'
                      }`}
                    >
                      {s?.mastered ? '✓' : sh.locked ? '🔒' : idx + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <b className="block text-[#0b1e3a]">
                        Folha {sh.id} · {sh.title}
                      </b>
                      <small className="text-slate-500">
                        {sh.level} · {sh.en}
                        {s?.attempts ? ` · melhor sozinho ${s.bestSolo ?? '—'}/7` : ''}
                        {s && !s.mastered && mathMasteryDays(s).length === 1
                          ? ` · ✅ 1º dia de domínio — confirmar ${s.due && s.due <= mathToday() ? 'hoje' : s.due ?? ''}`
                          : s?.due && s.mastered
                            ? ` · revisão ${s.due <= mathToday() ? 'hoje' : s.due}`
                            : ''}
                        {sh.locked ? ' · toque para desbloquear' : ''}
                      </small>
                    </span>
                    <span className="text-2xl text-slate-400">›</span>
                  </>
                );
                return (
                  <div key={sh.id}>
                    {sh.locked ? (
                      <button
                        onClick={() => setBuyFor(buyFor === sh.id ? null : sh.id)}
                        className="flex w-full items-center gap-3.5 rounded-[20px] border border-[#d7dee8] bg-white px-4 py-3.5 text-left shadow-[0_8px_28px_rgba(13,33,63,0.05)] hover:border-amber-300"
                      >
                        {inner}
                      </button>
                    ) : (
                      <Link
                        href={`/app/math/${sh.id}`}
                        className="flex w-full items-center gap-3.5 rounded-[20px] border border-[#d7dee8] bg-white px-4 py-3.5 shadow-[0_8px_28px_rgba(13,33,63,0.05)] hover:border-amber-300"
                      >
                        {inner}
                      </Link>
                    )}
                    {sh.locked && buyFor === sh.id ? (
                      <div className="mt-2 rounded-[20px] border-2 border-[#f59e0b] bg-[#fef3c7] px-5 py-4">
                        <p className="font-bold text-[#0b1e3a]">
                          A Folha {sh.id} faz parte do Math for Mechanics e abre com o passe do curso.
                        </p>
                        <p className="mt-1 text-sm text-slate-600">
                          Curso completo (84 folhas): bundle Licença M + Math C$14,90/mês,
                          bundle completo Licença M + English + Math C$16,90/mês, ou só a
                          matemática C$39,90 por 12 meses — Nível 0 incluído.
                        </p>
                        <MathBuy />
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
