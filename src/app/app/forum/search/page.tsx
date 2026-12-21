import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, Search } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import { getHubUser } from '@/lib/hub/server';
import { forumBoardBySlug } from '@/lib/forum/constants';
import { searchForum } from '@/lib/forum/server';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export const dynamic = 'force-dynamic';

// Busca global do fórum: tópicos e respostas de TODOS os quadros —
// o "Search / All Posts" do desenho. É a peça que mata a pergunta
// repetida: a resposta ao próximo Wesley já cá está.
export default async function ForumSearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const { q } = await searchParams;
  const query = (q ?? '').trim();
  const hits = query.length >= 3 ? await searchForum(query, 30) : [];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="space-y-2">
        <Link href={ROUTES.forum} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">
            <ArrowLeft className="h-4 w-4" /> <T k="fmBackForum" />
          </Link>
        <h1 className="flex items-center gap-2 font-display text-3xl font-black tracking-tight text-[#0b1e3a] md:text-4xl">
          <Search className="h-6 w-6 text-[#b45309]" />
          <T k="fmSearchTitle" />
        </h1>
      </div>

      <form action="/app/forum/search" method="get" className="flex items-center gap-2">
        <Input name="q" defaultValue={query} className="min-w-0 flex-1 rounded-full bg-white" />
        <Button type="submit" className="rounded-full bg-amber-500 px-4 py-2 text-sm font-bold text-[#0b1e3a] hover:bg-amber-400">
          <Search className="h-4 w-4" /> <T k="fmSearch" />
        </Button>
      </form>

      {query.length >= 3 && hits.length === 0 && (
        <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardContent className="pt-6 text-sm text-[#64748b]">
            <T k="fmSearchEmpty" />
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">
        {hits.map((h, i) => {
          const board = forumBoardBySlug(h.board);
          return (
            <Card key={`${h.topicId}-${i}`} className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
              <CardContent className="pt-4 space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
                  {board ? <T k={board.nameKey} /> : h.board}
                </div>
                <Link
                  href={`/app/forum/topic/${h.topicId}`}
                  className="block font-display text-base font-extrabold tracking-tight text-[#0b1e3a] hover:underline"
                >
                  {h.title}
                </Link>
                <p className="text-sm text-[#64748b] line-clamp-2">{h.snippet}</p>
                <div className="text-xs text-[#94a3b8]">
                  {h.authorName} · {h.at.toLocaleDateString('en-CA')}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
