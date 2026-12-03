import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { markEdited } from '@/lib/editedAt';

// PATCH /api/hub-one/posts/[id]/replies/[replyId] — o AUTOR edita a
// própria resposta do Hub. Não-autor: 403. Se era a resposta
// vencedora, continua vencedora (só muda o texto); sem notificações.
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; replyId: string }> },
) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const { id, replyId } = await params;
  const reply = await prisma.hubReply
    .findUnique({ where: { id: replyId }, select: { id: true, postId: true, authorId: true } })
    .catch(() => null);
  if (!reply || reply.postId !== id) {
    return NextResponse.json({ ok: false, error: 'Reply not found' }, { status: 404 });
  }
  if (reply.authorId !== user.id) {
    return NextResponse.json({ ok: false, error: 'Only the author can edit this reply.' }, { status: 403 });
  }

  const body = await req.json().catch(() => ({} as any));
  const text = String(body?.body ?? '').trim().slice(0, 4000);
  if (!text) return NextResponse.json({ ok: false, error: 'Reply is required' }, { status: 400 });

  await prisma.hubReply.update({ where: { id: replyId }, data: { body: text } });
  await markEdited('HubReply', replyId);
  return NextResponse.json({ ok: true });
}
