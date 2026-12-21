import Link from 'next/link';
import { BadgeCheck, MessageCircle } from 'lucide-react';

import { T } from '@/lib/i18n';
import { forumBoardBySlug, forumTagLabel } from '@/lib/forum/constants';
import type { ForumTopicRow } from '@/lib/forum/server';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

// Lista de tópicos partilhada (quadro, "os meus tópicos", a seguir):
// título → tópico; selo de respondido quando há resposta aceite;
// contagem de respostas e última actividade — o índice estilo Torn.
export function ForumTopicRows({
  rows,
  aircraftLabels,
  showBoard = false,
}: {
  rows: ForumTopicRow[];
  aircraftLabels: Record<string, string>;
  showBoard?: boolean;
}) {
  return (
    <div className="space-y-3">
      {rows.map((r) => {
        const board = showBoard ? forumBoardBySlug(r.board) : null;
        return (
          <Card key={r.id} className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardContent className="pt-4 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                {board && (
                  <Badge variant="outline" className="border-[#d7dee8] text-[#0b1e3a]">
                    <T k={board.nameKey} />
                  </Badge>
                )}
                {r.tag && (
                  <Badge variant="outline" className="border-[#d7dee8] text-[#0b1e3a]">
                    {forumTagLabel(r.tag, aircraftLabels)}
                  </Badge>
                )}
                {r.status === 'resolved' ? (
                  <Badge className="gap-1 border-[#15803d] bg-[#dcfce7] text-[#14532d]" variant="outline">
                    <BadgeCheck className="h-3 w-3" /> <T k="fmResolved" />
                  </Badge>
                ) : (
                  <Badge variant="outline" className="border-[#d7dee8] text-[#64748b]">
                    <T k="fmOpen" />
                  </Badge>
                )}
                <span className="ml-auto inline-flex items-center gap-1 text-xs text-[#64748b]">
                  <MessageCircle className="h-3.5 w-3.5" />
                  <T k={r.replyCount === 1 ? 'fmReplies1' : 'fmRepliesN'} vars={{ count: r.replyCount }} />
                </span>
              </div>
              <Link
                href={`/app/forum/topic/${r.id}`}
                className="block font-display text-base font-extrabold tracking-tight text-[#0b1e3a] hover:underline"
              >
                {r.title}
              </Link>
              <div className="text-xs text-[#64748b]">
                {r.authorName} · {r.lastReplyAt.toLocaleDateString('en-CA')}
                {r.lastReplyByName && r.replyCount > 0 ? (
                  <>
                    {' '}· <T k="fmLastBy" /> {r.lastReplyByName}
                  </>
                ) : null}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
