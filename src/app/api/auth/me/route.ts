import { NextResponse } from 'next/server';
import { getSessionUserId } from '@/lib/serverAuth';

// F9 (Missão 4): resolução de sessão partilhada. A versão anterior fazia
// parsing manual do header Cookie (+ decodeURIComponent — neutro: o valor
// assinado é `<cuid>.<hex>`, sem caracteres escapados) e repetia a
// sequência Session→expiração inline; o resultado é o mesmo: 401 sem
// sessão válida, { ok: true, userId } com ela.
export async function GET() {
  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  return NextResponse.json({ ok: true, userId });
}
