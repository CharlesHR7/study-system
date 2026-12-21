import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, FileSearch } from 'lucide-react';

import { getHubUser } from '@/lib/hub/server';
import { CASES, caseAgencies } from '@/lib/cases';
import { CasesExplorer } from '@/components/cases/CasesExplorer';
import { ROUTES } from '@/lib/routes';
import { Button } from '@/components/ui/button';

export const dynamic = 'force-dynamic';

/**
 * Cases — investigações conhecidas lidas com olhos de mecânico
 * (protótipo 19/dez/2026, branch cases-aloha-prototipo, SEM
 * merge/deploy). SUPERFÍCIE EDITORIAL: inglês fixo, como History e
 * News. Casos em código (src/lib/cases.ts) até o formato provar
 * valor; cada caso liga ao estudo onde tecnicamente justificado.
 */
export default async function CasesPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Button asChild variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
          <Link href={ROUTES.appHome}>
            <ArrowLeft className="h-4 w-4" /> Back to the Lobby
          </Link>
        </Button>
        <div className="mt-3 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0b1e3a]">
            <FileSearch className="h-5 w-5 text-amber-400" />
          </span>
          <div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0b1e3a]">Investigation Cases</h1>
            <p className="text-sm text-[#64748b]">
              Known investigations, read with a mechanic&rsquo;s eyes — what happened, what the
              investigation found, and the maintenance lesson that changed the industry.
            </p>
            <p className="mt-1 text-sm">
              <Link href="/investigation-cases" className="font-semibold text-[#b45309]">Open the public Cases →</Link>
            </p>
          </div>
        </div>
      </div>

      <CasesExplorer cases={CASES} agencies={caseAgencies()} />
    </div>
  );
}
