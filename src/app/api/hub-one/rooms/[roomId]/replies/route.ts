import { NextRequest, NextResponse } from 'next/server';

import { getHubProfile, getHubUser } from '@/lib/hub/server';
import { createRoomReply, getRoomActor, getRoomById } from '@/lib/rooms/server';

export const runtime = 'nodejs';

function clean(v: unknown, max: number): string {
  return String(v ?? '').trim().slice(0, max);
}

/** POST /api/hub-one/rooms/[roomId]/replies { postId, body } */
export async function POST(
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
  const postId = clean(body?.postId, 40);
  if (!postId) return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });

  const result = await createRoomReply(user, actor, room, postId, clean(body?.body, 8000));
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.code ?? 'error', code: result.code },
      { status: result.code === 'forbidden' ? 403 : result.code === 'limit' ? 429 : 400 },
    );
  }
  return NextResponse.json({ ok: true });
}
