import { NextResponse } from 'next/server';

import { getSessionUser } from '@/lib/serverAuth';
import { hasMathAccess } from '@/lib/mathAccess';
import { findMathSheet, buildMathSheetPayload } from '@/lib/math/server';

// GET /api/math/sheet?id=<folha>&seed=<semente>
//
// Serve UMA folha do Math for Mechanics, gerada no servidor a partir
// da semente — só a quem tem o passe (hasMathAccess). Substitui a
// importação cliente de lib/math/sheets.mjs, que fazia o curso
// inteiro viajar nos bundles JS (auditoria de acessos 21/dez/2026,
// §2.3). A vista não traz respostas nem passos dos exercícios solo.
export async function GET(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  if (!(await hasMathAccess())) {
    return NextResponse.json(
      { ok: false, error: 'Locked for your current plan' },
      { status: 403 },
    );
  }
  const { searchParams } = new URL(req.url);
  const id = String(searchParams.get('id') ?? '');
  const seed = String(searchParams.get('seed') ?? '').slice(0, 32);
  const sheet = findMathSheet(id);
  if (!sheet || !seed) {
    return NextResponse.json({ ok: false, error: 'Unknown sheet' }, { status: 404 });
  }
  return NextResponse.json({ ok: true, payload: buildMathSheetPayload(sheet, seed) });
}
