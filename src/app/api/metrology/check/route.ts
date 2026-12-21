import { NextResponse } from 'next/server';

import { getSessionUser } from '@/lib/serverAuth';
import { hasMetrologyAccess } from '@/lib/metrologyAccess';
import { checkMetrologyItems } from '@/lib/metrology/server';

// POST /api/metrology/check { items: [{ sheetId, seed, index, answer, reveal }] }
//
// Correção no servidor: o motor regenera o exercício pela semente e
// confere a resposta cá dentro — a resposta certa nunca sai para o
// cliente (auditoria de acessos 21/dez/2026, §2.3). reveal
// ('player'|'review') anexa a solução à mensagem do item, como o
// cliente fazia após a 2ª falha. Porta: sessão + passe do Metrology.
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
    items?: {
      sheetId?: unknown;
      seed?: unknown;
      index?: unknown;
      answer?: unknown;
      reveal?: unknown;
    }[];
  } | null;
  const raw = Array.isArray(body?.items) ? body.items.slice(0, 16) : [];
  const items = raw.map((it) => ({
    sheetId: String(it.sheetId ?? ''),
    seed: String(it.seed ?? '').slice(0, 32),
    index: Math.max(0, Math.min(9, Math.floor(Number(it.index) || 0))),
    answer: String(it.answer ?? ''),
    reveal:
      it.reveal === 'player' || it.reveal === 'review'
        ? (it.reveal as 'player' | 'review')
        : undefined,
  }));
  if (!items.length || items.some((it) => !it.sheetId || !it.seed)) {
    return NextResponse.json({ ok: false, error: 'Bad items' }, { status: 400 });
  }
  return NextResponse.json({ ok: true, results: checkMetrologyItems(items) });
}
