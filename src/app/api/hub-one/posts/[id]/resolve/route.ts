import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import { canResolveQuestion, getHubProfile, getHubUser } from '@/lib/hub/server';
import { clearQueueNotifications, notifyQueueEntry } from '@/lib/hub/queue';

// POST /api/hub-one/posts/[id]/resolve — marca a resposta que FUNCIONOU
// numa Pergunta (a marca é uma NOMEAÇÃO: pergunta "resolvida por quem
// perguntou", pendente do crédito do especialista — entra na fila dele
// e ele é avisado) ou desfaz a marca ({ replyId: null }: desfixa,
// reabre, sai da fila). Quem pode: quem perguntou, moderador ou
// Especialista da aeronave. Ponto, se houver, nasce só no crédito.
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const post = await prisma.hubPost.findUnique({ where: { id } });
  if (!post) return NextResponse.json({ ok: false, error: 'Post not found' }, { status: 404 });
  if (post.kind !== 'question') {
    return NextResponse.json({ ok: false, error: 'Only questions can be resolved.' }, { status: 400 });
  }

  const profile = await getHubProfile(user);
  if (!canResolveQuestion(user, profile, post)) {
    return NextResponse.json(
      { ok: false, error: 'Only the person who asked, a moderator, or a Specialist of this aircraft can resolve this question.' },
      { status: 403 },
    );
  }

  const body = await req.json().catch(() => ({} as any));
  const replyId = body?.replyId === null ? null : String(body?.replyId ?? '');

  if (replyId === null) {
    await prisma.hubPost.update({
      where: { id },
      data: { status: 'open', winningReplyId: null },
    });
    // Nomeação retirada: o item sai da fila e o aviso não lido some.
    await clearQueueNotifications(id);
    return NextResponse.json({ ok: true, status: 'open' });
  }

  const reply = await prisma.hubReply.findUnique({ where: { id: replyId } });
  if (!reply || reply.postId !== id) {
    return NextResponse.json({ ok: false, error: 'Reply not found on this question.' }, { status: 400 });
  }
  const wasResolved = post.status === 'resolved';
  await prisma.hubPost.update({
    where: { id },
    data: { status: 'resolved', winningReplyId: replyId },
  });
  // NOMEAÇÃO: a pergunta entra na fila dos especialistas da aeronave e
  // eles são avisados. Nada oficial acontece aqui — conversão e pontos
  // só nascem no crédito do especialista (validate).
  if (!wasResolved) await notifyQueueEntry(post, user.id);
  return NextResponse.json({ ok: true, status: 'resolved' });
}
