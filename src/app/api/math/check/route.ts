import { NextResponse } from 'next/server';

import { getSessionUser } from '@/lib/serverAuth';
import { hasMathAccess } from '@/lib/mathAccess';
import { checkMathItems } from '@/lib/math/server';

// POST /api/math/check { items: [{ sheetId, seed, index, answer, reveal }] }
//
// Correção no servidor: o motor regenera o exercício pela semente e
// confere a resposta cá dentro — a resposta certa nunca sai para o
// cliente (auditoria de acessos 21/dez/2026, §2.3). Porta: sessão +
// passe do Math.
export async function POST(req: Request) {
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
    reveal: it.reveal === true,
  }));
  if (!items.length || items.some((it) => !it.sheetId || !it.seed)) {
    return NextResponse.json({ ok: false, error: 'Bad items' }, { status: 400 });
  }
  return NextResponse.json({ ok: true, results: checkMathItems(items) });
}
