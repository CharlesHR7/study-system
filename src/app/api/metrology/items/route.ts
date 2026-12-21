import { NextResponse } from 'next/server';

import { getSessionUser } from '@/lib/serverAuth';
import { hasMetrologyAccess } from '@/lib/metrologyAccess';
import { metrologyItemViews } from '@/lib/metrology/server';

// POST /api/metrology/items { items: [{ sheetId, seed, index }] }
//
// Serve exercícios avulsos (revisão espaçada e diagnóstico do mapa),
// gerados no servidor — só prompt/unidade/svg, sem respostas. Porta:
// sessão + passe do Metrology (auditoria de acessos 21/dez/2026, §2.3).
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
    items?: { sheetId?: unknown; seed?: unknown; index?: unknown }[];
  } | null;
  const raw = Array.isArray(body?.items) ? body.items.slice(0, 16) : [];
  const items = raw.map((it) => ({
    sheetId: String(it.sheetId ?? ''),
    seed: String(it.seed ?? '').slice(0, 32),
    index: Math.max(0, Math.min(9, Math.floor(Number(it.index) || 0))),
  }));
  if (!items.length || items.some((it) => !it.sheetId || !it.seed)) {
    return NextResponse.json({ ok: false, error: 'Bad items' }, { status: 400 });
  }
  return NextResponse.json({ ok: true, items: metrologyItemViews(items) });
}
