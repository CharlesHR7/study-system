'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Lock } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import { HOUSES, volumesForLicence } from '@/lib/studySheets/volumes';
import type { SheetLicence } from '@/lib/studySheets/data';
import {
  dueCardKeys,
  isMastered,
  loadStore,
  sheetsProgress,
  todayStr,
  type StudySheetsStore,
} from '@/lib/studySheets/progress';
import { pathLabels, type PathItem } from './path-ui';

// Entrada das casas (mock §1 do padrão aprovado, 20/dez/2026): o
// aluno escolhe a casa (a licença), vê a sua casa marcada, retoma
// de onde parou e lê os contadores reais deste aparelho (folhas
// lidas, questões feitas, precisão, dominadas) — progresso local,
// sem telemetria central inventada.

export default function HouseEntry({
  items,
  access,
  base,
}: {
  items: PathItem[];
  access: SheetLicence[] | 'all';
  base: string;
}) {
  const { lang } = useLang();
  const pt = lang === 'pt';
  const L = pathLabels(lang);
  const [store] = useState<StudySheetsStore>(() => loadStore());

  const byLicence = useMemo(() => {
    const map = new Map<SheetLicence, PathItem[]>();
    for (const house of HOUSES) {
      map.set(
        house.licence,
        items.filter((i) => i.licences.includes(house.licence)),
      );
    }
    return map;
  }, [items]);

  const allIds = useMemo(() => items.map((i) => i.id), [items]);
  const progress = sheetsProgress(store, allIds);
  const dueCount = dueCardKeys(store, todayStr()).length;

  // Continuar: a folha lida mais recentemente neste aparelho.
  const lastSeen = useMemo(() => {
    const seen = Object.entries(store.seen).sort((a, b) => (a[1] < b[1] ? 1 : -1));
    for (const [id] of seen) {
      const item = items.find((i) => i.id === id);
      if (item && !item.locked) return item;
    }
    return undefined;
  }, [store, items]);

  const hasAccess = (licence: SheetLicence) =>
    access === 'all' || access.includes(licence);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
          Study Sheets · {HOUSES.length} {pt ? 'licenças' : 'licences'}
        </div>
        <h1 className="mt-1.5 font-display text-3xl font-black tracking-tight text-[#0b1e3a] md:text-4xl">
          {L.chooseHouse}
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-600">
          {L.chooseHouseSub}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HOUSES.map((house) => {
          const houseItems = byLicence.get(house.licence) ?? [];
          const vols = volumesForLicence(house.licence);
          const bank = houseItems.reduce((a, i) => a + i.bankTotal, 0);
          const hp = sheetsProgress(
            store,
            houseItems.map((i) => i.id),
          );
          const pct = houseItems.length ? Math.round((hp.seen / houseItems.length) * 100) : 0;
          const mine = hasAccess(house.licence);
          return (
            <Link
              key={house.licence}
              href={`${base}/casa/${house.licence}`}
              className={`group relative flex flex-col rounded-[20px] border-2 bg-white p-5 shadow-[0_8px_28px_rgba(13,33,63,0.06)] transition hover:shadow-md ${
                mine ? 'border-[#f59e0b]' : 'border-[#d7dee8] hover:border-amber-300'
              }`}
            >
              {mine ? (
                <span className="absolute right-4 top-4 rounded-full bg-[#0b1e3a] px-2.5 py-1 text-[10px] font-extrabold tracking-[0.1em] text-white">
                  {L.yourHouse}
                </span>
              ) : null}
              <span className="font-display text-[34px] font-black leading-none text-[#0b1e3a]">
                {house.code}
              </span>
              <span className="mt-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#b45309]">
                {pt ? house.sub.pt : house.sub.en}
              </span>
              <span className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-slate-600">
                {pt ? house.blurb.pt : house.blurb.en}
              </span>
              <span className="mt-3 text-[12px] font-semibold text-slate-500">
                {vols.length} {L.volumes} · {houseItems.length} {L.sheets} ·{' '}
                {bank.toLocaleString('en-US')} {L.linkedQuestions}
              </span>
              <span className="mt-3 block h-2 overflow-hidden rounded-full bg-[#e7e2d4]">
                <span className="block h-full rounded-full bg-amber-500" style={{ width: `${pct}%` }} />
              </span>
              <span className="mt-2 flex items-center justify-between text-[12px] font-bold text-[#0b1e3a]">
                <span>
                  {hp.seen}/{houseItems.length} {L.sheetsRead.toLowerCase()}
                </span>
                <span className="inline-flex items-center gap-1 text-[#b45309]">
                  {hp.seen > 0 ? L.continueBtn : L.open} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </span>
              {!mine ? (
                <span className="mt-2 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-slate-400">
                  <Lock className="h-3.5 w-3.5" /> {L.locked}
                </span>
              ) : null}
            </Link>
          );
        })}
      </div>

      {lastSeen ? (
        <div className="flex flex-wrap items-center gap-4 rounded-[20px] bg-[#0b1e3a] px-5 py-4 text-white">
          <div className="min-w-0 flex-1">
            <div className="font-display text-[15px] font-extrabold">{L.continueWhere}</div>
            <div className="truncate text-[13px] text-slate-300">
              {lastSeen.id} — {lastSeen.title} · {lastSeen.world}
            </div>
          </div>
          <Link
            href={lastSeen.href}
            className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-5 py-2.5 text-sm font-bold text-[#0b1e3a]"
          >
            {L.continueBtn} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : null}

      <div className="grid grid-cols-2 gap-4 rounded-[20px] border border-[#d7dee8] bg-white px-5 py-4 md:grid-cols-5">
        {[
          [String(progress.seen), L.sheetsRead],
          [String(progress.answered), L.questionsDone],
          [progress.accuracy !== null ? `${progress.accuracy}%` : '—', L.accuracy],
          [String(progress.mastered), L.mastered],
          [String(dueCount), L.dueToday],
        ].map(([v, l]) => (
          <div key={l} className="text-center md:text-left">
            <div className="font-mono text-xl font-bold text-[#0b1e3a]">{v}</div>
            <div className="text-[11.5px] font-medium text-slate-500">{l}</div>
          </div>
        ))}
      </div>

      {dueCount > 0 ? (
        <p className="flex items-center gap-2 text-sm font-semibold text-[#92400e]">
          <Check className="h-4 w-4" /> {dueCount} {L.dueToday} — {L.reviewDue}.
        </p>
      ) : null}
    </div>
  );
}
