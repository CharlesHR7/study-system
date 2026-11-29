import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';

// POST /api/hub-one/posts/[id]/replies — resposta num post do Hub.
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const post = await prisma.hubPost.findUnique({ where: { id }, select: { id: true } });
  if (!post) return NextResponse.json({ ok: false, error: 'Post not found' }, { status: 404 });

  const body = await req.json().catch(() => ({} as any));
  const text = String(body?.body ?? '').trim().slice(0, 4000);
  if (!text) return NextResponse.json({ ok: false, error: 'Reply is required' }, { status: 400 });

  const reply = await prisma.hubReply.create({
    data: { postId: id, authorId: user.id, body: text },
  });
  return NextResponse.json({ ok: true, id: reply.id });
}
