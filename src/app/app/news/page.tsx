import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, Newspaper } from 'lucide-react';

import { getHubUser } from '@/lib/hub/server';
import { formatEditorialDate, getPublishedNews } from '@/lib/editorial';
import { ROUTES } from '@/lib/routes';
import { Button } from '@/components/ui/button';
import { NewsArticleBody } from '@/components/news/NewsArticleBody';
import { newsPath } from '@/lib/news-public';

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
        <Button asChild variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
          <Link href={ROUTES.appHome}>
            <ArrowLeft className="h-4 w-4" /> Back to the Lobby
          </Link>
        </Button>
        <div className="mt-3 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0b1e3a]">
            <Newspaper className="h-5 w-5 text-amber-400" />
          </span>
          <div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0b1e3a]">Aviation News</h1>
            <p className="text-sm text-[#64748b]">News from the world of aviation, posted by the Hangar 101 team.</p>
          </div>
        </div>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-[20px] border border-[#d7dee8] bg-white p-8 text-center shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <div className="font-semibold text-[#0b1e3a]">No news yet</div>
          <p className="mx-auto mt-1 max-w-md text-sm text-[#64748b]">
            This section is ready and waiting — the first stories from the world of aviation are on their way.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((p) => (
            <article key={p.id} className="rounded-[20px] border border-[#d7dee8] bg-white p-6 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
              <div className="font-mono text-xs text-slate-500">
                {formatEditorialDate(p.publishedAt ?? p.createdAt)}
              </div>
              <h2 className="mt-1 font-display text-xl font-bold text-[#0b1e3a]">{p.title}</h2>
              <NewsArticleBody post={p} />
              <Link href={newsPath(p)} className="mt-3 inline-block text-sm font-bold text-[#b45309]">Open the public article →</Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
