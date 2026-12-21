'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import { SHEET_COURSES, type SheetLicence } from '@/lib/studySheets/data';
import {
  dueCardKeys,
  isMastered,
  loadStore,
  sheetsProgress,
  todayStr,
  type StudySheetsStore,
} from '@/lib/studySheets/progress';
import { pathLabels, ProgressRing, type PathItem, type PathVolume } from './path-ui';
import { PracticePanel } from './VolumeView';

// Hub de prática da casa (mock §5 do padrão aprovado): os
// contadores da casa, a faixa de continuar, as três portas
// (prática inteligente · os meus erros · simulado) sobre TODAS as
// folhas da casa, a revisão do dia (cartões SRS vencidos) e o
// progresso por volume com anéis.

export default function PracticeHub({
  licence,
  volumes,
  items,
  cutPct,
  cutOfficial,
  base,
}: {
  licence: SheetLicence;
  volumes: PathVolume[];
  items: PathItem[];
  cutPct: number;
  cutOfficial: boolean;
  base: string;
}) {
  const { lang } = useLang();
  const pt = lang === 'pt';
  const L = pathLabels(lang);
  const [store] = useState<StudySheetsStore>(() => loadStore());
  const today = todayStr();
  const course = SHEET_COURSES[licence];

  const progress = sheetsProgress(
    store,
    items.map((i) => i.id),
  );
  const nextItem = items.find((i) => !i.locked && !isMastered(store, i.id)) ?? items.find((i) => !i.locked);

  const due = useMemo(() => {
    const keys = dueCardKeys(store, today);
    return keys
      .map((key) => {
        const [sid, idxRaw] = key.split(':');
        const item = items.find((i) => i.id === sid);
        const idx = Number(idxRaw);
        if (!item) return null;
        return { key, item, idx };
      })
      .filter((x): x is NonNullable<typeof x> => !!x);
  }, [store, items, today]);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <Link
        href={`${base}/casa/${licence}`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4"
      >
        <ArrowLeft className="h-4 w-4" /> {L.backToHouse}
      </Link>

      <div>
        <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
          {course.name} · {L.practiceHub}
        </div>
        <h1 className="mt-1.5 font-display text-3xl font-black tracking-tight text-[#0b1e3a]">
          {L.hubTitle}
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-600">{L.hubSub}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 rounded-[20px] bg-[#0b1e3a] px-5 py-4 text-white md:grid-cols-4">
        {[
          [`${progress.seen}/${items.length}`, L.sheetsRead],
          [String(progress.answered), L.questionsDone],
          [progress.accuracy !== null ? `${progress.accuracy}%` : '—', L.accuracy],
          [String(progress.mastered), L.mastered],
        ].map(([v, l]) => (
          <div key={l}>
            <div className="font-mono text-xl font-bold text-amber-400">{v}</div>
            <div className="text-[11.5px] font-medium text-slate-300">{l}</div>
          </div>
        ))}
      </div>

      {nextItem ? (
        <div className="flex flex-wrap items-center gap-4 rounded-[20px] border border-[#d7dee8] bg-white px-5 py-4">
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#b45309]">
              {L.resumeNext}
            </div>
            <div className="truncate font-display text-[16px] font-extrabold text-[#0b1e3a]">
              {nextItem.id} — {nextItem.title}
            </div>
          </div>
          <Link
            href={nextItem.href}
            className="inline-flex items-center gap-2 rounded-full bg-[#0b1e3a] px-5 py-2.5 text-sm font-bold text-white"
          >
            {L.continueBtn} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : null}

      <PracticePanel
        items={items}
        quizPracticeHref={`${base}/casa/${licence}/quiz?mode=practice`}
        quizExamHref={`${base}/casa/${licence}/quiz?mode=exam`}
        cutPct={cutPct}
        cutOfficial={cutOfficial}
        store={store}
      />

      {due.length > 0 ? (
        <section className="rounded-[20px] border border-amber-200 bg-amber-50 p-5">
          <h2 className="font-display text-base font-extrabold text-amber-900">
            {pt ? 'Revisão de hoje' : "Today's review"} ({due.length})
          </h2>
          <p className="mt-1 text-[13px] text-amber-800">
            {pt
              ? 'Os cartões vencidos vivem dentro de cada folha — abra a folha para revisar com o contexto completo.'
              : 'Due cards live inside each sheet — open the sheet to review them with the full context.'}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {Array.from(new Set(due.map((d) => d.item.id))).slice(0, 8).map((sid) => {
              const item = items.find((i) => i.id === sid)!;
              const n = due.filter((d) => d.item.id === sid).length;
              return (
                <Link
                  key={sid}
                  href={item.href}
                  className="rounded-full bg-white px-3.5 py-1.5 text-[13px] font-bold text-[#0b1e3a] shadow-sm"
                >
                  {sid} · {n} {pt ? 'cartões' : 'cards'}
                </Link>
              );
            })}
          </div>
        </section>
      ) : null}

      <section>
        <h2 className="font-display text-lg font-extrabold text-[#0b1e3a]">{L.byVolume}</h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {volumes.map((vol) => {
            const vp = sheetsProgress(
              store,
              vol.items.map((i) => i.id),
            );
            const pct = vol.items.length ? Math.round((vp.seen / vol.items.length) * 100) : 0;
            return (
              <Link
                key={vol.id}
                href={`${base}/casa/${licence}/${vol.id}`}
                className="flex items-center gap-4 rounded-[18px] border border-[#d7dee8] bg-white p-4 transition hover:border-amber-300"
              >
                <span className="relative inline-flex items-center justify-center">
                  <ProgressRing pct={pct} />
                  <span className="absolute text-[11px] font-extrabold text-[#0b1e3a]">{pct}%</span>
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-display text-[15px] font-extrabold text-[#0b1e3a]">
                    {pt ? vol.title.pt : vol.title.en}
                  </span>
                  <span className="block text-[12.5px] text-slate-500">
                    {vp.seen} {L.seen} {L.ofSheets} {vol.items.length} {L.sheets.toLowerCase()} ·{' '}
                    {vp.mastered} {L.mastered.toLowerCase()}
                  </span>
                  <span className="block font-mono text-[11px] text-slate-400">{vol.programme}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
