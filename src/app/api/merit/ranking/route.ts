import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { meritWorld } from '@/lib/merit';
import { getMeritBoard, getMeritStanding } from '@/lib/meritServer';

export const runtime = 'nodejs';

// GET /api/merit/ranking?world=m — Top 10 público do mundo (só quem
// NÃO fez opt-out) + o standing do próprio usuário naquele mundo.
export async function GET(req: NextRequest) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const world = req.nextUrl.searchParams.get('world') ?? 'm';
  if (!meritWorld(world)) {
    return NextResponse.json({ ok: false, error: 'Unknown world' }, { status: 400 });
  }

  const [board, me] = await Promise.all([
    getMeritBoard(world, user.id),
    getMeritStanding(user.id, world),
  ]);
  return NextResponse.json({ ok: true, world, board, me });
}
