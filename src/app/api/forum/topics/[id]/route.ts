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

function clean(v: unknown, max: number): string {
  return String(v ?? '').trim().slice(0, max);
}

// PATCH /api/forum/topics/[id] — o AUTOR edita o próprio tópico
// (título + corpo). Não-autor: 403. Moderadores NÃO editam posts
// alheios. Editar não notifica ninguém, não mexe em subscrições,
// contadores nem na resposta aceite — só o texto e a marca (editado).
export async function PATCH(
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
    return NextResponse.json({ ok: false, error: 'Only the author can edit this topic.' }, { status: 403 });
  }

  const body = await req.json().catch(() => ({} as any));
  const title = clean(body?.title, 160);
  const text = clean(body?.body, 8000);
  if (title.length < 3) {
    return NextResponse.json({ ok: false, error: 'Give your topic a clear title.' }, { status: 400 });
  }
  if (!text) {
    return NextResponse.json({ ok: false, error: 'Write your question.' }, { status: 400 });
  }

  // A regra anti-links de contas novas vale também ao editar (a regra
  // de ritmo de checkForumWrite conta CRIAÇÕES — não se aplica aqui).
  const me = await prisma.user
    .findUnique({ where: { id: user.id }, select: { createdAt: true } })
    .catch(() => null);
  const isNew = me
    ? Date.now() - me.createdAt.getTime() < FORUM_NEW_ACCOUNT_DAYS * 24 * 60 * 60 * 1000
    : false;
  const limits = isNew ? FORUM_LIMITS_NEW : FORUM_LIMITS_ESTABLISHED;
  if (!limits.linksAllowed && forumTextHasLink(`${title}\n${text}`)) {
    return NextResponse.json(
      { ok: false, error: 'Write limit reached.', code: 'links' },
      { status: 429 },
    );
  }

  await prisma.forumTopic.update({ where: { id }, data: { title, body: text } });
  await markEdited('ForumTopic', id);
  return NextResponse.json({ ok: true });
}
