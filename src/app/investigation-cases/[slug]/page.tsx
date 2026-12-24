import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { CASES, getCase } from '@/lib/cases';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import { EditorialCta } from '@/components/editorial/EditorialCta';

// ISR (23/dez/2026, auditoria de CPU da Vercel): caso público do
// registo em memória — regenera no máximo 1×/hora.
export const revalidate = 3600;

const BASE = 'https://hangar101.app';

// ISR: sem generateStaticParams a rota [slug] ficava dinâmica mesmo
// com revalidate — os casos do registo pré-renderizam no build e
// slugs novos geram a pedido e ficam em cache.
export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) return { title: 'Investigation Cases' };
  const url = `${BASE}/investigation-cases/${c.slug}`;
  return {
    title: c.title,
    description: c.lessonSummary,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: c.title,
      description: c.lessonSummary,
      url,
      siteName: 'Hangar 101',
      ...(c.imageUrl ? { images: [{ url: `${BASE}${c.imageUrl}`, alt: c.imageCaption ?? c.title }] } : {}),
    },
    twitter: { card: c.imageUrl ? 'summary_large_image' : 'summary', title: c.title, description: c.lessonSummary },
  };
}

export default async function PublicCasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();

  const related = CASES.filter((o) => o.slug !== c.slug && (o.agency === c.agency || o.courseSlugs.some((s) => c.courseSlugs.includes(s)))).slice(0, 3);
  const url = `${BASE}/investigation-cases/${c.slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: c.title,
    description: c.lessonSummary,
    author: { '@type': 'Organization', name: 'Hangar 101' },
    publisher: { '@type': 'Organization', name: 'Hangar 101', url: BASE },
    mainEntityOfPage: url,
    about: `${c.aircraft} investigation (${c.agency})`,
    ...(c.imageUrl ? { image: [`${BASE}${c.imageUrl}`] } : {}),
  };

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader />
      <main className="page-shell mx-auto w-full max-w-3xl flex-1 space-y-6 py-8">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Link href="/investigation-cases" className="inline-flex items-center gap-2 text-sm font-bold text-[#b45309]">
          <ArrowLeft className="h-4 w-4" /> Investigation Cases
        </Link>

        <article className="overflow-hidden rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          {c.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={c.imageUrl} alt={c.imageCaption ?? c.title} className="max-h-80 w-full object-cover" />
          ) : null}
          <div className="p-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
                {c.aircraft} · {c.year}
              </span>
              <span className="rounded-full bg-[#0b1e3a] px-2 py-0.5 text-[11px] font-bold text-white">{c.agency}</span>
              {c.mrmLens ? (
                <span className="rounded-full bg-[#b45309] px-2 py-0.5 text-[11px] font-bold text-white">MRM</span>
              ) : null}
            </div>
            <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#0b1e3a]">{c.title}</h1>
            <p className="mt-1 text-sm font-medium text-[#64748b]">{c.theme}</p>
            <p className="mt-1 text-sm text-[#64748b]">By the Hangar 101 team</p>
            {c.imageCaption ? (
              <p className="mt-3 text-xs leading-relaxed text-[#64748b]">{c.imageCaption}</p>
            ) : null}

            {c.sections.map((s) => (
              <section key={s.heading} className="mt-5">
                <h2 className="text-sm font-bold uppercase tracking-wide text-[#0b1e3a]">{s.heading}</h2>
                <p className="mt-1 text-[15px] leading-relaxed text-[#334155]">{s.body}</p>
              </section>
            ))}

            {c.mrmLens ? (
              <section className="mt-5 rounded-[20px] border border-amber-200 bg-amber-50 p-4">
                <h2 className="text-sm font-bold uppercase tracking-wide text-[#b45309]">
                  MRM lens — Maintenance Resource Management
                </h2>
                <p className="mt-1 text-[15px] leading-relaxed text-[#334155]">{c.mrmLens}</p>
              </section>
            ) : null}

            <p className="mt-5 border-t border-[#e2e8f0] pt-3 text-xs text-[#64748b]">
              Source: {c.source} Facts in Hangar 101&rsquo;s own words, under our{' '}
              <Link href="/editorial-policy" className="font-semibold text-[#b45309]">editorial policy</Link>.
            </p>

            <div className="mt-4 rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] p-4">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">Related learning</div>
              <ul className="mt-2 space-y-2">
                {c.links.map((l) => (
                  <li key={l.href + l.label} className="text-sm">
                    <Link href={l.href} className="font-semibold text-[#b45309] underline">{l.label}</Link>{' '}
                    <span className="text-[#64748b]">— {l.why}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section>
            <h2 className="font-display text-lg font-bold text-[#0b1e3a]">More investigation cases</h2>
            <div className="mt-3 space-y-3">
              {related.map((o) => (
                <article key={o.slug} className="rounded-[20px] border border-[#d7dee8] bg-white p-5 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
                    {o.aircraft} · {o.year} · {o.agency}
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-[#0b1e3a]">
                    <Link href={`/investigation-cases/${o.slug}`}>{o.title}</Link>
                  </h3>
                </article>
              ))}
            </div>
          </section>
        )}

        <EditorialCta section="investigation_cases" nextPath={c.courseSlugs[0] ? `/app/training/${c.courseSlugs[0]}` : '/app/training'} />
      </main>
      <SiteFooter />
    </div>
  );
}
