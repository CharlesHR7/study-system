import { NextRequest, NextResponse } from 'next/server';

import { prisma } from '@/lib/prisma';
import { getHubProfile, getHubUser } from '@/lib/hub/server';
import { canEditRoom } from '@/lib/rooms/core';
import { deleteRoomContent, getRoomActor, getRoomById } from '@/lib/rooms/server';

export const runtime = 'nodejs';

function clean(v: unknown, max: number): string {
  return String(v ?? '').trim().slice(0, max);
}

/**
 * PATCH /api/hub-one/rooms/[roomId] — editar a sala (dono da sala ou
 * casa): descrição, idioma principal e visibilidade. Nome e slug NÃO
 * se editam aqui — renomear é poder da casa (com registo de auditoria).
 * DELETE de conteúdo (posts/respostas) também passa por aqui, com
 * { deletePostId } ou { deleteReplyId } — dono, co-moderador ou casa.
 */
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ roomId: string }> },
) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  const { roomId } = await params;

  const room = await getRoomById(roomId);
  if (!room) return NextResponse.json({ ok: false, error: 'Not found' }, { status: 404 });

  const profile = await getHubProfile(user);
  const actor = await getRoomActor(user, profile, room);
  const body = await req.json().catch(() => ({} as Record<string, unknown>));

  // Remoção de conteúdo da sala (moderação interna).
  const deletePostId = body?.deletePostId ? clean(body.deletePostId, 40) : '';
  const deleteReplyId = body?.deleteReplyId ? clean(body.deleteReplyId, 40) : '';
  if (deletePostId || deleteReplyId) {
    const result = await deleteRoomContent(actor, room, {
      postId: deletePostId || undefined,
      replyId: deleteReplyId || undefined,
    });
    if (!result.ok) {
      return NextResponse.json({ ok: false, error: 'forbidden' }, { status: 403 });
    }
    return NextResponse.json({ ok: true });
  }

  if (!canEditRoom(actor)) {
    return NextResponse.json({ ok: false, error: 'forbidden' }, { status: 403 });
  }
  const data: { description?: string; language?: string; visibility?: string } = {};
  if (typeof body?.description === 'string') data.description = clean(body.description, 1000);
  if (typeof body?.language === 'string') {
    const lang = clean(body.language, 8).toLowerCase();
    if (!lang) return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
    data.language = lang;
  }
  if (typeof body?.visibility === 'string') {
    const vis = clean(body.visibility, 20);
    if (!['public', 'unlisted', 'invite'].includes(vis)) {
      return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
    }
    data.visibility = vis;
  }
  if (Object.keys(data).length === 0) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
  }
  try {
    await prisma.hubMemberRoom.update({ where: { id: room.id }, data });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: 'unavailable' }, { status: 503 });
  }
}
