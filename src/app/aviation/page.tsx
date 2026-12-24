import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock3, Newspaper, Rss } from 'lucide-react';

import { getHistoryTimeline, getPublishedNews, formatEditorialDate } from '@/lib/editorial';
import { newsCategory, newsExcerpt, newsImage, newsPath } from '@/lib/news-public';
import { historyExcerpt, historyPath } from '@/lib/history-public';
import { CASES } from '@/lib/cases';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';

// ISR (23/dez/2026, auditoria de CPU da Vercel): hub público editorial
// — regenera no máximo de 5 em 5 min; notícias novas atrasam ≤ TTL.
export const revalidate = 300;

const TITLE = 'Aviation — News, History & Investigation Cases';
const DESCRIPTION =
  'Understand aviation beyond the headlines: news from official sources, the history of flight and investigation cases read with a mechanic’s eyes — free to read, no account needed.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://hangar101.app/aviation',
    types: { 'application/rss+xml': 'https://hangar101.app/aviation-news/rss.xml' },
  },
  openGraph: {
    type: 'website',
    title: `${TITLE} • Hangar 101`,
    description: DESCRIPTION,
    url: 'https://hangar101.app/aviation',
    images: [{ url: 'https://hangar101.app/editorial/boeing-747-sca-endeavour-2012.jpg' }],
  },
};

/**
 * Homepage editorial da revista (Charles aprovou a maqueta,
 * 19/dez/2026): a porta pública de /aviation — News, History e
 * Investigation Cases numa só página, com manchetes e destaques
 * REAIS dos dados (nada de números inventados da maqueta).
 * Conteúdo editorial sempre em inglês (regra da casa).
 */
export default async function AviationHomePage() {
  const [posts, history] = await Promise.all([getPublishedNews(), getHistoryTimeline()]);
  const latest = posts.slice(0, 4);
  const featuredNews = posts[0] ?? null;
  const featuredHistory =
    history.find((e) => e.fromManual) ??
    history.find((e) => /DC-3/.test(e.title)) ??
    history[history.length - 1] ??
    null;
  const featuredCase = CASES.find((c) => c.slug === 'voepass-2283') ?? CASES[0];

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* ============ HERÓI — navy, manchete da maqueta ============ */}
        <section className="relative overflow-hidden bg-[#0b1e3a] text-white">
          {/* Foto real do editorial (PD) com véu navy — nunca stock inventado. */}
          <div
            aria-hidden
            className="absolute inset-0 bg-cover bg-center opacity-45"
            style={{ backgroundImage: "url('/editorial/boeing-747-sca-endeavour-2012.jpg')" }}
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#0b1e3a] via-[#0b1e3a]/85 to-[#0b1e3a]/30" />
          <div className="relative mx-auto w-full max-w-6xl px-4 py-14 md:py-20">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#fbbf24]">
              — The Hangar 101 magazine
            </p>
            <h1 className="mt-3 max-w-2xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
              Understand aviation <em className="text-[#f59e0b]">beyond</em> the headlines.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
              News, aircraft history, accident investigations and technical knowledge — for the
              people who keep aircraft flying.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/aviation-news"
                className="inline-flex items-center gap-2 rounded-full bg-[#f59e0b] px-5 py-2.5 text-sm font-bold text-[#0b1e3a] hover:bg-[#fbbf24]"
              >
                Explore latest articles <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/editorial-policy"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/10"
              >
                How we report
              </Link>
            </div>
            {/* Números honestos, dos dados reais — nunca os da maqueta. */}
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              {[
                [`${posts.length}`, 'News stories'],
                [`${history.length}`, 'History entries'],
                [`${CASES.length}`, 'Investigation cases'],
              ].map(([n, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-display text-2xl font-extrabold">{n}</dd>
                  <dd className="text-xs uppercase tracking-wider text-white/70">{label}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[11px] text-white/50">
              Cover: NASA’s Boeing 747 Shuttle Carrier Aircraft with Endeavour, Edwards AFB, 2012.
              Photo: Jet Fabara, U.S. Air Force. Public domain, via Wikimedia Commons.
            </p>
          </div>
        </section>

        {/* ============ FORA DO CAMINHO DE CURSO (mock §12) ======
            A revista diz em voz alta que NÃO usa o caminho de
            curso: sem progresso, sem quiz, sem exame. A única
            ponte é de leitura — Cases ↔ Study Sheets. */}
        <section className="border-b border-[#d9d3c3] bg-[#fef3c7]">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-3 px-4 py-4">
            <Newspaper className="h-5 w-5 shrink-0 text-[#92400e]" />
            <p className="min-w-0 flex-1 text-sm leading-relaxed text-[#92400e]">
              <b>This magazine does not use the course path.</b> No progress, no quiz, no exam —
              read it like a magazine: public, no account. The only bridge is a reading one:
              Cases link to the Study Sheets, and the sheets link back.
            </p>
            <Link
              href="/study-sheets"
              className="shrink-0 rounded-full bg-[#0b1e3a] px-4 py-2 text-[13px] font-bold text-white"
            >
              Study Sheets
            </Link>
          </div>
        </section>

        {/* ============ TICKER — últimas manchetes reais ============ */}
        {latest.length > 0 && (
          <div className="border-b border-[#d7dee8] bg-white">
            <div className="mx-auto flex w-full max-w-6xl items-center gap-3 overflow-x-auto px-4 py-2.5 text-sm">
              <span className="shrink-0 rounded-md bg-[#0b1e3a] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#fbbf24]">
                Latest
              </span>
              {latest.map((p) => (
                <Link key={p.id} href={newsPath(p)} className="shrink-0 font-medium text-[#334155] hover:text-[#b45309]">
                  {p.title}
                </Link>
              ))}
              <Link href="/aviation-news" className="shrink-0 font-bold text-[#d97706]">
                All updates →
              </Link>
            </div>
          </div>
        )}

        <div className="mx-auto w-full max-w-6xl space-y-12 px-4 py-10">
          {/* ============ ÚLTIMAS NOTÍCIAS — cartões reais ============ */}
          <section>
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0d213f]">
                Latest from the hangar
                <span className="mt-1 block h-1 w-14 rounded bg-[#f59e0b]" />
              </h2>
              <Link href="/aviation-news" className="shrink-0 text-sm font-bold text-[#d97706]">
                View all articles →
              </Link>
            </div>
            {latest.length === 0 ? (
              <p className="mt-4 text-sm text-[#64748b]">The first stories are on their way.</p>
            ) : (
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {latest.map((p) => (
                  <article
                    key={p.id}
                    className="flex flex-col overflow-hidden rounded-3xl border border-[#d7dee8] bg-white shadow-sm"
                  >
                    {newsImage(p) ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={newsImage(p)!.url} alt={newsImage(p)!.caption} className="h-36 w-full object-cover" loading="lazy" />
                    ) : (
                      <div className="flex h-36 items-center justify-center bg-[#0b1e3a]">
                        <Newspaper className="h-8 w-8 text-[#f59e0b]" />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#d97706]">
                        {newsCategory(p)}
                      </div>
                      <h3 className="mt-1 font-display text-base font-bold leading-snug text-[#0d213f]">
                        <Link href={newsPath(p)}>{p.title}</Link>
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#475569]">{newsExcerpt(p, 140)}</p>
                      <div className="mt-auto flex items-center gap-1.5 pt-4 text-xs text-[#64748b]">
                        <Clock3 className="h-3.5 w-3.5" />
                        {formatEditorialDate(p.publishedAt ?? p.createdAt)}
                        {p.deepDive ? <span className="font-bold text-[#d97706]">· Deep dive</span> : null}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* ============ TRÊS SECÇÕES — destaques reais ============ */}
          <section className="grid gap-4 lg:grid-cols-3">
            {featuredNews && (
              <div className="rounded-3xl border border-[#d7dee8] bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-extrabold text-[#0d213f]">Aviation News</h2>
                  <Link href="/aviation-news" className="text-sm font-bold text-[#d97706]">More →</Link>
                </div>
                <Link href={newsPath(featuredNews)} className="group mt-4 block">
                  {newsImage(featuredNews) && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={newsImage(featuredNews)!.url} alt={newsImage(featuredNews)!.caption} className="h-44 w-full rounded-2xl object-cover" loading="lazy" />
                  )}
                  <div className="mt-3 font-display text-base font-bold leading-snug text-[#0d213f] group-hover:text-[#b45309]">
                    {featuredNews.title}
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-[#475569]">{newsExcerpt(featuredNews, 140)}</p>
                </Link>
              </div>
            )}

            {featuredHistory && (
              <div className="rounded-3xl border border-[#d7dee8] bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-extrabold text-[#0d213f]">History of Aviation</h2>
                  <Link href="/aviation-history" className="text-sm font-bold text-[#d97706]">More →</Link>
                </div>
                <Link href={historyPath(featuredHistory)} className="group mt-4 block">
                  {featuredHistory.imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={featuredHistory.imageUrl} alt={featuredHistory.imageCaption ?? ''} className="h-44 w-full rounded-2xl object-cover" loading="lazy" />
                  )}
                  <div className="mt-3 font-display text-base font-bold leading-snug text-[#0d213f] group-hover:text-[#b45309]">
                    {featuredHistory.title}
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-[#475569]">{historyExcerpt(featuredHistory, 140)}</p>
                  {featuredHistory.fromManual && (
                    <span className="mt-2 inline-block rounded-full bg-[#fef3c7] px-2 py-0.5 text-[11px] font-bold text-[#92400e]">
                      From the manual
                    </span>
                  )}
                </Link>
              </div>
            )}

            {featuredCase && (
              <div className="rounded-3xl border border-[#d7dee8] bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-extrabold text-[#0d213f]">Investigation Cases</h2>
                  <Link href="/investigation-cases" className="text-sm font-bold text-[#d97706]">More →</Link>
                </div>
                <Link href={`/investigation-cases/${featuredCase.slug}`} className="group mt-4 block">
                  {featuredCase.imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={featuredCase.imageUrl} alt={featuredCase.imageCaption ?? ''} className="h-44 w-full rounded-2xl object-cover" loading="lazy" />
                  )}
                  <div className="mt-3 font-display text-base font-bold leading-snug text-[#0d213f] group-hover:text-[#b45309]">
                    {featuredCase.title}
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-[#475569]">{featuredCase.lessonSummary}</p>
                  <span className="mt-2 inline-block rounded-full bg-[#e2e8f0] px-2 py-0.5 text-[11px] font-bold text-[#334155]">
                    {featuredCase.agency} · {featuredCase.year}
                  </span>
                </Link>
              </div>
            )}
          </section>

          {/* ============ CTA discreto ============ */}
          <section className="rounded-[26px] bg-[#0b1e3a] p-6 text-white shadow-sm md:p-8">
            <div className="font-display text-xl font-bold">Reading is free. Studying starts with the demo.</div>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-white/80">
              Commented question banks for AME, A&amp;P, MMA and Part-66, Training courses linked to
              the cases above — try the free demo, no card.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm font-bold">
              <Link href="/auth/register?source=aviation_home" className="rounded-full bg-[#f59e0b] px-4 py-2 text-[#0b1e3a]">
                Create a free account
              </Link>
              <a
                href="/aviation-news/rss.xml"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/40 px-4 py-2"
              >
                <Rss className="h-4 w-4" /> Follow by RSS
              </a>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
