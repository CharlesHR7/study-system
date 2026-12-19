import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { getHistoryTimeline } from '@/lib/editorial';
import { findHistoryBySlug, historyExcerpt, historyPath, relatedHistory } from '@/lib/history-public';
import { HISTORY_CATEGORY_LABEL, HISTORY_LINE_LABEL, HISTORY_ROLE_LABEL, roleForEntry } from '@/lib/history';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';

export const dynamic = 'force-dynamic';

const BASE = 'https://hangar101.app';

function paragraphs(body: string): string[] {
  return body.split(/\n\s*\n/).filter((p) => p.trim().length > 0);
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
        <Link href="/aviation-history" className="inline-flex items-center gap-2 text-sm font-bold text-[#d97706]">
          <ArrowLeft className="h-4 w-4" /> History of Aviation
        </Link>

        <article className="rounded-[26px] border border-[#d7dee8] bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d97706]">
            <span>{entry.year}</span>
            <span>· {HISTORY_CATEGORY_LABEL[entry.category] ?? entry.category}</span>
            {entry.manufacturer && <span>· {entry.manufacturer}</span>}
            {role && <span>· {HISTORY_ROLE_LABEL[role]}</span>}
            {entry.line && HISTORY_LINE_LABEL[entry.line] && <span>· {HISTORY_LINE_LABEL[entry.line]}</span>}
          </div>
          <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#0d213f]">{entry.title}</h1>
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
              <summary className="cursor-pointer list-none text-sm font-bold text-[#0d213f]">
                From the manual — inside the aircraft
                <span className="ml-2 text-xs font-semibold text-[#d97706] group-open:hidden">Open</span>
                <span className="ml-2 hidden text-xs font-semibold text-[#d97706] group-open:inline">Close</span>
              </summary>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-[#334155]">
                {paragraphs(entry.fromManual).map((para, i) =>
                  para.startsWith('## ') ? (
                    <h2 key={i} className="pt-2 font-display text-base font-bold text-[#0d213f]">{para.slice(3)}</h2>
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
            <h2 className="font-display text-lg font-bold text-[#0d213f]">More from the timeline</h2>
            <div className="mt-3 space-y-3">
              {related.map((e) => (
                <article key={e.id} className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#d97706]">
                    {e.year}{e.manufacturer ? ` · ${e.manufacturer}` : ''}
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-[#0d213f]">
                    <Link href={historyPath(e)}>{e.title}</Link>
                  </h3>
                </article>
              ))}
            </div>
          </section>
        )}

        <div className="rounded-[26px] border border-[#d7dee8] bg-[#0b1e3a] p-6 text-white shadow-sm">
          <div className="font-display text-lg font-bold">Test your knowledge</div>
          <p className="mt-1 text-sm text-white/80">
            Commented questions, training courses and investigation cases — start free, no card.
          </p>
          <div className="mt-3 flex flex-wrap gap-3 text-sm font-bold">
            <Link href="/auth/register?source=history" className="rounded-full bg-[#f59e0b] px-4 py-2 text-[#0b1e3a]">
              Create a free account
            </Link>
            <Link href="/sample-quiz" className="rounded-full border border-white/40 px-4 py-2">
              Try a sample quiz
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
