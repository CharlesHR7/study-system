import { NextRequest, NextResponse } from 'next/server';

import { getHubProfile, getHubUser } from '@/lib/hub/server';
import { ROOM_HOUSE_ACTIONS, type RoomHouseAction } from '@/lib/rooms/core';
import { getRoomById, runHouseRoomAction } from '@/lib/rooms/server';

export const runtime = 'nodejs';

function clean(v: unknown, max: number): string {
  return String(v ?? '').trim().slice(0, max);
}

/**
 * POST /api/hub-one/admin/rooms/[roomId] { action, newName? }
 * Poderes da casa sobre QUALQUER sala (pacote §1.4): renomear,
 * deslistar, relistar, suspender, reactivar, encerrar. Só admin do
 * site (dono ou AdminGrant). CADA acção grava uma linha em
 * HubRoomHouseAction — o registo de auditoria da casa.
 */
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ roomId: string }> },
) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  const { roomId } = await params;

  const profile = await getHubProfile(user);
  if (!profile.isAdmin) {
    return NextResponse.json({ ok: false, error: 'House only.' }, { status: 403 });
  }
  const room = await getRoomById(roomId);
  if (!room) return NextResponse.json({ ok: false, error: 'Not found' }, { status: 404 });

  const body = await req.json().catch(() => ({} as Record<string, unknown>));
  const action = clean(body?.action, 20) as RoomHouseAction;
  if (!(ROOM_HOUSE_ACTIONS as readonly string[]).includes(action)) {
    return NextResponse.json({ ok: false, error: 'Unknown action' }, { status: 400 });
  }
  const result = await runHouseRoomAction(user, profile, room, action, {
    newName: body?.newName ? clean(body.newName, 80) : undefined,
  });
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.code ?? 'error', code: result.code },
      { status: result.code === 'forbidden' ? 403 : 400 },
    );
  }
  return NextResponse.json({ ok: true });
}
