'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, GraduationCap, Lock } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import type { SheetLicence } from '@/lib/studySheets/data';
import {
  isMastered,
  loadStore,
  sheetsProgress,
  type StudySheetsStore,
} from '@/lib/studySheets/progress';
import { pathLabels, type PathItem, type PathVolume } from './path-ui';

// Página do volume (mock §3 do padrão aprovado): cabeçalho do
// volume, 3 cartões de estatística, separadores Curso · Prática ·
// Exame. O Curso lista as lições por secções do volume com a marca
// de lida/dominada deste aparelho; a Prática abre as três portas
// (prática inteligente das folhas, os meus erros, direto ao banco);
// o Exame apresenta as regras e lança o simulado das folhas e os
// testes do banco.

export function PracticePanel({
  items,
  quizPracticeHref,
  quizExamHref,
  cutPct,
  cutOfficial,
  store,
}: {
  items: PathItem[];
  quizPracticeHref: string;
  quizExamHref: string;
  cutPct: number;
  cutOfficial: boolean;
  store: StudySheetsStore;
}) {
  const { lang } = useLang();
  const L = pathLabels(lang);

  const errorSheets = useMemo(() => {
    const bySheet = new Map<string, number>();
    for (const t of store.telemetry) {
      if (!t.ok) bySheet.set(t.sheetId, (bySheet.get(t.sheetId) ?? 0) + 1);
    }
    return items
      .filter((i) => bySheet.has(i.id))
      .map((i) => ({ item: i, errors: bySheet.get(i.id)! }))
      .sort((a, b) => b.errors - a.errors);
  }, [store, items]);

  const bankDoors = useMemo(() => {
    const seen = new Map<string, { label: string; route: string; count: number }>();
    for (const item of items) {
      for (const b of item.bankLinks) {
        const key = `${b.license}-${b.module}`;
        if (!seen.has(key)) seen.set(key, { label: b.label, route: b.route, count: b.count });
      }
    }
    return Array.from(seen.values());
  }, [items]);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-[18px] border border-[#d7dee8] bg-white p-5">
          <h3 className="font-display text-[15px] font-extrabold text-[#0b1e3a]">
            {L.smartPractice}
          </h3>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">{L.smartPracticeSub}</p>
          <Link
            href={quizPracticeHref}
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-amber-500 px-4 py-2 text-sm font-bold text-[#0b1e3a]"
          >
            {L.startPractice} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="rounded-[18px] border border-[#d7dee8] bg-white p-5">
          <h3 className="font-display text-[15px] font-extrabold text-[#0b1e3a]">{L.mockExam}</h3>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">{L.mockExamSub}</p>
          <p className="mt-2 text-[12.5px] font-semibold text-[#92400e]">
            {L.examRules.split('·')[0]} · {cutPct}% ({cutOfficial ? L.officialCut : L.houseTarget})
          </p>
          <Link
            href={quizExamHref}
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#0b1e3a] px-4 py-2 text-sm font-bold text-white"
          >
            {L.startExam} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="rounded-[18px] border border-[#d7dee8] bg-white p-5">
          <h3 className="font-display text-[15px] font-extrabold text-[#0b1e3a]">{L.myErrors}</h3>
          {errorSheets.length ? (
            <ul className="mt-2 space-y-1.5">
              {errorSheets.slice(0, 5).map(({ item, errors }) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-2 text-[13.5px] font-semibold text-[#0b1e3a] hover:text-[#b45309]"
                  >
                    <span className="rounded-full bg-red-100 px-2 py-0.5 text-[11px] font-extrabold text-red-700">
                      {errors}×
                    </span>
                    <span className="truncate">
                      {item.id} — {item.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">{L.noErrors}</p>
          )}
        </div>
      </div>

      {bankDoors.length ? (
        <section className="rounded-[18px] bg-[#0b1e3a] p-5 text-white">
          <h3 className="flex items-center gap-2 font-display text-[13px] font-extrabold uppercase tracking-[0.14em]">
            <GraduationCap className="h-5 w-5 text-amber-400" /> {L.bankDoors}
          </h3>
          <p className="mt-1.5 text-[13.5px] text-slate-300">{L.bankDoorsSub}</p>
          <div className="mt-3 space-y-2.5">
            {bankDoors.map((b) => (
              <div
                key={b.route}
                className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[12px] bg-white/5 px-4 py-3"
              >
                <span className="min-w-0 flex-1 text-[14.5px] font-medium">
                  {b.label} <span className="text-slate-400">· {b.count}</span>
                </span>
                <Link
                  href={b.route}
                  className="rounded-full bg-amber-500 px-4 py-2 text-sm font-bold text-[#0b1e3a]"
                >
                  {L.practiseTopic}
                </Link>
                <Link
                  href={`${b.route}?mode=test`}
                  className="rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white"
                >
                  {L.topicTest}
                </Link>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

export default function VolumeView({
  licence,
  volume,
  examFacts,
  cutPct,
  cutOfficial,
  base,
}: {
  licence: SheetLicence;
  volume: PathVolume;
  examFacts?: { en: string; pt: string };
  cutPct: number;
  cutOfficial: boolean;
  base: string;
}) {
  const { lang } = useLang();
  const pt = lang === 'pt';
  const L = pathLabels(lang);
  const [store] = useState<StudySheetsStore>(() => loadStore());
  const [tab, setTab] = useState<'curso' | 'pratica' | 'exame'>('curso');

  const items = volume.items;
  const progress = sheetsProgress(
    store,
    items.map((i) => i.id),
  );
  const bank = items.reduce((a, i) => a + i.bankTotal, 0);
  const quizBase = `${base}/casa/${licence}/quiz?volume=${volume.id}`;

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <Link
        href={`${base}/casa/${licence}`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4"
      >
        <ArrowLeft className="h-4 w-4" /> {L.backToHouse}
      </Link>

      <section className="relative overflow-hidden rounded-[24px] bg-[#0b1e3a] text-white">
        <div className="p-6 md:p-8">
          <div className="font-mono text-[12px] font-semibold tracking-[0.1em] text-amber-400">
            {volume.programme}
          </div>
          <h1 className="mt-1.5 font-display text-3xl font-black tracking-tight md:text-4xl">
            {pt ? volume.title.pt : volume.title.en}
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-200">
            {pt ? volume.blurb.pt : volume.blurb.en}
          </p>
        </div>
      </section>

      <div className="grid grid-cols-3 gap-4">
        {[
          [`${progress.seen} / ${items.length}`, L.pagesRead],
          [bank.toLocaleString('en-US'), L.linkedQuestions],
          [examFacts ? (pt ? examFacts.pt : examFacts.en) : '—', L.examFormat],
        ].map(([v, l]) => (
          <div
            key={l}
            className="rounded-[18px] border border-[#d7dee8] bg-white px-4 py-4 text-center md:text-left"
          >
            <div className="font-display text-lg font-extrabold text-[#0b1e3a] md:text-xl">{v}</div>
            <div className="mt-0.5 text-[11.5px] font-medium text-slate-500">{l}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-2 border-b-2 border-[#e7e2d4]">
        {(
          [
            ['curso', L.course],
            ['pratica', L.practice],
            ['exame', L.exam],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`px-4 py-2.5 font-display text-[14px] font-extrabold ${
              tab === id
                ? 'border-b-[3px] border-amber-500 text-[#0b1e3a]'
                : 'text-slate-400 hover:text-[#0b1e3a]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'curso' ? (
        <div className="space-y-6">
          {volume.sections.map((section, si) => (
            <div key={section.id}>
              <div className="mb-2.5 flex flex-wrap items-baseline gap-3">
                <span className="rounded-md bg-amber-500 px-2 py-0.5 font-mono text-[11px] font-bold text-[#0b1e3a]">
                  {L.section.toUpperCase()} {si + 1}
                </span>
                <h2 className="font-display text-lg font-extrabold text-[#0b1e3a]">
                  {pt ? section.title.pt : section.title.en}
                </h2>
                <span className="text-[12px] font-medium text-slate-400">{volume.programme}</span>
              </div>
              <div className="space-y-2">
                {section.items.map((item, li) => {
                  const seen = !!store.seen[item.id];
                  const done = isMastered(store, item.id);
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className={`flex items-center gap-3 rounded-[14px] border px-4 py-3 transition ${
                        seen
                          ? 'border-amber-300 bg-[#fffdf7]'
                          : 'border-[#d7dee8] bg-white hover:border-amber-300'
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[12px] font-bold ${
                          done
                            ? 'bg-emerald-500 text-white'
                            : seen
                              ? 'bg-amber-500 text-[#0b1e3a]'
                              : 'bg-[#e7e2d4] text-slate-500'
                        }`}
                      >
                        {done ? <Check className="h-4 w-4" /> : li + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[14.5px] font-semibold text-[#0b1e3a]">
                          {item.id} · {item.title}
                        </span>
                        <span className="block truncate text-[12px] text-slate-500">{item.en}</span>
                      </span>
                      {item.free ? (
                        <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
                          {L.free}
                        </span>
                      ) : null}
                      <span className="hidden shrink-0 text-[12px] font-medium text-slate-400 md:inline">
                        {item.bankTotal > 0
                          ? `${item.bankTotal} ${L.linkedQuestions}`
                          : L.noBank}
                      </span>
                      {item.locked ? (
                        <Lock className="h-4 w-4 shrink-0 text-[#94a3b8]" />
                      ) : (
                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-300" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {tab === 'pratica' ? (
        <PracticePanel
          items={items}
          quizPracticeHref={`${quizBase}&mode=practice`}
          quizExamHref={`${quizBase}&mode=exam`}
          cutPct={cutPct}
          cutOfficial={cutOfficial}
          store={store}
        />
      ) : null}

      {tab === 'exame' ? (
        <section className="rounded-[20px] border border-[#d7dee8] bg-white p-6">
          <h2 className="font-display text-xl font-extrabold text-[#0b1e3a]">{L.examIntro}</h2>
          <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-slate-600">
            {items.length * 6} {L.examRules} {cutPct}% ({cutOfficial ? L.officialCut : L.houseTarget}).
          </p>
          {examFacts ? (
            <p className="mt-2 text-[14px] text-slate-500">
              {L.realExamNote} {pt ? examFacts.pt : examFacts.en}
            </p>
          ) : null}
          <Link
            href={`${quizBase}&mode=exam`}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0b1e3a] px-6 py-3 font-bold text-white"
          >
            {L.startExam} <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      ) : null}
    </div>
  );
}
