import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, Landmark } from 'lucide-react';

import { getHubUser } from '@/lib/hub/server';
import { getHistoryTimeline } from '@/lib/editorial';
import { ROUTES } from '@/lib/routes';
import { Button } from '@/components/ui/button';

export const dynamic = 'force-dynamic';

const CATEGORY_LABEL: Record<string, string> = {
  manufacturer: 'Manufacturer',
  aircraft: 'Aircraft',
  event: 'Milestone',
};

/**
 * History of Aviation — seção editorial do Hangar 101 (Charles,
 * 2026-11-29). Fabricantes e aeronaves em ordem cronológica, formato
 * linha do tempo. SUPERFÍCIE EDITORIAL: inglês fixo em qualquer idioma
 * da interface (regra dele). Entradas da equipe, pelo painel admin.
 * Sem entradas (ou antes do SQL), mostra o estado vazio desenhado.
 */
export default async function HistoryOfAviationPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const entries = await getHistoryTimeline();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.appHome}>
            <ArrowLeft className="h-4 w-4" /> Back to the Lobby
          </Link>
        </Button>
        <div className="mt-3 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0b1e3a]">
            <Landmark className="h-5 w-5 text-[#f59e0b]" />
          </span>
          <div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0d213f]">History of Aviation</h1>
            <p className="text-sm text-[#64748b]">Manufacturers and aircraft, in chronological order.</p>
          </div>
        </div>
      </div>

      {entries.length === 0 ? (
        <div className="rounded-[26px] border border-[#d7dee8] bg-white p-8 text-center shadow-sm">
          <div className="font-semibold text-[#0d213f]">The timeline is being built</div>
          <p className="mx-auto mt-1 max-w-md text-sm text-[#64748b]">
            This section is ready and waiting — the first entries, from the earliest manufacturers
            and aircraft onward, are coming.
          </p>
        </div>
      ) : (
        <div className="relative ml-2 space-y-6 border-l-2 border-[#d7dee8] pl-8">
          {entries.map((e) => (
            <article key={e.id} className="relative">
              <span className="absolute -left-[41px] top-5 h-4 w-4 rounded-full border-[3px] border-[#f59e0b] bg-white" />
              <div className="rounded-[26px] border border-[#d7dee8] bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-2xl font-extrabold text-[#0b1e3a]">{e.year}</span>
                  <span className="rounded-full bg-[#eef1f5] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#64748b]">
                    {CATEGORY_LABEL[e.category] ?? 'Milestone'}
                  </span>
                </div>
                <h2 className="mt-1 font-display text-lg font-bold text-[#0d213f]">{e.title}</h2>
                {e.imageUrl && (
                  <figure className="mt-3">
                    <img
                      src={e.imageUrl}
                      alt={e.imageCaption ?? e.title}
                      className="w-full rounded-2xl border border-[#d7dee8] object-cover"
                    />
                    {e.imageCaption && (
                      <figcaption className="mt-2 text-xs leading-relaxed text-[#64748b]">{e.imageCaption}</figcaption>
                    )}
                  </figure>
                )}
                <div className="mt-2 space-y-3 text-[15px] leading-relaxed text-[#334155]">
                  {e.body.split(/\n\s*\n/).map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
