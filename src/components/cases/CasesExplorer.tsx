'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

import type { InvestigationCase } from '@/lib/cases';

/**
 * Investigation Cases — cartões colapsáveis + filtro por agência
 * (Charles, 19/dez/2026: texto corrido na página toda era pesado).
 * Colapsado: foto, título, aeronave/ano, agência, lição numa linha.
 * Expandido: secções completas + fonte + Related learning.
 * Deep link /app/cases#case-<slug> (cartões de referência no
 * Training) abre esse caso expandido, mesmo com filtro ativo.
 */
export function CasesExplorer({
  cases,
  agencies,
  publicCaseLinks = false,
}: {
  cases: InvestigationCase[];
  agencies: { agency: string; count: number }[];
  /** Liga cada caso à sua página pública (portal, 19/dez/2026). */
  publicCaseLinks?: boolean;
}) {
  const [agency, setAgency] = useState<string | null>(null);
  const [mrmOnly, setMrmOnly] = useState(false);
  const [open, setOpen] = useState<Set<string>>(new Set());

  const openFromHash = useCallback(() => {
    const m = window.location.hash.match(/^#case-(.+)$/);
    if (!m) return;
    const slug = m[1];
    if (!cases.some((c) => c.slug === slug)) return;
    setAgency(null);
    setMrmOnly(false);
    setOpen((prev) => new Set(prev).add(slug));
    requestAnimationFrame(() => {
      document.getElementById(`case-${slug}`)?.scrollIntoView({ block: 'start' });
    });
  }, [cases]);

  useEffect(() => {
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, [openFromHash]);

  const mrmCount = cases.filter((c) => c.mrmLens).length;
  const visible = useMemo(
    () =>
      cases.filter(
        (c) => (!agency || c.agency === agency) && (!mrmOnly || c.mrmLens),
      ),
    [cases, agency, mrmOnly],
  );

  const toggle = (slug: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });

  const chip = (label: string, active: boolean, onClick: () => void) => (
    <button
      key={label}
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
        active
          ? 'border-[#0b1e3a] bg-[#0b1e3a] text-white'
          : 'border-[#d7dee8] bg-white text-[#334155] hover:border-[#b45309] hover:text-[#b45309]'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="space-y-4">
      <div
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
        role="group"
        aria-label="Filter by investigating agency"
      >
        {chip(`All agencies · ${cases.length}`, agency === null, () => setAgency(null))}
        {agencies.map((a) =>
          chip(`${a.agency} · ${a.count}`, agency === a.agency, () =>
            setAgency(agency === a.agency ? null : a.agency),
          ),
        )}
        {mrmCount > 0
          ? chip(`MRM lens · ${mrmCount}`, mrmOnly, () => setMrmOnly(!mrmOnly))
          : null}
      </div>

      {visible.map((c) => {
        const expanded = open.has(c.slug);
        return (
          <article
            key={c.slug}
            id={`case-${c.slug}`}
            className="scroll-mt-24 overflow-hidden rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]"
          >
            <button
              type="button"
              onClick={() => toggle(c.slug)}
              aria-expanded={expanded}
              aria-controls={`case-body-${c.slug}`}
              className="block w-full text-left"
            >
              {c.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={c.imageUrl}
                  alt=""
                  className={`w-full object-cover ${expanded ? 'max-h-80' : 'h-40 sm:h-48'}`}
                  loading="lazy"
                />
              ) : null}
              <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
                    {c.aircraft} · {c.year}
                  </span>
                  <span className="rounded-full bg-[#0b1e3a] px-2 py-0.5 text-[11px] font-bold text-white">
                    {c.agency}
                  </span>
                  {c.mrmLens ? (
                    <span className="rounded-full bg-[#b45309] px-2 py-0.5 text-[11px] font-bold text-white">
                      MRM
                    </span>
                  ) : null}
                </div>
                <h2 className="mt-1 font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">
                  {c.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#64748b]">{c.theme}</p>
                {!expanded ? (
                  <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-[#334155]">
                    {c.lessonSummary}
                  </p>
                ) : null}
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#b45309]">
                  {expanded ? 'Close case' : 'Open case'}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                  />
                </span>
              </div>
            </button>

            {expanded ? (
              <div id={`case-body-${c.slug}`} className="px-5 pb-6 sm:px-6">
                {c.imageCaption ? (
                  <p className="text-xs leading-relaxed text-[#64748b]">{c.imageCaption}</p>
                ) : null}
                {c.sections.map((s) => (
                  <section key={s.heading} className="mt-5">
                    <h3 className="text-sm font-bold uppercase tracking-wide text-[#0b1e3a]">
                      {s.heading}
                    </h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-[#334155]">{s.body}</p>
                  </section>
                ))}
                {c.mrmLens ? (
                  <section className="mt-5 rounded-[20px] border border-amber-200 bg-amber-50 p-4">
                    <h3 className="text-sm font-bold uppercase tracking-wide text-[#b45309]">
                      MRM lens — Maintenance Resource Management
                    </h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-[#334155]">{c.mrmLens}</p>
                  </section>
                ) : null}
                <p className="mt-5 border-t border-[#e2e8f0] pt-3 text-xs text-[#64748b]">
                  Source: {c.source} Facts in Hangar 101&rsquo;s own words.
                </p>
                <div className="mt-4 rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] p-4">
                  <div className="text-xs font-bold uppercase tracking-wide text-[#0b1e3a]">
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
              </div>
            ) : null}
            {publicCaseLinks ? (
              <div className="px-5 pb-5 sm:px-6">
                <Link href={`/investigation-cases/${c.slug}`} className="text-sm font-bold text-[#b45309]">
                  Open case page →
                </Link>
              </div>
            ) : null}
          </article>
        );
      })}

      {visible.length === 0 ? (
        <p className="rounded-[20px] border border-[#d7dee8] bg-white p-6 text-sm text-[#64748b]">
          No cases match this filter yet.
        </p>
      ) : null}
    </div>
  );
}
