import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowLeft, BadgeCheck } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import { getHubProfile, getHubUser } from '@/lib/hub/server';
import { getHubAircraftLabels } from '@/lib/hub/aircraft';
import { forumBoardBySlug, forumTagLabel } from '@/lib/forum/constants';
import { getForumTopicDetail } from '@/lib/forum/server';
import {
  ForumAcceptButton,
  ForumEditReplyButton,
  ForumEditTopicButton,
  ForumFlagButton,
  ForumFollowButton,
  ForumReplyForm,
} from '@/components/forum/ForumTopicActions';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

// Tópico do fórum: a pergunta, a resposta aceite em destaque no topo
// (o próximo aluno encontra-a em segundos), as restantes respostas, e
// os gestos — responder, seguir (avisos na caixa), aceitar, denunciar.
export default async function ForumTopicPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const { id } = await params;
  const topic = await getForumTopicDetail(id, user.id);
  if (!topic) notFound();
  const board = forumBoardBySlug(topic.board);

  const profile = await getHubProfile(user);
  const labels = await getHubAircraftLabels();
  const isAuthor = topic.authorId === user.id;
  const canAccept = isAuthor || profile.isModerator;
  const accepted = topic.acceptedReplyId
    ? (topic.replies.find((r) => r.id === topic.acceptedReplyId) ?? null)
    : null;
  const rest = accepted ? topic.replies.filter((r) => r.id !== accepted.id) : topic.replies;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <Link href={board ? `/app/forum/${board.slug}` : ROUTES.forum} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">
            <ArrowLeft className="h-4 w-4" />{' '}
            {board ? <T k={board.nameKey} /> : <T k="fmBackForum" />}
          </Link>
        <div className="flex flex-wrap items-center gap-2">
          {topic.tag && (
            <Badge variant="outline" className="border-[#d7dee8] text-[#0b1e3a]">
              {forumTagLabel(topic.tag, labels)}
            </Badge>
          )}
          {topic.status === 'resolved' ? (
            <Badge className="gap-1 border-[#15803d] bg-[#dcfce7] text-[#14532d]" variant="outline">
              <BadgeCheck className="h-3 w-3" /> <T k="fmResolved" />
            </Badge>
          ) : (
            <Badge variant="outline" className="border-[#d7dee8] text-[#64748b]">
              <T k="fmOpen" />
            </Badge>
          )}
        </div>
        <h1 className="font-display text-3xl font-black tracking-tight text-[#0b1e3a]">{topic.title}</h1>
        <p className="text-xs text-[#64748b]">
          {topic.authorName} · {topic.createdAt.toLocaleDateString('en-CA')}
          {topic.editedAt && (
            <>
              {' '}
              · <T k="fmEdited" />
            </>
          )}
        </p>
      </div>

      <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <CardContent className="pt-5 space-y-4">
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-[#334155]">{topic.body}</p>
          <div className="flex flex-wrap items-center gap-2 border-t border-[#eef1f5] pt-3">
            <ForumFollowButton topicId={topic.id} initial={topic.following} />
            {isAuthor && (
              <ForumEditTopicButton topicId={topic.id} initialTitle={topic.title} initialBody={topic.body} />
            )}
            {!isAuthor && <ForumFlagButton topicId={topic.id} />}
          </div>
        </CardContent>
      </Card>

      {isAuthor && topic.status !== 'resolved' && topic.replies.length > 0 && (
        <p className="text-xs font-medium text-[#92400e]">
          <T k="fmAcceptHint" />
        </p>
      )}

      {accepted && (
        <Card className="rounded-[20px] border-[#15803d] bg-[#f0fdf4] shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardContent className="pt-5 space-y-3">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#15803d]">
              <BadgeCheck className="h-4 w-4" /> <T k="fmAccepted" />
            </div>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-[#334155]">{accepted.body}</p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-[#64748b]">
                {accepted.authorName} · {accepted.createdAt.toLocaleDateString('en-CA')}
                {accepted.editedAt && (
                  <>
                    {' '}
                    · <T k="fmEdited" />
                  </>
                )}
              </span>
              {accepted.authorId === user.id && (
                <ForumEditReplyButton topicId={topic.id} replyId={accepted.id} initialBody={accepted.body} />
              )}
              {canAccept && (
                <ForumAcceptButton topicId={topic.id} replyId={accepted.id} accepted />
              )}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">
        {rest.map((r) => (
          <Card key={r.id} className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardContent className="pt-4 space-y-3">
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-[#334155]">{r.body}</p>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-[#64748b]">
                  {r.authorName} · {r.createdAt.toLocaleDateString('en-CA')}
                  {r.editedAt && (
                    <>
                      {' '}
                      · <T k="fmEdited" />
                    </>
                  )}
                </span>
                <span className="ml-auto inline-flex flex-wrap items-center gap-2">
                  {r.authorId === user.id && (
                    <ForumEditReplyButton topicId={topic.id} replyId={r.id} initialBody={r.body} />
                  )}
                  {canAccept && (
                    <ForumAcceptButton topicId={topic.id} replyId={r.id} accepted={false} />
                  )}
                  {r.authorId !== user.id && <ForumFlagButton topicId={topic.id} replyId={r.id} />}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <CardContent className="pt-5">
          <ForumReplyForm topicId={topic.id} />
        </CardContent>
      </Card>
    </div>
  );
}
