import { NextRequest, NextResponse } from 'next/server';

import { getHubProfile, getHubUser } from '@/lib/hub/server';
import { createRoomPost, getRoomActor, getRoomById } from '@/lib/rooms/server';

export const runtime = 'nodejs';

function clean(v: unknown, max: number): string {
  return String(v ?? '').trim().slice(0, max);
}

/**
 * POST /api/hub-one/rooms/[roomId]/posts — abrir uma conversa na sala.
 * Qualquer conta com sessão que possa ver a sala; sala suspensa ou
 * encerrada não recebe conversa. Sem pontos e sem selo: conversa de
 * sala nunca toca no ledger nem nas validações do Hub.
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
  const result = await createRoomPost(user, actor, room, {
    title: clean(body?.title, 160),
    body: clean(body?.body, 8000),
  });
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.code ?? 'error', code: result.code },
      { status: result.code === 'forbidden' ? 403 : result.code === 'limit' ? 429 : 400 },
    );
  }
  return NextResponse.json({ ok: true, postId: result.postId });
}
