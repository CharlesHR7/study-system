import { NextRequest, NextResponse } from 'next/server';

import { getHubProfile, getHubUser } from '@/lib/hub/server';
import { resolveRoomFlag } from '@/lib/rooms/server';

export const runtime = 'nodejs';

/**
 * POST /api/hub-one/rooms/flags/[flagId]/resolve — a fila das
 * denúncias de salas é da casa: moderadores (fundadores ou nomeados)
 * e admin marcam resolvida. O dono da sala denunciada NÃO resolve
 * denúncias da própria sala por esta via se não for moderador da casa.
 */
export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ flagId: string }> },
) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  const profile = await getHubProfile(user);
  if (!profile.isModerator) {
    return NextResponse.json({ ok: false, error: 'Moderators only.' }, { status: 403 });
  }
  const { flagId } = await params;
  const ok = await resolveRoomFlag(flagId, user.id);
  if (!ok) return NextResponse.json({ ok: false, error: 'unavailable' }, { status: 503 });
  return NextResponse.json({ ok: true });
}
