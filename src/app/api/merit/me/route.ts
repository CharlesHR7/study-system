import { NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { getRankingPreferences, getUserMedals } from '@/lib/meritServer';

export const runtime = 'nodejs';

// GET /api/merit/me — a caixa de medalhas do usuário (mundos onde ele
// tem mérito, com a contagem por caminho) + o estado do opt-out.
export async function GET() {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const [medals, prefs] = await Promise.all([
    getUserMedals(user.id),
    getRankingPreferences(user.id),
  ]);
  return NextResponse.json({
    ok: true,
    medals,
    hidden: prefs.hidden,
    showRealName: prefs.showRealName,
  });
}
