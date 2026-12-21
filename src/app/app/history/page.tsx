import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, Landmark } from 'lucide-react';

import { getHubUser } from '@/lib/hub/server';
import { getHistoryTimeline } from '@/lib/editorial';
import { ROUTES } from '@/lib/routes';
import { Button } from '@/components/ui/button';
import HistoryTimeline from '@/components/history/HistoryTimeline';

export const dynamic = 'force-dynamic';

/**
 * History of Aviation — seção editorial do Hangar 101 (Charles,
 * 2026-11-29). Fabricantes e aeronaves em ordem cronológica, formato
 * linha do tempo. SUPERFÍCIE EDITORIAL: inglês fixo em qualquer idioma
 * da interface (regra dele). Entradas da equipe, pelo painel admin.
 * Sem entradas (ou antes do SQL), mostra o estado vazio desenhado.
 *
 * Desde 3/dez/2026 (dono): os itens expandem e retraem no lugar
 * (padrão das fichas do Compass) e a entrada mais recente fica em
 * evidência no topo, aberta — ver HistoryTimeline. A lista em si
 * mora no componente cliente; aqui só se busca e serializa.
 */
export default async function HistoryOfAviationPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const entries = await getHistoryTimeline();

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
            <Landmark className="h-5 w-5 text-amber-400" />
          </span>
          <div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0b1e3a]">History of Aviation</h1>
            <p className="text-sm text-[#64748b]">Aircraft, manufacturers, airlines and milestones — browse by development line, filter by era, or search the whole story.</p>
            <p className="mt-1 text-sm">
              <Link href="/aviation-history" className="font-semibold text-[#b45309]">Open the public History →</Link>
            </p>
          </div>
        </div>
      </div>

      {entries.length === 0 ? (
        <div className="rounded-[20px] border border-[#d7dee8] bg-white p-8 text-center shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <div className="font-semibold text-[#0b1e3a]">The timeline is being built</div>
          <p className="mx-auto mt-1 max-w-md text-sm text-[#64748b]">
            This section is ready and waiting — the first entries, from the earliest manufacturers
            and aircraft onward, are coming.
          </p>
        </div>
      ) : (
        <HistoryTimeline
          entries={entries.map((e) => ({ ...e, createdAt: e.createdAt.toISOString() }))}
        />
      )}
    </div>
  );
}
