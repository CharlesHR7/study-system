import { NextResponse } from 'next/server';

import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/lib/auth';
import { hashToken } from '@/lib/token';
import { clientIp } from '@/lib/loginThrottle';
import { recordAuthEvent } from '@/lib/authEvent';
import { sendPasswordChangedMail } from '@/lib/authMail';
import { normalizeMailLang } from '@/lib/supportMailText';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const t = String(body?.token || '').trim();
  const p = String(body?.newPassword || '');
  const lang = normalizeMailLang(body?.lang);

  if (!t || !p) {
    return NextResponse.json({ message: 'Missing payload.' }, { status: 400 });
  }

  if (p.length < 8) {
    return NextResponse.json({ message: 'Password must be at least 8 characters.' }, { status: 400 });
  }

  // Tokens are stored hashed (see forgot-password): look up by hash.
  const row = await prisma.passwordResetToken.findUnique({
    where: { token: hashToken(t) },
    select: { id: true, userId: true, expiresAt: true, usedAt: true },
  });

  if (!row || row.usedAt || row.expiresAt.getTime() < Date.now()) {
    // Mensagem genérica como sempre; o `code` deixa a página mostrar
    // o estado localizado «link inválido ou expirado» com a acção
    // «pedir um novo link» (23/dez/2026).
    return NextResponse.json(
      { message: 'Invalid or expired token.', code: 'INVALID_OR_EXPIRED' },
      { status: 400 },
    );
  }

  // NOTE: só passwordHash — o schema não tem coluna de "última troca"
  // (o update com lastPasswordChangeAt lançava erro de validação do
  // Prisma em runtime e o reset de senha falhava com 500). Mesmo
  // defeito já corrigido em api/me/password/route.ts (Missão 4 · F2).
  //
  // Endurecimento (23/dez/2026, lacunas G4+G5): na MESMA transacção
  // consomem-se também os outros tokens pendentes do utilizador e
  // apagam-se TODAS as sessões da conta — uma sessão aberta (até 30
  // dias) já não sobrevive à troca de senha.
  const now = new Date();
  await prisma.$transaction([
    prisma.user.update({
      where: { id: row.userId },
      data: { passwordHash: hashPassword(p) },
    }),
    prisma.passwordResetToken.update({
      where: { id: row.id },
      data: { usedAt: new Date() },
    }),
    prisma.passwordResetToken.updateMany({
      where: { userId: row.userId, usedAt: null, id: { not: row.id } },
      data: { usedAt: now },
    }),
    prisma.session.deleteMany({
      where: { userId: row.userId },
    }),
  ]);

  const ip = clientIp(req);
  const account = await prisma.user
    .findUnique({ where: { id: row.userId }, select: { email: true } })
    .catch(() => null);

  await recordAuthEvent({
    kind: 'reset_completed',
    userId: row.userId,
    email: account?.email ?? null,
    ip,
  });
  await recordAuthEvent({
    kind: 'password_changed',
    userId: row.userId,
    email: account?.email ?? null,
    ip,
  });

  // Confirmação escrita «a tua palavra-passe foi alterada» (lacuna
  // G3), no idioma que a página de reset enviou. Fail-soft: uma
  // falha de e-mail nunca desfaz um reset já gravado.
  if (account?.email) {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://hangar101.app';
    const mail = await sendPasswordChangedMail({
      to: account.email,
      lang,
      supportUrl: `${baseUrl}/help`,
      when: now,
    });
    if (!mail.ok) {
      console.error('[api/auth/reset-password] confirmation mail failed:', mail.error);
    }
  }

  return NextResponse.json({ ok: true });
}
