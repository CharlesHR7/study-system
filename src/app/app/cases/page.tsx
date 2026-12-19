import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, FileSearch } from 'lucide-react';

import { getHubUser } from '@/lib/hub/server';
import { CASES } from '@/lib/cases';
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
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.appHome}>
            <ArrowLeft className="h-4 w-4" /> Back to the Lobby
          </Link>
        </Button>
        <div className="mt-3 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0b1e3a]">
            <FileSearch className="h-5 w-5 text-[#f59e0b]" />
          </span>
          <div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0d213f]">Investigation Cases</h1>
            <p className="text-sm text-[#64748b]">
              Known investigations, read with a mechanic&rsquo;s eyes — what happened, what the
              investigation found, and the maintenance lesson that changed the industry.
            </p>
          </div>
        </div>
      </div>

      {CASES.map((c) => (
        <article
          key={c.slug}
          id={`case-${c.slug}`}
          className="rounded-[26px] border border-[#d7dee8] bg-white p-6 shadow-sm"
        >
          <div className="text-xs font-bold uppercase tracking-wide text-[#b45309]">
            {c.aircraft} · {c.year}
          </div>
          <h2 className="mt-1 font-display text-xl font-extrabold tracking-tight text-[#0d213f]">
            {c.title}
          </h2>
          <p className="mt-1 text-sm font-medium text-[#64748b]">{c.theme}</p>

          {c.imageUrl ? (
            <figure className="mt-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.imageUrl}
                alt={c.imageCaption ?? c.title}
                className="w-full rounded-2xl border border-[#d7dee8] object-cover"
                loading="lazy"
              />
              {c.imageCaption ? (
                <figcaption className="mt-2 text-xs leading-relaxed text-[#64748b]">
                  {c.imageCaption}
                </figcaption>
              ) : null}
            </figure>
          ) : null}

          {c.sections.map((s) => (
            <section key={s.heading} className="mt-5">
              <h3 className="text-sm font-bold uppercase tracking-wide text-[#0d213f]">
                {s.heading}
              </h3>
              <p className="mt-1 text-[15px] leading-relaxed text-[#334155]">{s.body}</p>
            </section>
          ))}

          <p className="mt-5 border-t border-[#e2e8f0] pt-3 text-xs text-[#64748b]">
            Source: {c.source} Facts in Hangar 101&rsquo;s own words.
          </p>

          <div className="mt-4 rounded-2xl bg-[#f8fafc] p-4">
            <div className="text-xs font-bold uppercase tracking-wide text-[#0d213f]">
              Related learning
            </div>
            <ul className="mt-2 space-y-2">
              {c.links.map((l) => (
                <li key={l.href + l.label} className="text-sm">
                  <Link href={l.href} className="font-semibold text-[#b45309] underline">
                    {l.label}
                  </Link>{' '}
                  <span className="text-[#64748b]">— {l.why}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
