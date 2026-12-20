'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  loadMathStore,
  mathStreak,
  mathToday,
  type MathStore,
} from '@/lib/math/progress';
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

  useEffect(() => {
    setStore(loadMathStore());
  }, [refresh]);

  const levels = useMemo(() => [...new Set(sheets.map((s) => s.level))], [sheets]);
  const unlockedIds = useMemo(
    () => sheets.filter((s) => !s.locked).map((s) => s.id),
    [sheets],
  );

  if (!store) return <p className="text-slate-500">A carregar o teu progresso…</p>;

  const st = (id: string) => store.sheets[id];
  const mastered = sheets.filter((s) => st(s.id)?.mastered).length;
  const due = sheets.filter((s) => {
    const x = st(s.id);
    return !s.locked && x?.mastered && x.due && x.due <= mathToday();
  }).length;
  const next = sheets.find((s) => !s.locked && !st(s.id)?.mastered);

  return (
    <div className="space-y-6">
      <section className="rounded-[30px] border border-[#d7dee8] bg-white px-5 py-6 shadow-sm md:px-8">
        <div className="flex flex-wrap gap-3.5">
          <div className="min-w-[120px] rounded-2xl border border-[#d7dee8] px-5 py-3">
            <b className="block text-2xl text-[#0c1f3f]">
              {mastered}/{sheets.length}
            </b>
            <span className="text-sm text-slate-500">folhas dominadas</span>
          </div>
          <div className="min-w-[120px] rounded-2xl border border-[#d7dee8] px-5 py-3">
            <b className="block text-2xl text-[#0c1f3f]">{mathStreak(store)} 🔥</b>
            <span className="text-sm text-slate-500">dias seguidos</span>
          </div>
          <div className="min-w-[120px] rounded-2xl border border-[#d7dee8] px-5 py-3">
            <b className="block text-2xl text-[#0c1f3f]">{due}</b>
            <span className="text-sm text-slate-500">revisões hoje</span>
          </div>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full border border-[#d7dee8] bg-slate-50">
          <div
            className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all"
            style={{ width: `${(mastered / sheets.length) * 100}%` }}
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {next ? (
            <Link
              href={`/app/math/${next.id}`}
              className="rounded-full bg-[#0c1f3f] px-5 py-2.5 font-extrabold text-white"
            >
              Continuar: Folha {next.id} · {next.title}
            </Link>
          ) : null}
          <MathReview
            key={refresh}
            unlockedIds={unlockedIds}
            onDone={() => setRefresh((r) => r + 1)}
          />
        </div>
      </section>

      <section className="rounded-[30px] border border-[#d7dee8] bg-white px-5 py-6 shadow-sm md:px-8">
        <h2 className="text-xl font-extrabold text-[#0c1f3f]">Como funciona</h2>
        <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-slate-700">
          <li>
            <b>Ex. 1</b> resolvido passo a passo, como quem ensina uma criança — leia o porquê de
            cada passo.
          </li>
          <li>
            <b>Ex. 2</b> parcial, <b>ex. 3</b> só com dica — a mãozinha some.
          </li>
          <li>
            <b>Ex. 4–10</b> sozinho, no rascunho. Aqui só a solução (vírgula decimal vale, fração
            vale).
          </li>
          <li>
            <b>9/10</b> com números novos = folha dominada, e ela volta na revisão espaçada
            (1→3→7→14→30 dias).
          </li>
          <li>
            Cada tentativa tem <b>semente</b> (ex. F37-8K2Q): mesma semente = mesmos exercícios,
            para conferir a folha impressa.
          </li>
        </ol>
      </section>

      {levels.map((lv) => {
        const inLevel = sheets.filter((s) => s.level === lv);
        const doneInLevel = inLevel.filter((s) => st(s.id)?.mastered).length;
        return (
          <section key={lv}>
            <h2 className="text-xl font-extrabold text-[#0c1f3f]">
              {lv}{' '}
              <small className="text-sm font-semibold text-slate-500">
                {doneInLevel}/{inLevel.length}
                {inLevel[0]?.locked ? ' · 🔒 curso completo' : ' · grátis registado'}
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
                            : 'bg-sky-50 text-[#0c1f3f]'
                      }`}
                    >
                      {s?.mastered ? '✓' : sh.locked ? '🔒' : idx + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <b className="block text-[#0c1f3f]">
                        Folha {sh.id} · {sh.title}
                      </b>
                      <small className="text-slate-500">
                        {sh.level} · {sh.en}
                        {s?.attempts ? ` · melhor ${s.best}/10` : ''}
                        {s?.due && s.mastered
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
                        className="flex w-full items-center gap-3.5 rounded-2xl border border-[#d7dee8] bg-white px-4 py-3.5 text-left hover:border-slate-300"
                      >
                        {inner}
                      </button>
                    ) : (
                      <Link
                        href={`/app/math/${sh.id}`}
                        className="flex w-full items-center gap-3.5 rounded-2xl border border-[#d7dee8] bg-white px-4 py-3.5 hover:border-slate-300"
                      >
                        {inner}
                      </Link>
                    )}
                    {sh.locked && buyFor === sh.id ? (
                      <div className="mt-2 rounded-2xl border border-orange-200 bg-orange-50 px-5 py-4">
                        <p className="font-bold text-[#0c1f3f]">
                          A Folha {sh.id} faz parte dos níveis 1–5 do Math for Mechanics.
                        </p>
                        <p className="mt-1 text-sm text-slate-600">
                          Curso completo (84 folhas): bundle Licença M + Math C$14,90/mês,
                          bundle completo Licença M + English + Math C$16,90/mês, ou só a
                          matemática C$39,90 por 12 meses. O Nível 0 continua
                          grátis para registados.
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
