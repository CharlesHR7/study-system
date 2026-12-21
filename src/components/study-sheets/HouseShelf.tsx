'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Lock } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import { SHEET_COURSES, type SheetLicence } from '@/lib/studySheets/data';
import { HOUSES, type SheetVolume } from '@/lib/studySheets/volumes';
import { loadStore, sheetsProgress, type StudySheetsStore } from '@/lib/studySheets/progress';
import { pathLabels, type PathItem } from './path-ui';

// Prateleira da casa (mock §2 do padrão aprovado): um cartão por
// volume (na FAA, um por handbook oficial), com o progresso local,
// as questões ligadas e a faixa honesta do que é avulso vs. bundle
// — os preços vêm do servidor (famílias/checkout), nada é escrito
// à mão aqui.

export type ShelfPricing = {
  // Pack avulso: deixou de ser vendido a 21/dez/2026 — sem estes
  // campos, o cartão "avulso" não renderiza (só o passe/bundle).
  packPrice?: string;
  packHref?: string;
  bundleName?: string;
  bundlePriceLine?: string;
  bundleHref?: string;
};

export default function HouseShelf({
  licence,
  items,
  volumes,
  access,
  base,
  pricing,
}: {
  licence: SheetLicence;
  items: PathItem[];
  volumes: SheetVolume[];
  access: SheetLicence[] | 'all';
  base: string;
  pricing: ShelfPricing;
}) {
  const { lang } = useLang();
  const pt = lang === 'pt';
  const L = pathLabels(lang);
  const [store] = useState<StudySheetsStore>(() => loadStore());
  const house = HOUSES.find((h) => h.licence === licence)!;
  const course = SHEET_COURSES[licence];
  const mine = access === 'all' || access.includes(licence);
  const houseProgress = sheetsProgress(
    store,
    items.map((i) => i.id),
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <Link
          href={base}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4"
        >
          <ArrowLeft className="h-4 w-4" /> {L.chooseHouse}
        </Link>
      </div>

      <section className="overflow-hidden rounded-[24px] bg-[#0b1e3a] text-white shadow-[0_8px_28px_rgba(13,33,63,0.12)]">
        <div className="p-6 md:p-8">
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
            {pt ? house.sub.pt : house.sub.en} · Study Sheets
          </div>
          <h1 className="mt-2 font-display text-3xl font-black tracking-tight md:text-4xl">
            {course.name}
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-200">
            {pt ? course.subject.pt : course.subject.en}
          </p>
          {course.examFacts ? (
            <p className="mt-3 border-l-[3px] border-amber-400 pl-3 text-sm font-medium text-amber-200">
              {pt ? course.examFacts.pt : course.examFacts.en}
            </p>
          ) : null}
          <div className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
            <span>
              <b className="block font-display text-2xl font-extrabold leading-none">
                {houseProgress.seen}/{items.length}
              </b>
              <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300">
                {L.sheetsRead}
              </span>
            </span>
            <span>
              <b className="block font-display text-2xl font-extrabold leading-none">
                {houseProgress.mastered}
              </b>
              <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300">
                {L.mastered}
              </span>
            </span>
            <span>
              <b className="block font-display text-2xl font-extrabold leading-none">
                {items.reduce((a, i) => a + i.bankTotal, 0).toLocaleString('en-US')}
              </b>
              <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300">
                {L.linkedQuestions}
              </span>
            </span>
          </div>
          <div className="mt-6">
            <Link
              href={`${base}/casa/${licence}/pratica`}
              className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-3 font-bold text-[#0b1e3a] transition hover:bg-amber-400"
            >
              {L.practiceHub} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <h2 className="font-display text-xl font-extrabold text-[#0b1e3a]">{L.shelfTitle}</h2>

      <div className="grid gap-4 md:grid-cols-2">
        {volumes.map((vol) => {
          const volItems = items.filter((i) => vol.sheetIds.includes(i.id));
          const vp = sheetsProgress(
            store,
            volItems.map((i) => i.id),
          );
          const pct = volItems.length ? Math.round((vp.seen / volItems.length) * 100) : 0;
          const bank = volItems.reduce((a, i) => a + i.bankTotal, 0);
          return (
            <div
              key={vol.id}
              className="flex flex-col overflow-hidden rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]"
            >
              <div className="bg-[#0b1e3a] px-5 py-4 text-white">
                <div className="font-mono text-[11.5px] font-semibold tracking-[0.08em] text-amber-400">
                  {vol.programme}
                </div>
                <h3 className="mt-1 font-display text-[22px] font-black uppercase leading-none">
                  {pt ? vol.title.pt : vol.title.en}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300">
                  {pt ? vol.blurb.pt : vol.blurb.en}
                </p>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="text-[12.5px] font-semibold text-slate-500">
                  {volItems.length} {L.sheets} · {bank.toLocaleString('en-US')} {L.linkedQuestions}
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#e7e2d4]">
                  <div className="h-full rounded-full bg-amber-500" style={{ width: `${pct}%` }} />
                </div>
                <div className="mt-2 text-[12px] font-bold text-[#0b1e3a]">
                  {pct}% {L.seen} · {vp.mastered} {L.mastered.toLowerCase()}
                </div>
                <div className="mt-4 flex items-center gap-3">
                  {!mine ? (
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-slate-400">
                      <Lock className="h-3.5 w-3.5" /> {L.locked}
                    </span>
                  ) : null}
                  <Link
                    href={`${base}/casa/${licence}/${vol.id}`}
                    className="ml-auto inline-flex items-center gap-2 rounded-full bg-[#0b1e3a] px-5 py-2.5 text-sm font-bold text-white"
                  >
                    {vp.seen > 0 ? L.continueBtn : L.open} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Passe/bundle — a conta honesta da prateleira (o pack avulso
          saiu de venda a 21/dez/2026; o cartão dele só renderiza se
          o servidor voltar a passar preço/href). */}
      <div className="grid gap-4 md:grid-cols-2">
        {pricing.packPrice && pricing.packHref ? (
        <div className="rounded-[20px] border border-[#d7dee8] bg-white p-5">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-500">
            {L.apart}
          </div>
          <p className="mt-2 text-[14px] leading-relaxed text-slate-600">{L.packText}</p>
          <div className="mt-3 font-mono text-2xl font-bold text-[#0b1e3a]">
            {pricing.packPrice} <small className="font-sans text-sm font-medium text-slate-500">/ 12 {pt ? 'meses' : 'months'}</small>
          </div>
          <Link
            href={pricing.packHref}
            className="mt-4 inline-block rounded-full border-[1.5px] border-[#0b1e3a] px-5 py-2.5 text-sm font-bold text-[#0b1e3a]"
          >
            {L.apart} — {course.name}
          </Link>
        </div>
        ) : null}
        {pricing.bundleName && pricing.bundlePriceLine ? (
          <div className="rounded-[20px] bg-[#0b1e3a] p-5 text-white">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-400">
              {L.inBundle} — {pricing.bundleName}
            </div>
            <p className="mt-2 text-[14px] leading-relaxed text-slate-300">
              {L.includedInPass}
            </p>
            <div className="mt-3 font-mono text-2xl font-bold">{pricing.bundlePriceLine}</div>
            {pricing.bundleHref ? (
              <Link
                href={pricing.bundleHref}
                className="mt-4 inline-block rounded-full bg-amber-500 px-5 py-2.5 text-sm font-bold text-[#0b1e3a]"
              >
                {pricing.bundleName}
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
