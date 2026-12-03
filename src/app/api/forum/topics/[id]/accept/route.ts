import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import { getHubProfile, getHubUser } from '@/lib/hub/server';

// POST /api/forum/topics/[id]/accept { replyId | null } — resposta
// aceite do fórum: o mesmo gesto do Hub (quem perguntou marca "a que
// respondeu"), SEM pontos nem vouches — no fórum, ajudar vale o
// contador de respostas aceites no perfil (regra do dono, 2026-12-02).
// Pode marcar: quem perguntou ou um moderador.
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const topic = await prisma.forumTopic
    .findUnique({ where: { id }, select: { id: true, authorId: true } })
    .catch(() => null);
  if (!topic) return NextResponse.json({ ok: false, error: 'Topic not found' }, { status: 404 });

  if (topic.authorId !== user.id) {
    const profile = await getHubProfile(user);
    if (!profile.isModerator) {
      return NextResponse.json(
        { ok: false, error: 'Only the person who asked (or a moderator) can mark the answer.' },
        { status: 403 },
      );
    }
  }

  const body = await req.json().catch(() => ({} as any));
  const replyId = typeof body?.replyId === 'string' && body.replyId ? body.replyId : null;
  if (replyId) {
    const reply = await prisma.forumReply.findUnique({
      where: { id: replyId },
      select: { topicId: true },
    });
    if (!reply || reply.topicId !== id) {
      return NextResponse.json({ ok: false, error: 'Reply not found in this topic.' }, { status: 400 });
    }
  }
  await prisma.forumTopic.update({
    where: { id },
    data: { acceptedReplyId: replyId, status: replyId ? 'resolved' : 'open' },
  });
  return NextResponse.json({ ok: true, acceptedReplyId: replyId });
}
