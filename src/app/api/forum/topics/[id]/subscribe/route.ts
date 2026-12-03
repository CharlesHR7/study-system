import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';

// POST /api/forum/topics/[id]/subscribe { subscribed } — seguir/deixar
// de seguir um tópico. Quem segue recebe na caixa de correspondência
// um aviso a cada resposta nova.
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const topic = await prisma.forumTopic
    .findUnique({ where: { id }, select: { id: true } })
    .catch(() => null);
  if (!topic) return NextResponse.json({ ok: false, error: 'Topic not found' }, { status: 404 });

  const body = await req.json().catch(() => ({} as any));
  const subscribed = body?.subscribed === true;
  if (subscribed) {
    await prisma.forumSubscription
      .create({ data: { userId: user.id, topicId: id } })
      .catch(() => undefined);
  } else {
    await prisma.forumSubscription
      .deleteMany({ where: { userId: user.id, topicId: id } })
      .catch(() => undefined);
  }
  return NextResponse.json({ ok: true, subscribed });
}
