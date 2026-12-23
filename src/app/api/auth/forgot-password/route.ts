import { NextResponse } from 'next/server';

import { clientIp } from '@/lib/loginThrottle';
import { requestPasswordReset } from '@/lib/passwordReset';

// Pedido público de recuperação de acesso (23/dez/2026: a página
// /auth/forgot-password ganhou formulário e esta rota passou a
// aceitar o idioma da interface, como a caixa de suporte).
//
// A maquinaria vive em lib/passwordReset.ts (partilhada com o
// disparo do admin). Aqui ignora-se o resultado de propósito:
// a resposta é SEMPRE { ok: true } — exista ou não a conta, esteja
// ou não em throttle, tenha ou não o e-mail saído (anti-enumeração;
// auditoria pré-lançamento B3: o URL de reset NUNCA volta na
// resposta — o token cru existe só no link enviado por e-mail).
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const email = String(body?.email || '').trim().toLowerCase();

  if (email) {
    try {
      await requestPasswordReset({
        email,
        lang: body?.lang,
        ip: clientIp(req),
      });
    } catch {
      // Nem um erro de BD muda a resposta neutra (a maquinaria já
      // regista as suas próprias falhas de envio).
      console.error('[api/auth/forgot-password] request failed');
    }
  }

  return NextResponse.json({ ok: true });
}
