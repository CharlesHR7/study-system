import 'server-only';

import { prisma } from '@/lib/prisma';
import {
  FORGOT_MAX_REQUESTS,
  recordThrottleFailure,
  throttleLockMinutes,
} from '@/lib/loginThrottle';
import { generateRawToken, hashToken } from '@/lib/token';
import { recordAuthEvent } from '@/lib/authEvent';
import { sendResetPasswordMail } from '@/lib/authMail';
import { normalizeMailLang } from '@/lib/supportMailText';

// src/lib/passwordReset.ts
//
// A maquinaria de pedido de recuperação, partilhada pelos dois
// chamadores (23/dez/2026):
//  - a rota pública POST /api/auth/forgot-password (que ignora o
//    resultado e responde sempre { ok: true } — anti-enumeração);
//  - o disparo do admin a partir da caixa de suporte (que precisa
//    do resultado real para confirmar ao dono o que aconteceu).
//
// Passos (os mesmos do motor original, auditado pré-lançamento B3):
// throttle por conta+IP → links pendentes anteriores consumidos
// (só o link mais recente funciona) → token de 32 bytes guardado
// SÓ como hash SHA-256 → e-mail localizado via Resend. O token cru
// existe apenas no link enviado; NUNCA é devolvido a quem chama.

export type ResetRequestOutcome =
  | 'sent'
  | 'no_account'
  | 'throttled'
  | 'mail_failed'
  | 'invalid_email';

export async function requestPasswordReset(args: {
  email: string;
  lang?: unknown;
  ip: string;
  triggeredByAdmin?: boolean;
}): Promise<{ outcome: ResetRequestOutcome }> {
  const normalizedEmail = String(args.email || '').trim().toLowerCase();
  if (!normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return { outcome: 'invalid_email' };
  }

  const user = await prisma.user.findUnique({
    where: { email: normalizedEmail },
    select: { id: true },
  });
  if (!user) {
    return { outcome: 'no_account' };
  }

  // Throttle (anti mail-bomb / ruído de enumeração): no máximo 5
  // envios por conta+IP na janela; passado o limite, os envios
  // pausam em silêncio.
  if ((await throttleLockMinutes('forgot', normalizedEmail, args.ip)) > 0) {
    return { outcome: 'throttled' };
  }
  await recordThrottleFailure('forgot', normalizedEmail, args.ip, FORGOT_MAX_REQUESTS);

  // Cada pedido novo invalida os links anteriores do mesmo
  // utilizador: só o link mais recente funciona (desenho §2.6).
  await prisma.passwordResetToken.updateMany({
    where: { userId: user.id, usedAt: null },
    data: { usedAt: new Date() },
  });

  const token = generateRawToken();
  const expiresAt = new Date(Date.now() + 1000 * 60 * 30); // 30 minutes

  await prisma.passwordResetToken.create({
    data: {
      userId: user.id,
      token: hashToken(token),
      expiresAt,
    },
  });

  await recordAuthEvent({
    kind: 'reset_requested',
    userId: user.id,
    email: normalizedEmail,
    ip: args.ip,
  });
  if (args.triggeredByAdmin) {
    await recordAuthEvent({
      kind: 'reset_admin_triggered',
      userId: user.id,
      email: normalizedEmail,
      ip: args.ip,
    });
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://hangar101.app';
  const resetUrl = `${baseUrl}/auth/reset-password?token=${token}`;

  const mail = await sendResetPasswordMail({
    to: normalizedEmail,
    lang: normalizeMailLang(args.lang),
    resetUrl,
  });
  if (!mail.ok) {
    // A falha já não se engole em silêncio (lacuna G7): fica no log
    // do servidor e no registo de auditoria — a resposta ao
    // utilizador não muda (anti-enumeração).
    console.error('[passwordReset] reset mail failed:', mail.error);
    await recordAuthEvent({
      kind: 'reset_mail_failed',
      userId: user.id,
      email: normalizedEmail,
      ip: args.ip,
    });
    return { outcome: 'mail_failed' };
  }

  return { outcome: 'sent' };
}
