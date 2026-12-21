import { NextResponse } from 'next/server';

import { getSessionUser } from '@/lib/serverAuth';
import { hasMetrologyAccess } from '@/lib/metrologyAccess';
import { metrologyHintRung } from '@/lib/metrology/server';

// POST /api/metrology/hint { sheetId, seed, index, level }
//
// Um degrau da escada de ajuda, resolvido no servidor (o degrau da
// solução e o exemplo paralelo incluem passos/respostas — por isso
// nunca viajaram no bundle nem na vista da folha). Porta: sessão +
// passe do Metrology (auditoria de acessos 21/dez/2026, §2.3).
export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  if (!(await hasMetrologyAccess())) {
    return NextResponse.json(
      { ok: false, error: 'Locked for your current plan' },
      { status: 403 },
    );
  }
  const body = (await req.json().catch(() => null)) as {
    sheetId?: unknown;
    seed?: unknown;
    index?: unknown;
    level?: unknown;
  } | null;
  const sheetId = String(body?.sheetId ?? '');
  const seed = String(body?.seed ?? '').slice(0, 32);
  const index = Math.max(0, Math.min(9, Math.floor(Number(body?.index) || 0)));
  const level = Math.max(1, Math.min(4, Math.floor(Number(body?.level) || 1)));
  if (!sheetId || !seed) {
    return NextResponse.json({ ok: false, error: 'Bad hint' }, { status: 400 });
  }
  return NextResponse.json({
    ok: true,
    rung: metrologyHintRung(sheetId, seed, index, level),
  });
}
