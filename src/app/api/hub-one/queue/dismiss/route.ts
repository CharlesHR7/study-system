import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import { getHubProfile, getHubUser } from '@/lib/hub/server';
import { hasQueueRights } from '@/lib/hub/queue';

// POST /api/hub-one/queue/dismiss { postId } — o especialista/moderador
// tira o item da SUA fila SEM validar: o estado público não muda (sem
// ponto, sem validação), outro especialista da aeronave continua
// vendo, e validar pelo post segue possível. A linha HubQueueDismissal
// é o registro da ação (quem, qual post, quando).
export async function POST(req: NextRequest) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const profile = await getHubProfile(user);
  if (!hasQueueRights(profile)) {
    return NextResponse.json(
      { ok: false, error: 'Only specialists and moderators have a validation queue.' },
      { status: 403 },
    );
  }

  const body = await req.json().catch(() => ({} as any));
  const postId = String(body?.postId ?? '');
  if (!postId) return NextResponse.json({ ok: false, error: 'postId is required.' }, { status: 400 });
  const post = await prisma.hubPost.findUnique({ where: { id: postId }, select: { id: true } });
  if (!post) return NextResponse.json({ ok: false, error: 'Post not found' }, { status: 404 });

  try {
    await prisma.hubQueueDismissal.upsert({
      where: { userId_postId: { userId: user.id, postId } },
      create: { userId: user.id, postId },
      update: {},
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Queue storage is not available yet.', pendingSql: true },
      { status: 503 },
    );
  }
  return NextResponse.json({ ok: true });
}
