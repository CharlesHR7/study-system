import { NextRequest, NextResponse } from 'next/server';

import { getHubProfile, getHubUser } from '@/lib/hub/server';
import {
  appointRoomModerator,
  getRoomActor,
  getRoomById,
  revokeRoomModerator,
} from '@/lib/rooms/server';

export const runtime = 'nodejs';

function clean(v: unknown, max: number): string {
  return String(v ?? '').trim().slice(0, max);
}

/**
 * POST /api/hub-one/rooms/[roomId]/moderators { action, email?, role?, moderatorRowId? }
 * Nomear/revogar co-moderadores da sala: SÓ o dono da sala ou a casa
 * (matriz do pacote §1.4 — co-moderador não nomeia moderadores).
 */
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
  const action = clean(body?.action, 20);

  if (action === 'appoint') {
    const result = await appointRoomModerator(
      actor,
      room,
      user,
      clean(body?.email, 200),
      clean(body?.role, 20),
    );
    if (!result.ok) {
      return NextResponse.json(
        { ok: false, error: result.code ?? 'error', code: result.code },
        { status: result.code === 'forbidden' ? 403 : 400 },
      );
    }
    return NextResponse.json({ ok: true });
  }
  if (action === 'revoke') {
    const result = await revokeRoomModerator(actor, room, user, clean(body?.moderatorRowId, 40));
    if (!result.ok) {
      return NextResponse.json({ ok: false, error: 'forbidden' }, { status: 403 });
    }
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ ok: false, error: 'Unknown action' }, { status: 400 });
}
