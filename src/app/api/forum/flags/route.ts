import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';

// POST /api/forum/flags { topicId?, replyId?, reason } — sinalizar um
// tópico ou uma resposta do fórum. Cai na MESMA fila de moderação do
// Hub (a secção de sinalizações da home do Hub ganha a lista do fórum
// ao lado) — uma fila só, a mesma equipa. Um aviso aberto por pessoa e
// alvo: sinalizar duas vezes não empilha.
export async function POST(req: NextRequest) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({} as any));
  const topicId = typeof body?.topicId === 'string' && body.topicId ? body.topicId : null;
  const replyId = typeof body?.replyId === 'string' && body.replyId ? body.replyId : null;
  const reason = String(body?.reason ?? '').trim().slice(0, 500);
  if (!topicId && !replyId) {
    return NextResponse.json({ ok: false, error: 'Nothing to report.' }, { status: 400 });
  }
  if (reason.length < 3) {
    return NextResponse.json({ ok: false, error: 'Tell moderation what the problem is.' }, { status: 400 });
  }

  try {
    let resolvedTopicId = topicId;
    if (replyId) {
      const reply = await prisma.forumReply.findUnique({
        where: { id: replyId },
        select: { topicId: true },
      });
      if (!reply) return NextResponse.json({ ok: false, error: 'Reply not found.' }, { status: 404 });
      resolvedTopicId = reply.topicId;
    } else if (topicId) {
      const topic = await prisma.forumTopic.findUnique({
        where: { id: topicId },
        select: { id: true },
      });
      if (!topic) return NextResponse.json({ ok: false, error: 'Topic not found.' }, { status: 404 });
    }

    const existing = await prisma.forumFlag.findFirst({
      where: {
        reporterId: user.id,
        status: 'open',
        ...(replyId ? { replyId } : { topicId: resolvedTopicId, replyId: null }),
      },
      select: { id: true },
    });
    if (existing) return NextResponse.json({ ok: true, id: existing.id, already: true });

    const flag = await prisma.forumFlag.create({
      data: { topicId: resolvedTopicId, replyId, reporterId: user.id, reason },
      select: { id: true },
    });
    return NextResponse.json({ ok: true, id: flag.id });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Reporting is not available yet. Please try again later.' },
      { status: 503 },
    );
  }
}
