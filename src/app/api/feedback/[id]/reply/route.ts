import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/serverAuth';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { deliverAdminReply, loadCase } from '@/lib/supportCases';

// Resposta DO DONO num caso da caixa de suporte (22/dez/2026):
// POST admin-gated. A resposta (a) persiste no fio, (b) chega à
// caixa do cliente dentro da app (nota support_reply com a resposta
// e a referência) e (c) sai por e-mail via Resend com reply-to para
// a morada de suporte do dono — os dois caminhos, sempre. O caso
// passa a ANSWERED. O resultado diz o que cada camada conseguiu
// (threadStored é false enquanto o SQL de produção não corre — as
// entregas acontecem na mesma).

export async function POST(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const user = await getSessionUser().catch(() => null);
  if (!user || !(await isSiteAdmin(user.email))) {
    return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  }
  const body = await req.json().catch(() => ({} as any));
  const text = String(body?.message ?? '').trim().slice(0, 10000);
  if (text.length < 1) {
    return NextResponse.json({ ok: false, error: 'Message is required' }, { status: 400 });
  }
  const kase = await loadCase(id).catch(() => null);
  if (!kase) {
    return NextResponse.json({ ok: false, error: 'Case not found' }, { status: 404 });
  }
  const result = await deliverAdminReply(kase, text);
  return NextResponse.json({ ok: true, status: 'ANSWERED', ...result });
}
