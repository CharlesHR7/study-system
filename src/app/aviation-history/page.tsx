import type { Metadata } from 'next';
import Link from 'next/link';
import { Landmark } from 'lucide-react';

import { getHistoryTimeline } from '@/lib/editorial';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import HistoryTimeline from '@/components/history/HistoryTimeline';

// ISR (23/dez/2026, auditoria de CPU da Vercel): listagem pública de
// conteúdo quase estático — regenera no máximo 1×/hora.
export const revalidate = 3600;

const TITLE = 'History of Aviation';
const DESCRIPTION =
  'Aircraft, manufacturers, airlines and milestones — the story of flight, entry by entry, with From the manual study windows into period aircraft manuals.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://hangar101.app/aviation-history' },
  openGraph: { type: 'website', title: `${TITLE} • Hangar 101`, description: DESCRIPTION, url: 'https://hangar101.app/aviation-history' },
};

/**
 * History of Aviation pública (Charles, 19/dez/2026): as mesmas
 * entradas do /app/history, legíveis sem login e indexáveis — quem
 * procura uma aeronave no Google pode cair aqui. Filtros por nação,
 * fabricante, função e era são os do portal logado (HistoryTimeline
 * partilhado); cada entrada tem página própria.
 */
export default async function PublicHistoryPage() {
  const entries = await getHistoryTimeline();

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader />
      <main className="page-shell mx-auto w-full max-w-3xl flex-1 space-y-6 py-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0b1e3a]">
              <Landmark className="h-5 w-5 text-amber-400" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0b1e3a]">History of Aviation</h1>
              <p className="text-sm text-[#64748b]">
                Aircraft, manufacturers, airlines and milestones — browse by nation, manufacturer or role, filter by era, or search the whole story.
              </p>
            </div>
          </div>
          <p className="mt-3 text-sm text-[#64748b]">
            {entries.length} entries, written by the Hangar 101 team.{' '}
            <Link href="/aviation-news" className="font-semibold text-[#b45309]">Aviation News</Link>
            {' · '}
            <Link href="/investigation-cases" className="font-semibold text-[#b45309]">Investigation Cases</Link>
          </p>
        </div>

        {entries.length === 0 ? (
          <div className="rounded-[20px] border border-[#d7dee8] bg-white p-8 text-center shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <div className="font-semibold text-[#0b1e3a]">The timeline is being built</div>
            <p className="mx-auto mt-1 max-w-md text-sm text-[#64748b]">The first entries are on their way.</p>
          </div>
        ) : (
          <HistoryTimeline
            entries={entries.map((e) => ({ ...e, createdAt: e.createdAt.toISOString() }))}
            publicEntryLinks
          />
        )}

        <div className="rounded-[24px] bg-[#0b1e3a] shadow-[0_8px_28px_rgba(13,33,63,0.12)] p-6 text-white">
          <div className="font-display text-lg font-bold">Studying for a maintenance licence?</div>
          <p className="mt-1 text-sm text-slate-200">
            Commented question banks for AME, A&amp;P, MMA and Part-66 — try the free demo, no card.
          </p>
          <div className="mt-3 flex flex-wrap gap-3 text-sm font-bold">
            <Link href="/auth/register?source=history" className="rounded-full bg-amber-500 px-4 py-2 text-[#0b1e3a] transition hover:bg-amber-400">
              Create a free account
            </Link>
            <Link href="/handbook" className="rounded-full border border-white/40 px-4 py-2">
              Free licence handbooks
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
