import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, Newspaper } from 'lucide-react';

import { getHubUser } from '@/lib/hub/server';
import { formatEditorialDate, getPublishedNews } from '@/lib/editorial';
import { ROUTES } from '@/lib/routes';
import { Button } from '@/components/ui/button';

export const dynamic = 'force-dynamic';

/**
 * Aviation News — seção editorial do Hangar 101 (Charles, 2026-11-29).
 * SUPERFÍCIE EDITORIAL: tudo nesta página é inglês fixo, em qualquer
 * idioma da interface (regra dele — "Isso mas em inglês"). Os posts
 * são da equipe, publicados pelo painel admin; mais novos primeiro.
 * Sem posts (ou antes do SQL de produção), a página mostra o estado
 * vazio desenhado — nunca conteúdo inventado.
 */
export default async function AviationNewsPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const posts = await getPublishedNews();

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
            <Newspaper className="h-5 w-5 text-[#f59e0b]" />
          </span>
          <div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0d213f]">Aviation News</h1>
            <p className="text-sm text-[#64748b]">News from the world of aviation, posted by the Hangar 101 team.</p>
          </div>
        </div>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-[26px] border border-[#d7dee8] bg-white p-8 text-center shadow-sm">
          <div className="font-semibold text-[#0d213f]">No news yet</div>
          <p className="mx-auto mt-1 max-w-md text-sm text-[#64748b]">
            This section is ready and waiting — the first stories from the world of aviation are on their way.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((p) => (
            <article key={p.id} className="rounded-[26px] border border-[#d7dee8] bg-white p-6 shadow-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-[#d97706]">
                {formatEditorialDate(p.publishedAt ?? p.createdAt)}
              </div>
              <h2 className="mt-1 font-display text-xl font-bold text-[#0d213f]">{p.title}</h2>
              {p.imageUrl && (
                <figure className="mt-3">
                  <img
                    src={p.imageUrl}
                    alt={p.imageCaption ?? p.title}
                    className="w-full rounded-2xl border border-[#d7dee8] object-cover"
                  />
                  {p.imageCaption && (
                    <figcaption className="mt-2 text-xs leading-relaxed text-[#64748b]">{p.imageCaption}</figcaption>
                  )}
                </figure>
              )}
              <div className="mt-2 space-y-3 text-[15px] leading-relaxed text-[#334155]">
                {p.body.split(/\n\s*\n/).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              {p.deepDive && (
                <details className="group mt-4 rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] px-4 py-3">
                  <summary className="cursor-pointer list-none text-sm font-bold text-[#0d213f]">
                    Deep dive — study this story
                    <span className="ml-2 text-xs font-semibold text-[#d97706] group-open:hidden">Open</span>
                    <span className="ml-2 hidden text-xs font-semibold text-[#d97706] group-open:inline">Close</span>
                  </summary>
                  <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-[#334155]">
                    {p.deepDive.split(/\n\s*\n/).map((para, i) =>
                      para.startsWith('## ') ? (
                        <h3 key={i} className="pt-2 font-display text-base font-bold text-[#0d213f]">
                          {para.slice(3)}
                        </h3>
                      ) : (
                        <p key={i}>{para}</p>
                      ),
                    )}
                  </div>
                </details>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
