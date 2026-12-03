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
        <Button asChild variant="outline" size="sm" className="btn-outline-light">
          <Link href={ROUTES.forum}>
            <ArrowLeft className="h-4 w-4" /> <T k="fmBackForum" />
          </Link>
        </Button>
        <h1 className="flex items-center gap-2 text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
          <Search className="h-6 w-6 text-[#d97706]" />
          <T k="fmSearchTitle" />
        </h1>
      </div>

      <form action="/app/forum/search" method="get" className="flex items-center gap-2">
        <Input name="q" defaultValue={query} className="min-w-0 flex-1 rounded-full bg-white" />
        <Button type="submit" className="rounded-full bg-[#0b1e3a] text-white px-4 py-2 text-sm font-semibold hover:bg-[#122e56]">
          <Search className="h-4 w-4" /> <T k="fmSearch" />
        </Button>
      </form>

      {query.length >= 3 && hits.length === 0 && (
        <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
          <CardContent className="pt-6 text-sm text-[#64748b]">
            <T k="fmSearchEmpty" />
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">
        {hits.map((h, i) => {
          const board = forumBoardBySlug(h.board);
          return (
            <Card key={`${h.topicId}-${i}`} className="rounded-[24px] border-[#d7dee8] bg-white shadow-sm">
              <CardContent className="pt-4 space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wide text-[#64748b]">
                  {board ? <T k={board.nameKey} /> : h.board}
                </div>
                <Link
                  href={`/app/forum/topic/${h.topicId}`}
                  className="block text-base font-semibold text-[#0d213f] hover:underline"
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
