import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowLeft, MessagesSquare, PenLine } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import { getHubProfile, getHubUser } from '@/lib/hub/server';
import { getHubAircraftLabels } from '@/lib/hub/aircraft';
import { forumBoardBySlug } from '@/lib/forum/constants';
import { listBoardTopics } from '@/lib/forum/server';
import { ForumTopicRows } from '@/components/forum/ForumTopicRows';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

// Quadro do fórum: tópicos por actividade mais recente (o tópico com
// resposta nova sobe ao topo — é assim que a conversa se mantém viva).
export default async function ForumBoardPage({
  params,
}: {
  params: Promise<{ board: string }>;
}) {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const { board: boardSlug } = await params;
  const board = forumBoardBySlug(boardSlug);
  if (!board) notFound();

  const profile = await getHubProfile(user);
  const canPost = !board.houseOnly || profile.isModerator;
  const [topics, labels] = await Promise.all([
    listBoardTopics(board.slug),
    getHubAircraftLabels(),
  ]);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="space-y-2">
        <Link href={ROUTES.forum} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">
            <ArrowLeft className="h-4 w-4" /> <T k="fmBackForum" />
          </Link>
        <h1 className="flex items-center gap-2 font-display text-3xl font-black tracking-tight text-[#0b1e3a] md:text-4xl">
          <MessagesSquare className="h-6 w-6 text-[#b45309]" />
          <T k={board.nameKey} />
          {board.houseOnly && (
            <Badge variant="outline" className="border-[#f59e0b] bg-[#fef3c7] text-[#92400e]">
              <T k="fmHouseOnly" />
            </Badge>
          )}
        </h1>
        <p className="text-sm text-[#334155] max-w-2xl">
          <T k={board.descKey} />
        </p>
      </div>

      {canPost && (
        <div>
          <Button asChild className="rounded-full bg-amber-500 px-5 py-2 text-sm font-bold text-[#0b1e3a] hover:bg-amber-400">
            <Link href={`/app/forum/${board.slug}/new`}>
              <PenLine className="h-4 w-4" /> <T k="fmNewTopic" />
            </Link>
          </Button>
        </div>
      )}

      {topics.length === 0 ? (
        <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardContent className="pt-6 text-sm text-[#64748b]">
            <T k="fmBoardEmpty" />
          </CardContent>
        </Card>
      ) : (
        <>
          <ForumTopicRows rows={topics} aircraftLabels={labels} />
          {/* Lista longa: o botão de perguntar repete no fundo — ninguém
              devia ter de voltar ao topo para abrir o seu tópico. */}
          {canPost && topics.length >= 6 && (
            <div>
              <Button asChild className="rounded-full bg-amber-500 px-5 py-2 text-sm font-bold text-[#0b1e3a] hover:bg-amber-400">
                <Link href={`/app/forum/${board.slug}/new`}>
                  <PenLine className="h-4 w-4" /> <T k="fmNewTopic" />
                </Link>
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
