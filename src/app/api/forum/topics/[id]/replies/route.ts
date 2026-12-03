import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { checkForumWrite, notifyForumReply } from '@/lib/forum/server';

// POST /api/forum/topics/[id]/replies — resposta num tópico do fórum.
// Quem responde passa a seguir o tópico; quem perguntou e quem segue é
// avisado na caixa de correspondência (notifyForumReply).
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const topic = await prisma.forumTopic
    .findUnique({ where: { id }, select: { id: true, title: true, authorId: true } })
    .catch(() => null);
  if (!topic) return NextResponse.json({ ok: false, error: 'Topic not found' }, { status: 404 });

  const body = await req.json().catch(() => ({} as any));
  const text = String(body?.body ?? '').trim().slice(0, 4000);
  if (!text) return NextResponse.json({ ok: false, error: 'Reply is required' }, { status: 400 });

  const check = await checkForumWrite(user, 'reply', text);
  if (!check.ok) {
    return NextResponse.json(
      { ok: false, error: 'Write limit reached.', code: check.code },
      { status: 429 },
    );
  }

  const reply = await prisma.forumReply.create({
    data: { topicId: id, authorId: user.id, body: text },
  });
  await prisma.forumTopic.update({
    where: { id },
    data: { lastReplyAt: new Date(), lastReplyById: user.id },
  });
  // Quem responde passa a seguir o tópico (estilo Torn: participou, é avisado).
  await prisma.forumSubscription
    .create({ data: { userId: user.id, topicId: id } })
    .catch(() => undefined);
  await notifyForumReply(topic, user.id);
  return NextResponse.json({ ok: true, id: reply.id });
}
