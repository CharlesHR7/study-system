import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';

// POST /api/hub-one/posts/[id]/worked — alterna a marca "funcionou pra mim".
// É só um SINAL da comunidade: não gera ponto, cupom nem validação.
export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const post = await prisma.hubPost.findUnique({ where: { id }, select: { id: true } });
  if (!post) return NextResponse.json({ ok: false, error: 'Post not found' }, { status: 404 });

  const existing = await prisma.hubWorkedMark.findUnique({
    where: { postId_userId: { postId: id, userId: user.id } },
  });
  if (existing) {
    await prisma.hubWorkedMark.delete({ where: { id: existing.id } });
    const count = await prisma.hubWorkedMark.count({ where: { postId: id } });
    return NextResponse.json({ ok: true, marked: false, count });
  }
  await prisma.hubWorkedMark.create({ data: { postId: id, userId: user.id } });
  const count = await prisma.hubWorkedMark.count({ where: { postId: id } });
  return NextResponse.json({ ok: true, marked: true, count });
}
