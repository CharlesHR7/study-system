import { NextRequest, NextResponse } from 'next/server';

import { getHubProfile, getHubUser } from '@/lib/hub/server';
import { houseReservedNameChange } from '@/lib/rooms/server';

export const runtime = 'nodejs';

function clean(v: unknown, max: number): string {
  return String(v ?? '').trim().slice(0, max);
}

/**
 * POST /api/hub-one/admin/reserved-names { op: 'add'|'remove', value, kind?, note? }
 * A lista de nomes reservados é da casa e editável por ela SEM deploy
 * (pré-condição do pacote §1.3). Só admin do site. Cada mudança fica
 * registada em HubRoomHouseAction (roomId nulo).
 */
export async function POST(req: NextRequest) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const profile = await getHubProfile(user);
  if (!profile.isAdmin) {
    return NextResponse.json({ ok: false, error: 'House only.' }, { status: 403 });
  }
  const body = await req.json().catch(() => ({} as Record<string, unknown>));
  const op = clean(body?.op, 10);
  if (op !== 'add' && op !== 'remove') {
    return NextResponse.json({ ok: false, error: 'Unknown op' }, { status: 400 });
  }
  const result = await houseReservedNameChange(user, profile, {
    op,
    value: clean(body?.value, 80),
    kind: body?.kind ? clean(body.kind, 10) : undefined,
    note: body?.note ? clean(body.note, 200) : undefined,
  });
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.code ?? 'error', code: result.code },
      { status: result.code === 'forbidden' ? 403 : 400 },
    );
  }
  return NextResponse.json({ ok: true });
}
