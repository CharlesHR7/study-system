import type { Metadata } from 'next';
import Link from 'next/link';
import { Newspaper, Rss } from 'lucide-react';

import { getPublishedNews, formatEditorialDate } from '@/lib/editorial';
import { newsCategory, newsExcerpt, newsImage, newsPath } from '@/lib/news-public';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';

export const dynamic = 'force-dynamic';

const TITLE = 'Aviation News';
const DESCRIPTION =
  'Aviation news explained for maintenance professionals: airworthiness directives, safety investigations and industry stories from official sources, with a technical Deep dive.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://hangar101.app/aviation-news',
    types: { 'application/rss+xml': 'https://hangar101.app/aviation-news/rss.xml' },
  },
  openGraph: { type: 'website', title: `${TITLE} • Hangar 101`, description: DESCRIPTION, url: 'https://hangar101.app/aviation-news' },
};

/**
 * Aviation News pública (Charles, 19/dez/2026 — fase 1 editorial):
 * os mesmos posts do /app/news, legíveis sem login, indexáveis.
 * Conteúdo editorial sempre em inglês (regra da casa).
 */
export default async function PublicAviationNewsPage() {
  const posts = await getPublishedNews();

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader />
      <main className="page-shell mx-auto w-full max-w-3xl flex-1 space-y-6 py-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0b1e3a]">
              <Newspaper className="h-5 w-5 text-[#f59e0b]" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0d213f]">Aviation News</h1>
              <p className="text-sm text-[#64748b]">
                What happened, why it matters, and what a mechanic should learn from it.
              </p>
            </div>
          </div>
          <p className="mt-3 text-sm text-[#64748b]">
            From official sources, written by the Hangar 101 team.{' '}
            <Link href="/editorial-policy" className="font-semibold text-[#d97706]">Editorial policy</Link>
            {' · '}
            <a href="/aviation-news/rss.xml" className="inline-flex items-center gap-1 font-semibold text-[#d97706]">
              <Rss className="h-3.5 w-3.5" /> RSS
            </a>
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="rounded-[26px] border border-[#d7dee8] bg-white p-8 text-center shadow-sm">
            <div className="font-semibold text-[#0d213f]">No news yet</div>
            <p className="mx-auto mt-1 max-w-md text-sm text-[#64748b]">The first stories are on their way.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((p) => (
              <article key={p.id} className="overflow-hidden rounded-[26px] border border-[#d7dee8] bg-white shadow-sm">
                {newsImage(p) && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={newsImage(p)!.url} alt={newsImage(p)!.caption} className="h-44 w-full object-cover" loading="lazy" />
                )}
                <div className="p-6">
                <div className="text-xs font-bold uppercase tracking-wider text-[#d97706]">
                  {newsCategory(p)} · {formatEditorialDate(p.publishedAt ?? p.createdAt)}
                </div>
                <h2 className="mt-1 font-display text-xl font-bold text-[#0d213f]">
                  <Link href={newsPath(p)}>{p.title}</Link>
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[#334155]">{newsExcerpt(p)}</p>
                <Link href={newsPath(p)} className="mt-3 inline-block text-sm font-bold text-[#d97706]">
                  Read the story{p.deepDive ? ' + Deep dive' : ''} →
                </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="rounded-[26px] border border-[#d7dee8] bg-[#0b1e3a] p-6 text-white shadow-sm">
          <div className="font-display text-lg font-bold">Studying for a maintenance licence?</div>
          <p className="mt-1 text-sm text-white/80">
            Commented question banks for AME, A&amp;P, MMA and Part-66 — start free, no card.
          </p>
          <div className="mt-3 flex flex-wrap gap-3 text-sm font-bold">
            <Link href="/auth/register?source=aviation_news" className="rounded-full bg-[#f59e0b] px-4 py-2 text-[#0b1e3a]">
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
