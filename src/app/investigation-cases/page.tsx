import type { Metadata } from 'next';
import Link from 'next/link';
import { FileSearch } from 'lucide-react';

import { CASES, caseAgencies } from '@/lib/cases';
import { CasesExplorer } from '@/components/cases/CasesExplorer';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';

// ISR (23/dez/2026, auditoria de CPU da Vercel): os casos vêm do
// registo em memória — regenera no máximo 1×/hora.
export const revalidate = 3600;

const TITLE = 'Investigation Cases';
const DESCRIPTION =
  'Known accident and incident investigations read with a mechanic’s eyes: what happened, what the investigation found, and the maintenance lesson — from official reports.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://hangar101.app/investigation-cases' },
  openGraph: { type: 'website', title: `${TITLE} • Hangar 101`, description: DESCRIPTION, url: 'https://hangar101.app/investigation-cases' },
};

/**
 * Investigation Cases públicos (Charles, 19/dez/2026): os mesmos
 * casos do /app/cases, legíveis sem login e indexáveis. Tom sóbrio
 * inalterado; filtros por agência e MRM são os do explorador
 * partilhado; cada caso tem página própria.
 */
export default function PublicCasesPage() {
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader />
      <main className="page-shell mx-auto w-full max-w-3xl flex-1 space-y-6 py-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0b1e3a]">
              <FileSearch className="h-5 w-5 text-amber-400" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0b1e3a]">Investigation Cases</h1>
              <p className="text-sm text-[#64748b]">
                Known investigations, read with a mechanic&rsquo;s eyes — what happened, what the
                investigation found, and the maintenance lesson that changed the industry.
              </p>
            </div>
          </div>
          <p className="mt-3 text-sm text-[#64748b]">
            {CASES.length} cases from official investigation reports.{' '}
            <Link href="/aviation-news" className="font-semibold text-[#b45309]">Aviation News</Link>
            {' · '}
            <Link href="/aviation-history" className="font-semibold text-[#b45309]">History of Aviation</Link>
            {' · '}
            <Link href="/editorial-policy" className="font-semibold text-[#b45309]">Editorial policy</Link>
          </p>
        </div>

        <CasesExplorer
          cases={CASES}
          agencies={caseAgencies()}
          publicCaseLinks
        />

        <div className="rounded-[24px] bg-[#0b1e3a] shadow-[0_8px_28px_rgba(13,33,63,0.12)] p-6 text-white">
          <div className="font-display text-lg font-bold">Learn the lessons behind the cases</div>
          <p className="mt-1 text-sm text-slate-200">
            Inspection, Human Factors, Fuel Tank Safety and more — training courses and commented
            question banks — try the free demo, no card.
          </p>
          <div className="mt-3 flex flex-wrap gap-3 text-sm font-bold">
            <Link href="/auth/register?source=investigation_cases" className="rounded-full bg-amber-500 px-4 py-2 text-[#0b1e3a] transition hover:bg-amber-400">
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
