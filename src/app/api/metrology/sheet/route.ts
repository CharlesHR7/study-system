import { NextResponse } from 'next/server';

import { getSessionUser } from '@/lib/serverAuth';
import { hasMetrologyAccess } from '@/lib/metrologyAccess';
import { findMetrologySheet, buildMetrologySheetPayload } from '@/lib/metrology/server';

// GET /api/metrology/sheet?id=<folha>&seed=<semente>&set=sheet|short
//
// Serve UMA folha do Metrology for Mechanics (ou o conjunto curto),
// gerada no servidor a partir da semente — só a quem tem o passe
// (hasMetrologyAccess). Substitui a importação cliente de
// lib/metrology/sheets.mjs, que fazia o curso inteiro viajar nos
// bundles JS (auditoria de acessos 21/dez/2026, §2.3). A vista não
// traz respostas nem passos dos exercícios solo.
export async function GET(req: Request) {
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
  const { searchParams } = new URL(req.url);
  const id = String(searchParams.get('id') ?? '');
  const seed = String(searchParams.get('seed') ?? '').slice(0, 32);
  const set = searchParams.get('set') === 'short' ? 'short' : 'sheet';
  const sheet = findMetrologySheet(id);
  if (!sheet || !seed) {
    return NextResponse.json({ ok: false, error: 'Unknown sheet' }, { status: 404 });
  }
  return NextResponse.json({
    ok: true,
    payload: buildMetrologySheetPayload(sheet, seed, set),
  });
}
