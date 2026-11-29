import { NextResponse } from 'next/server';

import { prisma } from '@/lib/prisma';
import { getHubProfile, getHubUser } from '@/lib/hub/server';

export const runtime = 'nodejs';

/**
 * POST /api/hub-one/flags { postId, reason }
 * Sinalizar um post pra moderação — privilégio do Colaborador (1ª
 * solução validada) pra cima, na escada do Charles (2026-11-29).
 */
export async function POST(req: Request) {
  const user = await getHubUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const postId = typeof body?.postId === 'string' ? body.postId : '';
  const reason = typeof body?.reason === 'string' ? body.reason.trim().slice(0, 500) : '';

  const post = postId ? await prisma.hubPost.findUnique({ where: { id: postId }, select: { id: true } }) : null;
  if (!post) {
    return NextResponse.json({ ok: false, error: 'Post not found.' }, { status: 404 });
  }
  if (reason.length < 3) {
    return NextResponse.json({ ok: false, error: 'Tell moderation what the problem is.' }, { status: 400 });
  }

  const profile = await getHubProfile(user);
  if (profile.validatedTotal < 1 && !profile.isModerator) {
    return NextResponse.json(
      { ok: false, error: 'Flagging unlocks at Contributor level (first validated solution).' },
      { status: 403 },
    );
  }

  const flag = await prisma.hubModerationFlag.create({
    data: { postId, reporterId: user.id, reason },
    select: { id: true },
  });
  return NextResponse.json({ ok: true, id: flag.id });
}
