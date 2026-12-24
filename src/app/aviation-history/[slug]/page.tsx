import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { getHistoryTimeline } from '@/lib/editorial';
import { findHistoryBySlug, historyExcerpt, historyPath, historySlug, relatedHistory } from '@/lib/history-public';
import { HISTORY_CATEGORY_LABEL, HISTORY_LINE_LABEL, HISTORY_ROLE_LABEL, roleForEntry } from '@/lib/history';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import { EditorialCta } from '@/components/editorial/EditorialCta';

// ISR (23/dez/2026, auditoria de CPU da Vercel): entrada pública —
// gerada a pedido e guardada; regenera no máximo 1×/hora.
export const revalidate = 3600;

const BASE = 'https://hangar101.app';

function paragraphs(body: string): string[] {
  return body.split(/\n\s*\n/).filter((p) => p.trim().length > 0);
}

// ISR: sem generateStaticParams a rota [slug] ficava dinâmica mesmo
// com revalidate — os slugs actuais pré-renderizam no build e slugs
// novos geram a pedido e ficam em cache (dynamicParams por omissão).
export async function generateStaticParams() {
  const entries = await getHistoryTimeline();
  return entries.map((e) => ({ slug: historySlug(e) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = findHistoryBySlug(await getHistoryTimeline(), slug);
  if (!entry) return { title: 'History of Aviation' };
  const url = `${BASE}${historyPath(entry)}`;
  const description = historyExcerpt(entry, 160);
  return {
    title: entry.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: entry.title,
      description,
      url,
      siteName: 'Hangar 101',
      ...(entry.imageUrl ? { images: [{ url: `${BASE}${entry.imageUrl}`, alt: entry.imageCaption ?? entry.title }] } : {}),
    },
    twitter: { card: entry.imageUrl ? 'summary_large_image' : 'summary', title: entry.title, description },
  };
}

export default async function PublicHistoryEntryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entries = await getHistoryTimeline();
  const entry = findHistoryBySlug(entries, slug);
  if (!entry) notFound();

  const related = relatedHistory(entries, entry);
  const url = `${BASE}${historyPath(entry)}`;
  const role = roleForEntry(entry.title);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: entry.title,
    description: historyExcerpt(entry, 160),
    author: { '@type': 'Organization', name: 'Hangar 101' },
    publisher: { '@type': 'Organization', name: 'Hangar 101', url: BASE },
    mainEntityOfPage: url,
    about: entry.manufacturer ?? 'Aviation history',
    ...(entry.imageUrl ? { image: [`${BASE}${entry.imageUrl}`] } : {}),
  };

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader />
      <main className="page-shell mx-auto w-full max-w-3xl flex-1 space-y-6 py-8">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Link href="/aviation-history" className="inline-flex items-center gap-2 text-sm font-bold text-[#b45309]">
          <ArrowLeft className="h-4 w-4" /> History of Aviation
        </Link>

        <article className="rounded-[20px] border border-[#d7dee8] bg-white p-6 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
            <span>{entry.year}</span>
            <span>· {HISTORY_CATEGORY_LABEL[entry.category] ?? entry.category}</span>
            {entry.manufacturer && <span>· {entry.manufacturer}</span>}
            {role && <span>· {HISTORY_ROLE_LABEL[role]}</span>}
            {entry.line && HISTORY_LINE_LABEL[entry.line] && <span>· {HISTORY_LINE_LABEL[entry.line]}</span>}
          </div>
          <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#0b1e3a]">{entry.title}</h1>
          <p className="mt-1 text-sm text-[#64748b]">By the Hangar 101 team</p>

          {entry.imageUrl && (
            <figure className="mt-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={entry.imageUrl} alt={entry.imageCaption ?? entry.title} className="w-full rounded-2xl border border-[#d7dee8] object-cover" />
              {entry.imageCaption && (
                <figcaption className="mt-2 text-xs leading-relaxed text-[#64748b]">{entry.imageCaption}</figcaption>
              )}
            </figure>
          )}

          <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#334155]">
            {paragraphs(entry.body).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {entry.fromManual && (
            <details className="group mt-5 rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] px-4 py-3">
              <summary className="cursor-pointer list-none text-sm font-bold text-[#0b1e3a]">
                From the manual — inside the aircraft
                <span className="ml-2 text-xs font-semibold text-[#b45309] group-open:hidden">Open</span>
                <span className="ml-2 hidden text-xs font-semibold text-[#b45309] group-open:inline">Close</span>
              </summary>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-[#334155]">
                {paragraphs(entry.fromManual).map((para, i) =>
                  para.startsWith('## ') ? (
                    <h2 key={i} className="pt-2 font-display text-base font-bold text-[#0b1e3a]">{para.slice(3)}</h2>
                  ) : (
                    <p key={i}>{para}</p>
                  ),
                )}
              </div>
            </details>
          )}
        </article>

        {related.length > 0 && (
          <section>
            <h2 className="font-display text-lg font-bold text-[#0b1e3a]">More from the timeline</h2>
            <div className="mt-3 space-y-3">
              {related.map((e) => (
                <article key={e.id} className="rounded-[20px] border border-[#d7dee8] bg-white p-5 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-mono text-xs font-semibold text-[#b45309]">{e.year}</span>
                    {e.manufacturer ? <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">{e.manufacturer}</span> : null}
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-[#0b1e3a]">
                    <Link href={historyPath(e)}>{e.title}</Link>
                  </h3>
                </article>
              ))}
            </div>
          </section>
        )}

        <EditorialCta section="history" />
      </main>
      <SiteFooter />
    </div>
  );
}
