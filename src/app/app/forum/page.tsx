import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, ChevronRight, MessagesSquare, PenLine, Search } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import { getHubUser } from '@/lib/hub/server';
import { getForumIndex } from '@/lib/forum/server';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export const dynamic = 'force-dynamic';

// FÓRUM DA COMUNIDADE — "Dúvidas & Respostas" (Charles, 2026-12-02).
// Índice estilo Torn: quadros com contagem de tópicos e a actividade
// mais recente de cada um — em 2 segundos vê-se que o sítio está vivo.
// O Hub One continua a comunidade técnica por aeronave; aqui é a
// conversa geral e de estudo, onde os alunos se ajudam sem o dono ser
// o respondedor.
export default async function ForumIndexPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const { boards, stats } = await getForumIndex(user.id);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="space-y-2">
        <Button asChild variant="outline" size="sm" className="btn-outline-light">
          <Link href={ROUTES.appHome}>
            <ArrowLeft className="h-4 w-4" /> <T k="libBack" />
          </Link>
        </Button>
        <h1 className="flex items-center gap-2 text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
          <MessagesSquare className="h-6 w-6 text-[#d97706]" />
          <T k="fmTitle" />
        </h1>
        <p className="text-sm text-[#334155] max-w-2xl">
          <T k="fmIntro" />
        </p>
        <p className="text-xs text-[#64748b] max-w-2xl">
          <T k="fmRules" />
        </p>
      </div>

      {/* Busca + os meus tópicos */}
      <div className="flex flex-wrap items-center gap-2">
        <form action="/app/forum/search" method="get" className="flex min-w-0 flex-1 items-center gap-2">
          <Input name="q" className="min-w-0 flex-1 rounded-full bg-white" />
          <Button type="submit" className="rounded-full bg-[#0b1e3a] text-white px-4 py-2 text-sm font-semibold hover:bg-[#122e56]">
            <Search className="h-4 w-4" /> <T k="fmSearch" />
          </Button>
        </form>
        <Button asChild variant="outline" className="btn-outline-light rounded-full">
          <Link href="/app/forum/mine">
            <PenLine className="h-4 w-4" /> <T k="fmMine" />
          </Link>
        </Button>
      </div>

      {/* O meu rasto na comunidade */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { k: 'fmStatTopics' as const, v: stats.myTopics },
          { k: 'fmStatFollowing' as const, v: stats.following },
          { k: 'fmStatAccepted' as const, v: stats.accepted },
        ].map((s) => (
          <Card key={s.k} className="rounded-[24px] border-[#d7dee8] bg-white shadow-sm">
            <CardContent className="pt-4 text-center">
              <div className="text-2xl font-extrabold text-[#0d213f]">{s.v}</div>
              <div className="text-xs font-semibold uppercase tracking-wide text-[#64748b]">
                <T k={s.k} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quadros */}
      <div className="space-y-3">
        {boards.map(({ board, topics, last }) => (
          <Card key={board.slug} className="relative rounded-[24px] border-[#d7dee8] bg-white shadow-sm transition-shadow hover:shadow-md">
            <CardContent className="pt-4 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                {/* Carta inteira é a porta do quadro (link esticado);
                    o link do último tópico fica por cima (z-10). */}
                <Link
                  href={`/app/forum/${board.slug}`}
                  className="text-base font-bold text-[#0d213f] hover:underline after:absolute after:inset-0"
                >
                  <T k={board.nameKey} />
                </Link>
                {board.houseOnly && (
                  <Badge variant="outline" className="border-[#f59e0b] bg-[#fef3c7] text-[#92400e]">
                    <T k="fmHouseOnly" />
                  </Badge>
                )}
                <span className="ml-auto flex items-center gap-1 text-xs font-semibold text-[#64748b]">
                  <T k={topics === 1 ? 'fmTopics1' : 'fmTopicsN'} vars={{ count: topics }} />
                  <ChevronRight className="h-4 w-4 text-[#94a3b8]" />
                </span>
              </div>
              <p className="text-sm text-[#64748b]">
                <T k={board.descKey} />
              </p>
              {last ? (
                <p className="truncate text-xs text-[#64748b]">
                  <span className="font-semibold uppercase tracking-wide">
                    <T k="fmLastTopic" />
                  </span>
                  {' · '}
                  <Link href={`/app/forum/topic/${last.id}`} className="relative z-10 font-medium text-[#0d213f] hover:underline">
                    {last.title}
                  </Link>
                  {' · '}
                  {last.authorName} · {last.at.toLocaleDateString('en-CA')}
                </p>
              ) : (
                <p className="text-xs text-[#94a3b8]">
                  <T k="fmNoActivity" />
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
