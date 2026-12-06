import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { flagRoom, getRoomById } from '@/lib/rooms/server';

export const runtime = 'nodejs';

function clean(v: unknown, max: number): string {
  return String(v ?? '').trim().slice(0, max);
}

/**
 * POST /api/hub-one/rooms/[roomId]/flag { reason, postId? }
 * Denúncia de sala como objecto próprio (pacote §1.5): sem postId,
 * denuncia a SALA (nome/descrição/proposta); com postId, um conteúdo
 * dela. O destino é a fila da CASA — nunca só o dono da sala.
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

  const body = await req.json().catch(() => ({} as Record<string, unknown>));
  const result = await flagRoom(user, room, {
    reason: clean(body?.reason, 500),
    postId: body?.postId ? clean(body.postId, 40) : null,
  });
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.code ?? 'error', code: result.code },
      { status: 400 },
    );
  }
  return NextResponse.json({ ok: true });
}
