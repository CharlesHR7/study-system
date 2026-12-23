import 'server-only';

import { resend } from '@/lib/resend';
import { parseAdminEmails } from '@/lib/adminAuth';
import { sendSiteMessageMail } from '@/lib/contactMail';
import {
  buildCaseConfirmation,
  buildCaseReplyMail,
  buildOwnerCaseAlert,
} from '@/lib/supportMailText';

// src/lib/supportMail.ts
//
// Envio dos e-mails da caixa de suporte (22/dez/2026). Três fluxos,
// todos fail-soft (nunca lançam — uma falha de e-mail nunca desfaz
// uma gravação nem uma resposta):
//  1. Confirmação escrita ao cliente quando o caso nasce (referência
//     + categoria + a própria mensagem, no idioma do envio).
//  2. Resposta do dono ao cliente: remetente da casa; o reply-to é o
//     primeiro endereço de ADMIN_EMAILS — é a "morada de suporte" que
//     o dono realmente lê, por isso uma resposta do cliente por
//     e-mail chega-lhe de volta.
//  3. Alerta ao dono (caso novo / resposta do cliente): reutiliza o
//     sendSiteMessageMail (ADMIN_EMAILS, reply-to do cliente).

function mailFrom(): string {
  return process.env.MAIL_FROM || 'Hangar 101 <no-reply@hangar101.app>';
}

function supportReplyTo(): string | undefined {
  const admins = parseAdminEmails(process.env.ADMIN_EMAILS);
  return admins[0];
}

export async function sendCustomerMail(args: {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}): Promise<{ ok: boolean; error?: string }> {
  try {
    const { error } = await resend.emails.send({
      from: mailFrom(),
      to: [args.to],
      replyTo: args.replyTo || undefined,
      subject: args.subject,
      text: args.text,
    });
    if (error) return { ok: false, error: String((error as any)?.message ?? error) };
    return { ok: true };
  } catch (e: any) {
    return { ok: false, error: String(e?.message ?? e) };
  }
}

export async function sendCaseConfirmationMail(args: {
  to: string;
  ref: string;
  category: unknown;
  message: string;
  lang: unknown;
}): Promise<{ ok: boolean; error?: string }> {
  const { subject, text } = buildCaseConfirmation(args);
  return sendCustomerMail({ to: args.to, subject, text, replyTo: supportReplyTo() });
}

export async function sendCaseReplyMail(args: {
  to: string;
  ref: string;
  body: string;
  lang: unknown;
}): Promise<{ ok: boolean; error?: string }> {
  const { subject, text } = buildCaseReplyMail(args);
  return sendCustomerMail({ to: args.to, subject, text, replyTo: supportReplyTo() });
}

export async function sendOwnerCaseAlertMail(args: {
  ref: string;
  category: unknown;
  fromEmail: string | null;
  fromName?: string | null;
  message: string;
  caseUrl: string;
  customerReply?: boolean;
}): Promise<{ ok: boolean; error?: string }> {
  const { subject, text } = buildOwnerCaseAlert(args);
  return sendSiteMessageMail({
    subject,
    replyTo: args.fromEmail ?? undefined,
    text,
  });
}
