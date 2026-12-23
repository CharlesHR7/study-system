// src/lib/authMailText.ts
//
// Textos dos e-mails de recuperação de acesso (23/dez/2026) —
// LÓGICA PURA, sem servidor nem Resend: quem envia é
// lib/authMail.ts. Substitui o e-mail antigo do forgot-password
// (só inglês, marca «AME ONE»): marca Hangar 101 e o idioma que a
// página de recuperação envia no pedido (o mesmo padrão da caixa
// de suporte — lib/supportMailText.ts). Também guarda a nota que o
// disparo do admin deixa no fio do caso, escrita como o cliente a
// lê (no idioma do caso).

import { normalizeMailLang, type MailLang } from '@/lib/supportMailText';

export { normalizeMailLang };
export type { MailLang };

// ─── E-mail com o link de redefinição ────────────────────────────

const RESET: Record<
  MailLang,
  { subject: string; intro: string; cta: string; ignore: string }
> = {
  en: {
    subject: '[Hangar 101] Reset your password',
    intro: 'We received a request to reset the password of your Hangar 101 account.',
    cta: 'Open this link to choose a new password (valid for 30 minutes):',
    ignore:
      'If you did not request this, you can ignore this email — your password stays the same.',
  },
  pt: {
    subject: '[Hangar 101] Redefina a sua senha',
    intro: 'Recebemos um pedido para redefinir a senha da sua conta Hangar 101.',
    cta: 'Abra esta ligação para escolher uma senha nova (vale 30 minutos):',
    ignore:
      'Se não foi você que pediu, pode ignorar este e-mail — a sua senha fica como está.',
  },
  es: {
    subject: '[Hangar 101] Restablezca su contraseña',
    intro: 'Recibimos una solicitud para restablecer la contraseña de su cuenta de Hangar 101.',
    cta: 'Abra este enlace para elegir una contraseña nueva (válido por 30 minutos):',
    ignore:
      'Si no lo solicitó usted, puede ignorar este correo: su contraseña no cambia.',
  },
  fr: {
    subject: '[Hangar 101] Réinitialisez votre mot de passe',
    intro:
      'Nous avons reçu une demande de réinitialisation du mot de passe de votre compte Hangar 101.',
    cta: 'Ouvrez ce lien pour choisir un nouveau mot de passe (valable 30 minutes) :',
    ignore:
      'Si vous n’êtes pas à l’origine de cette demande, ignorez ce courriel — votre mot de passe reste inchangé.',
  },
};

export function buildResetPasswordMail(args: {
  resetUrl: string;
  lang: unknown;
}): { subject: string; text: string } {
  const lang = normalizeMailLang(args.lang);
  const t = RESET[lang];
  const text = [t.intro, '', t.cta, args.resetUrl, '', t.ignore, '', 'Hangar 101'].join('\n');
  return { subject: t.subject, text };
}

// ─── E-mail de confirmação «a tua palavra-passe foi alterada» ────

const CHANGED: Record<
  MailLang,
  {
    subject: string;
    intro: (when: string) => string;
    ifYou: string;
    ifNotYou: string;
    locale: string;
  }
> = {
  en: {
    subject: '[Hangar 101] Your password was changed',
    intro: (when) =>
      `The password of your Hangar 101 account was just changed (${when}). All open sessions were signed out.`,
    ifYou: 'If this was you, there is nothing else to do.',
    ifNotYou: 'If it was NOT you, contact us right away through the support page:',
    locale: 'en-CA',
  },
  pt: {
    subject: '[Hangar 101] A sua senha foi alterada',
    intro: (when) =>
      `A senha da sua conta Hangar 101 acabou de ser alterada (${when}). Todas as sessões abertas foram encerradas.`,
    ifYou: 'Se foi você, não precisa de fazer mais nada.',
    ifNotYou: 'Se NÃO foi você, fale connosco já pela página de suporte:',
    locale: 'pt-BR',
  },
  es: {
    subject: '[Hangar 101] Su contraseña fue cambiada',
    intro: (when) =>
      `La contraseña de su cuenta de Hangar 101 acaba de cambiarse (${when}). Se cerraron todas las sesiones abiertas.`,
    ifYou: 'Si fue usted, no necesita hacer nada más.',
    ifNotYou: 'Si NO fue usted, contáctenos enseguida desde la página de soporte:',
    locale: 'es',
  },
  fr: {
    subject: '[Hangar 101] Votre mot de passe a été modifié',
    intro: (when) =>
      `Le mot de passe de votre compte Hangar 101 vient d’être modifié (${when}). Toutes les sessions ouvertes ont été fermées.`,
    ifYou: 'Si c’est vous, vous n’avez rien d’autre à faire.',
    ifNotYou: 'Si ce n’est PAS vous, contactez-nous tout de suite via la page de soutien :',
    locale: 'fr-FR',
  },
};

export function buildPasswordChangedMail(args: {
  lang: unknown;
  supportUrl: string;
  when?: Date;
}): { subject: string; text: string } {
  const lang = normalizeMailLang(args.lang);
  const t = CHANGED[lang];
  const when = new Intl.DateTimeFormat(t.locale, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(args.when ?? new Date());
  const text = [
    t.intro(when),
    '',
    t.ifYou,
    '',
    `${t.ifNotYou} ${args.supportUrl}`,
    '',
    'Hangar 101',
  ].join('\n');
  return { subject: t.subject, text };
}

// ─── Nota no fio do caso quando o admin dispara a recuperação ────
// (o fio é visível ao cliente — a nota lê-se como mensagem da casa,
// no idioma do caso; o admin nunca vê nem define a senha.)

const RECOVERY_NOTE: Record<MailLang, string> = {
  en: 'We sent a password recovery link to the email address of your account. The link is valid for 30 minutes — use it to choose a new password. If the link expires, you can request a new one from the sign-in page.',
  pt: 'Enviámos um link de recuperação de senha para o e-mail da sua conta. O link vale 30 minutos — use-o para escolher uma senha nova. Se o link expirar, pode pedir um novo na página de entrada.',
  es: 'Enviamos un enlace de recuperación de contraseña al correo de su cuenta. El enlace es válido por 30 minutos: úselo para elegir una contraseña nueva. Si caduca, puede solicitar otro desde la página de inicio de sesión.',
  fr: 'Nous avons envoyé un lien de récupération de mot de passe au courriel de votre compte. Le lien est valable 30 minutes — utilisez-le pour choisir un nouveau mot de passe. S’il expire, vous pouvez en demander un nouveau depuis la page de connexion.',
};

export function buildRecoveryThreadNote(lang: unknown): string {
  return RECOVERY_NOTE[normalizeMailLang(lang)];
}
