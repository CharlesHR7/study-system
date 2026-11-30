import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { setRankingHidden } from '@/lib/meritServer';

export const runtime = 'nodejs';

// POST /api/merit/visibility { hidden } — opt-out dos rankings
// públicos. O mérito continua valendo na caixa de medalhas do próprio
// usuário; o nome dele só some dos quadros.
export async function POST(req: NextRequest) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({} as any));
  const hidden = body?.hidden === true;
  const saved = await setRankingHidden(user.id, hidden);
  return NextResponse.json({ ok: true, hidden, saved });
}
