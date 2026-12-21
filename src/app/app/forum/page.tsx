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
      <div>
        <Link href={ROUTES.appHome} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">
          <ArrowLeft className="h-4 w-4" /> <T k="libBack" />
        </Link>
      </div>

      {/* Faixa navy de abertura do padrão da casa: título + o meu
          rasto na comunidade em contadores. */}
      <section className="overflow-hidden rounded-[24px] bg-[#0b1e3a] text-white shadow-[0_8px_28px_rgba(13,33,63,0.12)]">
        <div className="p-6 md:p-8">
          <h1 className="flex items-center gap-2 font-display text-3xl font-black tracking-tight md:text-4xl">
            <MessagesSquare className="h-7 w-7 text-amber-400" />
            <T k="fmTitle" />
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-200">
            <T k="fmIntro" />
          </p>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-300">
            <T k="fmRules" />
          </p>
          <div className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
            {[
              { k: 'fmStatTopics' as const, v: stats.myTopics },
              { k: 'fmStatFollowing' as const, v: stats.following },
              { k: 'fmStatAccepted' as const, v: stats.accepted },
            ].map((s) => (
              <span key={s.k}>
                <b className="block font-display text-2xl font-extrabold leading-none">{s.v}</b>
                <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300">
                  <T k={s.k} />
                </span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Busca + os meus tópicos */}
      <div className="flex flex-wrap items-center gap-2">
        <form action="/app/forum/search" method="get" className="flex min-w-0 flex-1 items-center gap-2">
          <Input name="q" className="min-w-0 flex-1 rounded-full bg-white" />
          <Button type="submit" className="rounded-full bg-amber-500 px-4 py-2 text-sm font-bold text-[#0b1e3a] hover:bg-amber-400">
            <Search className="h-4 w-4" /> <T k="fmSearch" />
          </Button>
        </form>
        <Link href="/app/forum/mine" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">
            <PenLine className="h-4 w-4" /> <T k="fmMine" />
          </Link>
      </div>

      {/* Quadros */}
      <div className="space-y-3">
        {boards.map(({ board, topics, last }) => (
          <Card key={board.slug} className="relative rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] transition-shadow hover:shadow-md">
            <CardContent className="pt-4 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                {/* Carta inteira é a porta do quadro (link esticado);
                    o link do último tópico fica por cima (z-10). */}
                <Link
                  href={`/app/forum/${board.slug}`}
                  className="font-display text-base font-extrabold tracking-tight text-[#0b1e3a] hover:underline after:absolute after:inset-0"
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
                  <Link href={`/app/forum/topic/${last.id}`} className="relative z-10 font-medium text-[#0b1e3a] hover:underline">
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
