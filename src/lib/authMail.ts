import 'server-only';

import { sendCustomerMail } from '@/lib/supportMail';
import { buildPasswordChangedMail, buildResetPasswordMail } from '@/lib/authMailText';

// src/lib/authMail.ts
//
// Envio dos e-mails de recuperação de acesso (23/dez/2026), pelo
// mesmo caminho da caixa de suporte (Resend, remetente da casa,
// fail-soft: devolve { ok, error } e nunca lança — uma falha de
// e-mail nunca desfaz um reset nem muda a resposta neutra ao
// utilizador; quem chama regista a falha).

export async function sendResetPasswordMail(args: {
  to: string;
  lang: unknown;
  resetUrl: string;
}): Promise<{ ok: boolean; error?: string }> {
  const { subject, text } = buildResetPasswordMail(args);
  return sendCustomerMail({ to: args.to, subject, text });
}

export async function sendPasswordChangedMail(args: {
  to: string;
  lang: unknown;
  supportUrl: string;
  when?: Date;
}): Promise<{ ok: boolean; error?: string }> {
  const { subject, text } = buildPasswordChangedMail(args);
  return sendCustomerMail({ to: args.to, subject, text });
}
