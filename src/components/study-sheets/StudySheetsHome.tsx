'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, FileText, Layers, Lock } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import { SHEET_COURSES, type SheetLicence } from '@/lib/studySheets/data';
import {
  dueCardKeys,
  isMastered,
  loadStore,
  saveStore,
  scheduleCard,
  sheetsProgress,
  todayStr,
  type StudySheetsStore,
} from '@/lib/studySheets/progress';
import CourseHeader from './CourseHeader';
import { ROUTES } from '@/lib/routes';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

// Casa das Study Sheets dentro da app (20/dez/2026): as 79 folhas
// Compass promovidas — organizadas por licença (o tronco comum entra
// nas quatro), com a revisão do dia no topo, o progresso local e o
// cadeado honesto nas folhas fora do passe/pack do aluno.

export type SheetListItem = {
  id: string;
  slug: string;
  title: string;
  en: string;
  world: string;
  licences: SheetLicence[];
  free: boolean;
  artFile: string;
  cards: { front: string; back: string }[];
};

const TABS: { id: SheetLicence | 'all'; en: string; pt: string }[] = [
  { id: 'all', en: 'All sheets', pt: 'Todas as folhas' },
  { id: 'ame', en: 'AME (TC)', pt: 'AME (TC)' },
  { id: 'faa', en: 'FAA A&P', pt: 'FAA A&P' },
  { id: 'anac', en: 'ANAC MMA', pt: 'ANAC MMA' },
  { id: 'easa', en: 'EASA Part-66', pt: 'EASA Part-66' },
];

export default function StudySheetsHome({
  items,
  access,
}: {
  items: SheetListItem[];
  access: SheetLicence[] | 'all';
}) {
  const { lang } = useLang();
  const pt = lang === 'pt';
  const [tab, setTab] = useState<SheetLicence | 'all'>('all');
  const [store, setStore] = useState<StudySheetsStore>(() => loadStore());
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const today = todayStr();

  const hasAccess = (item: SheetListItem) =>
    item.free || access === 'all' || item.licences.some((l) => access.includes(l));

  const visible = useMemo(
    () => (tab === 'all' ? items : items.filter((i) => i.licences.includes(tab))),
    [items, tab],
  );

  const due = useMemo(() => {
    const keys = dueCardKeys(store, today);
    return keys
      .map((key) => {
        const [sid, idxRaw] = key.split(':');
        const item = items.find((i) => i.id === sid);
        const idx = Number(idxRaw);
        if (!item || !item.cards[idx]) return null;
        return { key, item, card: item.cards[idx] };
      })
      .filter((x): x is NonNullable<typeof x> => !!x);
  }, [store, items, today]);

  // Cabeçalho de curso (20/dez/2026): o separador ativo é o curso —
  // nome + assunto em grande, arte do tema, factos do exame quando a
  // casa os tem, começar/continuar e contadores deste curso.
  const courseInfo = tab === 'all' ? null : SHEET_COURSES[tab];
  const heroId = courseInfo?.heroSheetId ?? 'C01';
  const heroArt = items.find((i) => i.id === heroId)?.artFile ?? visible[0]?.artFile;
  const progress = sheetsProgress(
    store,
    visible.map((i) => i.id),
  );
  const nextItem = visible.find((i) => !isMastered(store, i.id)) ?? visible[0];
  const allMastered = visible.length > 0 && visible.every((i) => isMastered(store, i.id));
  const ctaHref = nextItem
    ? hasAccess(nextItem)
      ? ROUTES.compassSheet(nextItem.slug)
      : `/app/compass/sheets/${nextItem.slug}?locked=1`
    : undefined;
  const ctaLabel = allMastered
    ? pt
      ? 'Rever o curso'
      : 'Review the course'
    : progress.seen === 0 && progress.answered === 0
      ? pt
        ? 'Começar o curso'
        : 'Start the course'
      : pt
        ? 'Continuar'
        : 'Continue';

  const grade = (key: string, correct: boolean) => {
    const next = {
      ...store,
      cards: { ...store.cards, [key]: scheduleCard(store.cards[key], correct, today) },
    };
    setStore(next);
    saveStore(next);
    setFlipped((f) => ({ ...f, [key]: false }));
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.compass}>
            <ArrowLeft className="h-4 w-4" /> {pt ? 'Voltar à Bússola' : 'Back to Compass'}
          </Link>
        </Button>
      </div>

      <CourseHeader
        name={courseInfo?.name ?? 'Study Sheets'}
        subject={
          courseInfo
            ? pt
              ? courseInfo.subject.pt
              : courseInfo.subject.en
            : pt
              ? 'O passo 1 do método: a folha ensina → o banco treina → o simulado prova. Um tópico por folha, com o caso real, a pegadinha marcada e a revisão que volta.'
              : 'Step 1 of the method: the sheet teaches → the bank trains → the mock proves it. One topic per sheet, with the real case, the marked trap and review that comes back.'
        }
        examFacts={
          courseInfo?.examFacts ? (pt ? courseInfo.examFacts.pt : courseInfo.examFacts.en) : undefined
        }
        artFile={heroArt}
        total={visible.length}
        progress={progress}
        ctaHref={ctaHref}
        ctaLabel={ctaLabel}
        pt={pt}
      />

      {due.length > 0 ? (
        <section className="rounded-[24px] border border-amber-200 bg-amber-50 p-5">
          <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-amber-900">
            <Layers className="h-5 w-5" />
            {pt ? 'Revisão de hoje' : "Today's review"} ({due.length})
          </h2>
          <div className="mt-3 space-y-3">
            {due.slice(0, 12).map(({ key, item, card }) => (
              <div key={key} className="rounded-xl bg-white px-4 py-3">
                <div className="text-[11px] font-bold uppercase tracking-wide text-[#64748b]">
                  {item.id} — {item.title}
                </div>
                <p className="mt-1 text-[15px] font-medium text-[#0d213f]">{card.front}</p>
                {flipped[key] ? (
                  <>
                    <p className="mt-1.5 text-sm text-slate-600">{card.back}</p>
                    <div className="mt-2 flex gap-2">
                      <button
                        type="button"
                        onClick={() => grade(key, true)}
                        className="rounded-full bg-emerald-600 px-3 py-1 text-sm font-semibold text-white"
                      >
                        {pt ? 'Eu sabia' : 'I knew it'}
                      </button>
                      <button
                        type="button"
                        onClick={() => grade(key, false)}
                        className="rounded-full bg-red-500 px-3 py-1 text-sm font-semibold text-white"
                      >
                        {pt ? 'Errei' : 'I missed it'}
                      </button>
                    </div>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setFlipped((f) => ({ ...f, [key]: true }))}
                    className="mt-2 rounded-full border border-slate-300 px-3 py-1 text-sm font-semibold text-[#0d213f]"
                  >
                    {pt ? 'Virar cartão' : 'Flip card'}
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <div className="flex flex-wrap gap-2">
        {TABS.map((tb) => (
          <button
            key={tb.id}
            type="button"
            onClick={() => setTab(tb.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${
              tab === tb.id
                ? 'bg-[#0d213f] text-white'
                : 'border border-[#d7dee8] bg-white text-[#0d213f]'
            }`}
          >
            {pt ? tb.pt : tb.en}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {visible.map((s) => {
          const open = hasAccess(s);
          const done = isMastered(store, s.id);
          const row = (
            <Card className="rounded-[30px] border-[#d7dee8] bg-white transition-all hover:bg-[#f7f8fa] hover:shadow-md">
              <CardContent className="flex items-center gap-3 py-4">
                <FileText className="h-5 w-5 shrink-0 text-[#d97706]" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-[#0d213f]">
                    {s.id} — {s.title}
                  </span>
                  <span className="block truncate text-xs text-[#64748b]">
                    {s.world} · {s.en}
                  </span>
                </span>
                {s.free ? (
                  <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
                    {pt ? 'GRÁTIS' : 'FREE'}
                  </span>
                ) : null}
                {done ? (
                  <span className="flex shrink-0 items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-800">
                    <Check className="h-3 w-3" /> {pt ? 'DOMINADA' : 'MASTERED'}
                  </span>
                ) : null}
                {!open ? <Lock className="h-4 w-4 shrink-0 text-[#94a3b8]" /> : null}
              </CardContent>
            </Card>
          );
          return open ? (
            <Link key={s.id} href={ROUTES.compassSheet(s.slug)} className="block">
              {row}
            </Link>
          ) : (
            <Link
              key={s.id}
              href={`/app/compass/sheets/${s.slug}?locked=1`}
              className="block"
            >
              {row}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
