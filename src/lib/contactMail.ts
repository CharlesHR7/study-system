import { resend } from '@/lib/resend';
import { parseAdminEmails } from '@/lib/adminAuth';

// Notificação por e-mail das mensagens públicas do site (formulário de
// contacto da /help e formulário público de /feedback, via /api/contact).
// Destino: os e-mails do dono em ADMIN_EMAILS (env) — o mesmo destino que
// lê a caixa de feedback do admin (GET /api/feedback é gated ao dono/admin).
// Nunca lança exceção: uma falha de e-mail não pode quebrar a submissão —
// a mensagem já ficou guardada na tabela Feedback antes desta chamada.
export async function sendSiteMessageMail(args: {
  subject: string;
  replyTo?: string;
  text: string;
}): Promise<{ ok: boolean; error?: string }> {
  try {
    const to = parseAdminEmails(process.env.ADMIN_EMAILS);
    if (to.length === 0) {
      return { ok: false, error: 'ADMIN_EMAILS is not configured' };
    }
    const from = process.env.MAIL_FROM || 'Hangar 101 <no-reply@hangar101.app>';
    const { error } = await resend.emails.send({
      from,
      to,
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
