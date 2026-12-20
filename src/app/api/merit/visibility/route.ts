import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import {
  getRankingPreferences,
  setRankingHidden,
  setRankingShowRealName,
} from '@/lib/meritServer';

export const runtime = 'nodejs';

// POST /api/merit/visibility { hidden?, showRealName? } —
// preferências dos quadros públicos, atualizadas parcialmente:
// hidden tira o usuário dos rankings; showRealName é o consentimento
// explícito para mostrar o nome completo (sem ele, só o username).
export async function POST(req: NextRequest) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({} as any));
  let saved = true;
  if (typeof body?.hidden === 'boolean') {
    saved = (await setRankingHidden(user.id, body.hidden)) && saved;
  }
  if (typeof body?.showRealName === 'boolean') {
    saved = (await setRankingShowRealName(user.id, body.showRealName)) && saved;
  }
  const prefs = await getRankingPreferences(user.id);
  return NextResponse.json({ ok: true, ...prefs, saved });
}
