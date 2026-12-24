import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { getPublishedNews, formatEditorialDate } from '@/lib/editorial';
import {
  findNewsBySlug,
  newsCategory,
  newsExcerpt,
  newsPath,
  newsSlug,
  newsSources,
  relatedNews,
} from '@/lib/news-public';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import { EditorialCta } from '@/components/editorial/EditorialCta';
import { NewsArticleBody } from '@/components/news/NewsArticleBody';

// ISR (23/dez/2026, auditoria de CPU da Vercel): artigo público —
// gerado a pedido e guardado; regenera no máximo de 5 em 5 min.
export const revalidate = 300;

const BASE = 'https://hangar101.app';

// ISR: sem generateStaticParams a rota [slug] ficava dinâmica mesmo
// com revalidate — os slugs actuais pré-renderizam no build e slugs
// novos geram a pedido e ficam em cache (dynamicParams por omissão).
export async function generateStaticParams() {
  const posts = await getPublishedNews();
  return posts.map((p) => ({ slug: newsSlug(p) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = findNewsBySlug(await getPublishedNews(), slug);
  if (!post) return { title: 'Aviation News' };
  const url = `${BASE}${newsPath(post)}`;
  const description = newsExcerpt(post, 160);
  return {
    title: post.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: post.title,
      description,
      url,
      siteName: 'Hangar 101',
      publishedTime: (post.publishedAt ?? post.createdAt).toISOString(),
      ...(post.imageUrl ? { images: [{ url: `${BASE}${post.imageUrl}`, alt: post.imageCaption ?? post.title }] } : {}),
    },
    twitter: { card: post.imageUrl ? 'summary_large_image' : 'summary', title: post.title, description },
  };
}

export default async function PublicNewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const posts = await getPublishedNews();
  const post = findNewsBySlug(posts, slug);
  if (!post) notFound();

  const published = post.publishedAt ?? post.createdAt;
  const sources = newsSources(post);
  const related = relatedNews(posts, post);
  const url = `${BASE}${newsPath(post)}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: post.title,
    description: newsExcerpt(post, 160),
    datePublished: published.toISOString(),
    dateModified: published.toISOString(),
    author: { '@type': 'Organization', name: 'Hangar 101' },
    publisher: { '@type': 'Organization', name: 'Hangar 101', url: BASE },
    mainEntityOfPage: url,
    articleSection: newsCategory(post),
    ...(post.imageUrl ? { image: [`${BASE}${post.imageUrl}`] } : {}),
  };

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader />
      <main className="page-shell mx-auto w-full max-w-3xl flex-1 space-y-6 py-8">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Link href="/aviation-news" className="inline-flex items-center gap-2 text-sm font-bold text-[#b45309]">
          <ArrowLeft className="h-4 w-4" /> Aviation News
        </Link>

        <article className="rounded-[20px] border border-[#d7dee8] bg-white p-6 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">{newsCategory(post)}</span>
            <span className="font-mono text-xs text-slate-500">{formatEditorialDate(published)}</span>
          </div>
          <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#0b1e3a]">{post.title}</h1>
          <p className="mt-1 text-sm text-[#64748b]">By the Hangar 101 team</p>
          <NewsArticleBody post={post} />
          <div className="mt-5 border-t border-[#d7dee8] pt-4 text-sm text-[#64748b]">
            {sources.length > 0 && (
              <p>
                Sources:{' '}
                {sources.map((s, i) => (
                  <span key={s}>
                    {i > 0 && ' · '}
                    <a href={s} rel="noopener noreferrer" className="font-semibold text-[#b45309] break-all">{s}</a>
                  </span>
                ))}
              </p>
            )}
            <p className="mt-1">
              Written from official sources under our{' '}
              <Link href="/editorial-policy" className="font-semibold text-[#b45309]">editorial policy</Link>.
              Registered members read the same stories inside the app.
            </p>
          </div>
        </article>

        {related.length > 0 && (
          <section>
            <h2 className="font-display text-lg font-bold text-[#0b1e3a]">Related stories</h2>
            <div className="mt-3 space-y-3">
              {related.map((p) => (
                <article key={p.id} className="rounded-[20px] border border-[#d7dee8] bg-white p-5 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">{newsCategory(p)}</span>
                    <span className="font-mono text-xs text-slate-500">{formatEditorialDate(p.publishedAt ?? p.createdAt)}</span>
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-[#0b1e3a]">
                    <Link href={newsPath(p)}>{p.title}</Link>
                  </h3>
                </article>
              ))}
            </div>
          </section>
        )}

        <EditorialCta section="aviation_news" />
      </main>
      <SiteFooter />
    </div>
  );
}
