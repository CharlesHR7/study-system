import { NextRequest, NextResponse } from 'next/server';

import { getHubProfile, getHubUser } from '@/lib/hub/server';
import { createMemberRoom } from '@/lib/rooms/server';

export const runtime = 'nodejs';

function clean(v: unknown, max: number): string {
  return String(v ?? '').trim().slice(0, max);
}

/**
 * POST /api/hub-one/rooms — criar uma sala de membro (Etapa B, Fase 1).
 * A regra de criação mora no servidor (lib/rooms/server): na Fase 1 só
 * a casa e os moderadores fundadores criam; conta comum recebe 403.
 * Nome reservado só passa para a casa.
 */
export async function POST(req: NextRequest) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const profile = await getHubProfile(user);
  const body = await req.json().catch(() => ({} as Record<string, unknown>));
  const result = await createMemberRoom(user, profile, {
    name: clean(body?.name, 80),
    description: clean(body?.description, 1000),
    language: clean(body?.language, 8),
    visibility: clean(body?.visibility, 20),
  });

  if (!result.ok) {
    const status =
      result.code === 'forbidden' || result.code === 'reserved'
        ? 403
        : result.code === 'slug-taken'
          ? 409
          : result.code === 'unavailable'
            ? 503
            : 400;
    return NextResponse.json(
      { ok: false, error: result.code, code: result.code, reservedName: result.reservedName },
      { status },
    );
  }
  return NextResponse.json({ ok: true, slug: result.room.slug });
}
