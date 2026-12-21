'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  loadMetrologyStore, saveMetrologyStore, metrologyPeekState,
  metrologyStreak, metrologyToday, metrologyMarkToday, metrologyLogTelemetry,
  METROLOGY_CHECKPOINTS, type MetrologyStore,
} from '@/lib/metrology/progress';
import {
  makeSeed, fetchMetrologyItems, checkMetrologyItems,
  type MetrologyItemView,
} from '@/lib/metrology/client';
import {
  buildDailyPackage, placementFromCheckpoints, summarizeTelemetry,
  errorKindCounts,
} from '@/lib/metrology/method.mjs';
import MetrologyExerciseCard from './MetrologyExerciseCard';
import MetrologyBuy from './MetrologyBuy';
import MetrologyReview from './MetrologyReview';

// Mapa das 42 folhas em 6 níveis, com progresso local — porte da
// home do revisável: pacote diário fechado (~20 min), diagnóstico
// de partida (12 itens, um passo abaixo do limite), telemetria
// local exportável/apagável e a escada. Folha trancada mostra a
// compra em vez de abrir; pacote e revisão só usam folhas
// desbloqueadas.
export interface MetrologySheetMeta {
  id: string;
  title: string;
  level: string;
  en: string;
  change: string;
  locked: boolean;
}

interface DiagItem {
  sheetId: string;
  title: string;
  level: string;
  seed: string;
  ex: MetrologyItemView;
}

export default function MetrologyMap({ sheets }: { sheets: MetrologySheetMeta[] }) {
  const [store, setStore] = useState<MetrologyStore | null>(null);
  const [buyFor, setBuyFor] = useState<string | null>(null);
  const [refresh, setRefresh] = useState(0);
  const [diag, setDiag] = useState<DiagItem[] | null>(null);
  const [diagAnswers, setDiagAnswers] = useState<string[]>([]);
  const [diagResult, setDiagResult] = useState<string | null>(null);
  const [diagBusy, setDiagBusy] = useState(false);
  const [reviewIds, setReviewIds] = useState<string[] | null>(null);

  useEffect(() => {
    setStore(loadMetrologyStore());
  }, [refresh]);

  const levels = useMemo(() => [...new Set(sheets.map((s) => s.level))], [sheets]);
  const unlockedIds = useMemo(
    () => sheets.filter((s) => !s.locked).map((s) => s.id),
    [sheets],
  );

  if (!store) return <p className="text-slate-500">Carregando o seu progresso…</p>;

  const st = (id: string) => metrologyPeekState(store, id);
  const mastered = sheets.filter((s) => st(s.id).mastered).length;
  const due = sheets.filter((s) => {
    const x = st(s.id);
    return !s.locked && x.mastered && x.due && x.due <= metrologyToday();
  }).length;

  // Pacote do dia: construído das folhas desbloqueadas e salvo
  // por data (recalcular só enquanto nada foi feito hoje).
  const today = metrologyToday();
  let pkg = store.daily[today];
  if (!pkg || !pkg.items.some((i) => i.done)) {
    const unlockedSheets = sheets.filter((sh) => unlockedIds.includes(sh.id));
    const states: Record<string, ReturnType<typeof st>> = {};
    for (const sh of unlockedSheets) states[sh.id] = st(sh.id);
    // buildDailyPackage só lê id/title de cada folha — os metadados
    // servidos pela página chegam; o motor completo vive no servidor.
    const built = buildDailyPackage(
      unlockedSheets.map((sh) => ({ id: sh.id, title: sh.title })) as never,
      states, today, store.placementStartId,
    );
    pkg = { date: built.date, totalMinutes: built.totalMinutes, items: built.items };
    if (JSON.stringify(store.daily[today]) !== JSON.stringify(pkg)) {
      const store2 = loadMetrologyStore();
      store2.daily[today] = pkg;
      saveMetrologyStore(store2);
    }
  }
  const pkgDone = pkg.items.every((i) => i.done);

  const tele = summarizeTelemetry(store.telemetry);
  const flagged = tele.filter((t) => t.flag);

  async function startDiagnostic() {
    // Diagnóstico servido pelo servidor (21/dez/2026): os itens
    // (índices 3 e 4 de cada folha checkpoint) chegam sem respostas.
    if (diagBusy) return;
    setDiagBusy(true);
    try {
      const reqs: { sheetId: string; seed: string; index: number }[] = [];
      for (const id of METROLOGY_CHECKPOINTS) {
        const seed = makeSeed(id);
        reqs.push({ sheetId: id, seed, index: 3 }, { sheetId: id, seed, index: 4 });
      }
      const views = await fetchMetrologyItems(reqs);
      const items: DiagItem[] = [];
      views.forEach((v, k) => {
        if (v) items.push({ sheetId: reqs[k].sheetId, title: v.title, level: v.level, seed: reqs[k].seed, ex: v });
      });
      if (!items.length) throw new Error('empty');
      setDiag(items);
      setDiagAnswers(Array(items.length).fill(''));
      setDiagResult(null);
    } catch {
      setDiagResult('Não foi possível preparar o diagnóstico agora. Tente outra vez.');
    } finally {
      setDiagBusy(false);
    }
  }
  async function finishDiagnostic() {
    if (!diag || diagBusy) return;
    setDiagBusy(true);
    let firstResults: { ok: boolean; kind: string }[];
    try {
      firstResults = await checkMetrologyItems(diag.map((d, i) => ({
        sheetId: d.sheetId, seed: d.seed, index: d.ex.index, answer: diagAnswers[i] || '',
      })));
    } catch {
      setDiagResult('Não foi possível corrigir o diagnóstico agora. Tente outra vez.');
      setDiagBusy(false);
      return;
    }
    setDiagBusy(false);
    const checkpoints = METROLOGY_CHECKPOINTS.map((id, k) => ({
      sheetId: id,
      passed: firstResults[k * 2].ok && firstResults[k * 2 + 1].ok,
    }));
    const place = placementFromCheckpoints(checkpoints);
    const store2 = loadMetrologyStore();
    store2.diagnostic = {
      date: metrologyToday(), passed: place.passed,
      startId: place.startId, reason: place.reason, checkpoints,
    };
    store2.placementStartId = place.startId;
    metrologyMarkToday(store2);
    metrologyLogTelemetry(store2, {
      type: 'diagnostic', sheetId: null,
      firstTotal: firstResults.filter((r) => r.ok).length,
      errorKinds: errorKindCounts(firstResults),
      hintLevelsUsed: 0,
    });
    saveMetrologyStore(store2);
    const start = sheets.find((s) => s.id === place.startId);
    setDiagResult(
      `Diagnóstico: ${place.passed}/${METROLOGY_CHECKPOINTS.length} checkpoints — ${checkpoints.map((c) => `Folha ${c.sheetId}: ${c.passed ? '✓' : 'limite aqui'}`).join(' · ')}. ${place.reason} Partida: Folha ${place.startId} · ${start?.title ?? ''}${start?.locked ? ' (faz parte do curso completo — abre com o passe)' : ''}.`,
    );
    setDiag(null);
    setRefresh((r) => r + 1);
  }

  function exportTelemetry() {
    const blob = new Blob([JSON.stringify(store!.telemetry, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'metrology-telemetria-local.json';
    a.click();
    URL.revokeObjectURL(a.href);
  }
  function clearTelemetry() {
    if (!window.confirm('Apagar a telemetria local deste aparelho?')) return;
    const store2 = loadMetrologyStore();
    store2.telemetry = [];
    saveMetrologyStore(store2);
    setRefresh((r) => r + 1);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-[24px] border border-[#d7dee8] bg-white px-5 py-6 shadow-[0_8px_28px_rgba(13,33,63,0.05)] md:px-8">
        <div className="flex flex-wrap gap-3.5">
          <div className="min-w-[120px] rounded-[20px] border border-[#d7dee8] px-5 py-3">
            <b className="block font-display text-2xl font-extrabold text-[#0b1e3a]">{mastered}/{sheets.length}</b>
            <span className="text-sm text-slate-500">folhas dominadas</span>
          </div>
          <div className="min-w-[120px] rounded-[20px] border border-[#d7dee8] px-5 py-3">
            <b className="block font-display text-2xl font-extrabold text-[#0b1e3a]">{metrologyStreak(store)} 🔥</b>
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
        <div className="mt-4 rounded-[20px] border border-[#d7dee8] px-4 py-3">
          <p className="font-extrabold text-[#0b1e3a]">
            📦 Pacote de hoje · ~{pkg.totalMinutes} min {pkgDone ? '— feito ✓ vitória do dia' : ''}
          </p>
          <ul className="mt-1 space-y-1.5 text-sm text-slate-700">
            {pkg.items.map((it, i) => (
              <li key={i} className="flex flex-wrap items-center gap-2">
                <span className={it.done ? 'text-green-700 line-through' : ''}>
                  {it.done ? '✓' : '○'} {it.label} <small className="text-slate-500">· ~{it.minutes} min</small>
                </span>
                {!it.done && it.kind === 'review' ? (
                  <button onClick={() => setReviewIds(it.sheetIds ?? [])} className="rounded-full border-2 border-[#d7dee8] bg-white px-3 py-0.5 text-sm font-extrabold text-slate-600">Começar</button>
                ) : null}
                {!it.done && it.kind === 'short' && it.sheetId ? (
                  <Link href={`/app/metrology/${it.sheetId}?mode=short`} className="rounded-full border-2 border-[#d7dee8] bg-white px-3 py-0.5 text-sm font-extrabold text-slate-600">Começar</Link>
                ) : null}
                {!it.done && (it.kind === 'new' || it.kind === 'confirm') && it.sheetId ? (
                  <Link href={`/app/metrology/${it.sheetId}`} className="rounded-full bg-[#0b1e3a] px-3 py-0.5 text-sm font-extrabold text-white">Começar</Link>
                ) : null}
              </li>
            ))}
          </ul>
          <p className="mt-1 text-sm text-slate-500">
            Terminar o pacote é a vitória do dia. O resto espera amanhã, sem cobrança.
          </p>
          {reviewIds ? (
            <div className="mt-3">
              <MetrologyReview
                unlockedIds={unlockedIds}
                unlockedTitles={Object.fromEntries(sheets.map((s) => [s.id, s.title]))}
                sheetIds={reviewIds}
                autoStart
                onDone={() => { setReviewIds(null); setRefresh((r) => r + 1); }}
              />
            </div>
          ) : (
            <div className="mt-2">
              <MetrologyReview
                key={refresh}
                unlockedIds={unlockedIds}
                unlockedTitles={Object.fromEntries(sheets.map((s) => [s.id, s.title]))}
                onDone={() => setRefresh((r) => r + 1)}
              />
            </div>
          )}
        </div>

        <div className="mt-3 rounded-[20px] border border-[#d7dee8] px-4 py-3">
          <p className="font-extrabold text-[#0b1e3a]">Diagnóstico de partida</p>
          <p className="mt-1 text-sm text-slate-600">
            {store.diagnostic
              ? `Último diagnóstico (${store.diagnostic.date}): ${store.diagnostic.passed}/${METROLOGY_CHECKPOINTS.length} checkpoints — partida recomendada na Folha ${store.diagnostic.startId}. ${store.diagnostic.reason}`
              : '12 itens curtos (2 por nível), sozinho e sem dicas, para achar o seu limite e começar um passo abaixo dele — acertando desde o primeiro dia.'}
          </p>
          {!diag ? (
            <button onClick={startDiagnostic} disabled={diagBusy} className="mt-2 rounded-full border-2 border-[#d7dee8] bg-white px-4 py-1.5 text-sm font-extrabold text-slate-600 disabled:opacity-60">
              {diagBusy ? 'A preparar…' : store.diagnostic ? 'Refazer diagnóstico' : 'Fazer diagnóstico (~6 min)'}
            </button>
          ) : null}
          {diagResult ? <p className="mt-2 rounded-xl bg-green-50 px-3 py-2 text-sm font-semibold text-green-800">{diagResult}</p> : null}
          {diag ? (
            <div className="mt-3 space-y-3">
              <p className="text-sm font-semibold text-slate-600">
                Diagnóstico: 12 itens solo, sem dicas. Errou não é nota — só marca onde começar,
                um passo abaixo do limite.
              </p>
              {diag.map((d, i) => (
                <div key={`${d.sheetId}-${i}`}>
                  <p className="text-sm font-extrabold text-[#b45309]">
                    Item {i + 1}/12 · padrão da Folha {d.sheetId}
                  </p>
                  <MetrologyExerciseCard
                    ex={d.ex} i={i} mode="diagnostic" sheetLevel={d.level}
                    value={diagAnswers[i] || ''}
                    onChange={(v) => setDiagAnswers((a) => { const c = [...a]; c[i] = v; return c; })}
                  />
                </div>
              ))}
              <button onClick={finishDiagnostic} disabled={diagBusy} className="rounded-full bg-[#0b1e3a] px-6 py-3 font-extrabold text-white disabled:opacity-60">
                {diagBusy ? 'A corrigir…' : 'Ver onde começo'}
              </button>
            </div>
          ) : null}
        </div>
      </section>

      <details
        open={mastered === 0 && !sheets.some((s) => st(s.id).attempts)}
        className="rounded-[24px] border border-[#d7dee8] bg-white px-5 py-6 shadow-[0_8px_28px_rgba(13,33,63,0.05)] md:px-8"
      >
        <summary className="cursor-pointer font-display text-xl font-extrabold text-[#0b1e3a]">
          Como funciona <small className="text-sm font-semibold text-slate-500">How it works</small>
        </summary>
        <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-slate-700">
          <li><b>Uma mudança por folha</b> em relação à anterior — passo tão pequeno que dispensa aula.</li>
          <li>
            <b>Brief da ferramenta</b> antes dos exercícios: diagrama numerado, partes PT/EN,
            como ler passo a passo e cuidados.
          </li>
          <li>
            <b>Exemplo resolvido anotado</b> (o porquê de cada passo) e <b>ex. 1 quase idêntico</b>:
            tente inferir antes de abrir a resolução.
          </li>
          <li>
            <b>Ex. 2</b> falta o último passo; <b>ex. 3</b> faltam os dois últimos — a ajuda sai
            de trás para frente. <b>Ex. 4–10 sozinho</b>, no rascunho.
          </li>
          <li>
            Travou? Escada de dicas: pergunta → apontar o passo → exemplo paralelo → solução
            (solução não conta como sozinho).
          </li>
          <li>
            <b>Correção até 100%:</b> conferir só assinala o erro e o tipo; você corrige só a
            parte errada. A solução só abre após a 2ª falha no item. A <b>1ª tentativa fica
            registrada à parte</b> — é ela que conta para o domínio.
          </li>
          <li>
            <b>Domínio = 6/7 sozinho em 2 dias diferentes</b>, números novos. Depois, revisão
            espaçada 1→3→7→14→30 dias. Pacote do dia fechado, ~20 min.
          </li>
        </ol>
      </details>

      <section className="rounded-[24px] border border-[#d7dee8] bg-white px-5 py-6 shadow-[0_8px_28px_rgba(13,33,63,0.05)] md:px-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
          Telemetria local · só neste aparelho
        </p>
        <h2 className="mt-1 font-display text-xl font-extrabold text-[#0b1e3a]">Onde o material trava</h2>
        {tele.length ? (
          <>
            <ul className="mt-2 space-y-1 text-sm text-slate-700">
              {tele.slice(0, 6).map((t) => {
                const sh = sheets.find((x) => x.id === t.sheetId);
                return (
                  <li key={t.sheetId}>
                    Folha {t.sheetId} · {sh?.title ?? ''} — {t.attempts} tentativa(s), erro 1ª
                    tentativa {Math.round(t.errorRate * 100)}%, solo médio {String(t.avgSolo).replace('.', ',')}/7
                    {t.flag ? <> · <b>{t.flag}</b></> : null}
                  </li>
                );
              })}
            </ul>
            {flagged.length ? (
              <p className="mt-1 text-sm text-slate-500">
                Folha com erro alto repetido é passo grande demais: parte-se a folha ou
                acrescenta-se conjunto curto — corrige-se o material, não o aluno.
              </p>
            ) : null}
          </>
        ) : (
          <p className="mt-1 text-sm text-slate-500">
            Ainda sem dados. Cada folha registra tempo, erros por tipo e dicas usadas — aqui,
            nunca num servidor.
          </p>
        )}
        <div className="mt-3 flex flex-wrap gap-2.5">
          <button onClick={exportTelemetry} className="rounded-full border-2 border-[#d7dee8] bg-white px-4 py-1.5 text-sm font-extrabold text-slate-600">
            Exportar telemetria (JSON)
          </button>
          <button onClick={clearTelemetry} className="rounded-full border-2 border-[#d7dee8] bg-white px-4 py-1.5 text-sm font-extrabold text-slate-600">
            Apagar telemetria
          </button>
        </div>
      </section>

      {levels.map((lv) => {
        const inLevel = sheets.filter((s) => s.level === lv);
        const doneInLevel = inLevel.filter((s) => st(s.id).mastered).length;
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
                        s.mastered
                          ? 'bg-green-600 text-white'
                          : sh.locked
                            ? 'bg-slate-100 text-slate-400'
                            : 'bg-slate-50 text-[#0b1e3a]'
                      }`}
                    >
                      {s.mastered ? '✓' : sh.locked ? '🔒' : idx + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <b className="block text-[#0b1e3a]">
                        Folha {sh.id} · {sh.title}
                      </b>
                      <small className="text-slate-500">
                        {sh.change}
                        {s.mastered
                          ? ` · ✓ dominada${s.due ? ` · revisão ${s.due <= metrologyToday() ? 'hoje' : s.due}` : ''}`
                          : s.qualifyingDays.length === 1
                            ? ' · confirmação 1/2 dias — falta um dia diferente'
                            : s.attempts
                              ? ` · melhor solo ${s.bestSolo}/7`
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
                        href={`/app/metrology/${sh.id}`}
                        className="flex w-full items-center gap-3.5 rounded-[20px] border border-[#d7dee8] bg-white px-4 py-3.5 shadow-[0_8px_28px_rgba(13,33,63,0.05)] hover:border-amber-300"
                      >
                        {inner}
                      </Link>
                    )}
                    {sh.locked && buyFor === sh.id ? (
                      <div className="mt-2 rounded-[20px] border-2 border-[#f59e0b] bg-[#fef3c7] px-5 py-4">
                        <p className="font-bold text-[#0b1e3a]">
                          A Folha {sh.id} faz parte do Metrology for Mechanics e abre com o passe do curso.
                        </p>
                        <p className="mt-1 text-sm text-slate-600">
                          Curso completo (42 folhas): C$39,90 por 12 meses, avulso — add-on sobre
                          qualquer bundle (os bundles mensais não incluem Metrology) — Nível 0 incluído.
                        </p>
                        <MetrologyBuy />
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
