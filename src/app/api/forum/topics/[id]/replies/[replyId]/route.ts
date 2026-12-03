import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import {
  FORUM_LIMITS_ESTABLISHED,
  FORUM_LIMITS_NEW,
  FORUM_NEW_ACCOUNT_DAYS,
  forumTextHasLink,
} from '@/lib/forum/constants';
import { markEdited } from '@/lib/editedAt';

// PATCH /api/forum/topics/[id]/replies/[replyId] — o AUTOR edita a
// própria resposta. Não-autor: 403. Se a resposta era a aceite,
// continua aceite (só muda o texto); editar não gera notificações.
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; replyId: string }> },
) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const { id, replyId } = await params;
  const reply = await prisma.forumReply
    .findUnique({ where: { id: replyId }, select: { id: true, topicId: true, authorId: true } })
    .catch(() => null);
  if (!reply || reply.topicId !== id) {
    return NextResponse.json({ ok: false, error: 'Reply not found' }, { status: 404 });
  }
  if (reply.authorId !== user.id) {
    return NextResponse.json({ ok: false, error: 'Only the author can edit this reply.' }, { status: 403 });
  }

  const body = await req.json().catch(() => ({} as any));
  const text = String(body?.body ?? '').trim().slice(0, 4000);
  if (!text) return NextResponse.json({ ok: false, error: 'Reply is required' }, { status: 400 });

  const me = await prisma.user
    .findUnique({ where: { id: user.id }, select: { createdAt: true } })
    .catch(() => null);
  const isNew = me
    ? Date.now() - me.createdAt.getTime() < FORUM_NEW_ACCOUNT_DAYS * 24 * 60 * 60 * 1000
    : false;
  const limits = isNew ? FORUM_LIMITS_NEW : FORUM_LIMITS_ESTABLISHED;
  if (!limits.linksAllowed && forumTextHasLink(text)) {
    return NextResponse.json(
      { ok: false, error: 'Write limit reached.', code: 'links' },
      { status: 429 },
    );
  }

  await prisma.forumReply.update({ where: { id: replyId }, data: { body: text } });
  await markEdited('ForumReply', replyId);
  return NextResponse.json({ ok: true });
}
