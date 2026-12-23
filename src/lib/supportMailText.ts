// src/lib/supportMailText.ts
//
// Textos dos e-mails da caixa de suporte (22/dez/2026) — LÓGICA PURA,
// sem servidor nem Resend: quem envia é lib/supportMail.ts. Os textos
// ao cliente saem no idioma em que ele enviou (lang guardado no
// caso); o alerta ao dono é em inglês, como os restantes alertas da
// casa (compras, mensagens do site). As categorias usam os mesmos
// rótulos das chaves scCat* do dicionário da interface.

import { normalizeSupportCategory, type SupportCategory } from '@/lib/feedbackAdmin';

export type MailLang = 'en' | 'pt' | 'es' | 'fr';

export function normalizeMailLang(v: unknown): MailLang {
  return v === 'pt' || v === 'es' || v === 'fr' ? v : 'en';
}

export const CATEGORY_LABELS: Record<MailLang, Record<SupportCategory, string>> = {
  en: {
    suporte: 'Support / question',
    pagamento: 'Payment',
    conteudo: 'Error in a question or content',
    sugestao: 'Suggestion',
    reclamacao: 'Complaint',
    outro: 'Other (free)',
  },
  pt: {
    suporte: 'Suporte / dúvida',
    pagamento: 'Pagamento',
    conteudo: 'Erro numa questão ou no conteúdo',
    sugestao: 'Sugestão',
    reclamacao: 'Reclamação',
    outro: 'Outro (livre)',
  },
  es: {
    suporte: 'Soporte / duda',
    pagamento: 'Pago',
    conteudo: 'Error en una pregunta o en el contenido',
    sugestao: 'Sugerencia',
    reclamacao: 'Reclamo',
    outro: 'Otro (libre)',
  },
  fr: {
    suporte: 'Soutien / question',
    pagamento: 'Paiement',
    conteudo: 'Erreur dans une question ou le contenu',
    sugestao: 'Suggestion',
    reclamacao: 'Réclamation',
    outro: 'Autre (libre)',
  },
};

export function categoryLabel(lang: MailLang, category: unknown): string {
  return CATEGORY_LABELS[lang][normalizeSupportCategory(category)];
}

// ─── Confirmação escrita ao cliente (fecha a Lacuna 2 da auditoria
// de canais: até aqui o cliente só via a mensagem no ecrã, sem
// referência nenhuma do contacto). ────────────────────────────────

const CONFIRMATION: Record<
  MailLang,
  { subject: (ref: string) => string; intro: string; categoryLine: string; yourMessage: string; closing: string }
> = {
  en: {
    subject: (ref) => `[Hangar 101] We received your message — case ${ref}`,
    intro:
      'Thank you for writing to us. Your message is in our support inbox and a person will read it.',
    categoryLine: 'Category',
    yourMessage: 'Your message',
    closing:
      'You can reply to this email and your answer comes straight back to us — just keep the case reference in the subject.',
  },
  pt: {
    subject: (ref) => `[Hangar 101] Recebemos a sua mensagem — caso ${ref}`,
    intro:
      'Obrigado por nos escrever. A sua mensagem está na nossa caixa de suporte e vai ser lida por uma pessoa.',
    categoryLine: 'Categoria',
    yourMessage: 'A sua mensagem',
    closing:
      'Pode responder a este e-mail e a resposta chega-nos directamente — basta manter a referência do caso no assunto.',
  },
  es: {
    subject: (ref) => `[Hangar 101] Recibimos su mensaje — caso ${ref}`,
    intro:
      'Gracias por escribirnos. Su mensaje está en nuestro buzón de soporte y lo leerá una persona.',
    categoryLine: 'Categoría',
    yourMessage: 'Su mensaje',
    closing:
      'Puede responder a este correo y su respuesta nos llega directamente — solo mantenga la referencia del caso en el asunto.',
  },
  fr: {
    subject: (ref) => `[Hangar 101] Nous avons bien reçu votre message — dossier ${ref}`,
    intro:
      'Merci de nous avoir écrit. Votre message est dans notre boîte de soutien et une personne le lira.',
    categoryLine: 'Catégorie',
    yourMessage: 'Votre message',
    closing:
      'Vous pouvez répondre à ce courriel et votre réponse nous parvient directement — gardez simplement la référence du dossier dans l’objet.',
  },
};

export function buildCaseConfirmation(args: {
  ref: string;
  category: unknown;
  message: string;
  lang: unknown;
}): { subject: string; text: string } {
  const lang = normalizeMailLang(args.lang);
  const t = CONFIRMATION[lang];
  const text = [
    t.intro,
    '',
    `${t.categoryLine}: ${categoryLabel(lang, args.category)}`,
    '',
    `${t.yourMessage}:`,
    args.message.trim().slice(0, 5000),
    '',
    t.closing,
    '',
    'Hangar 101',
  ].join('\n');
  return { subject: t.subject(args.ref), text };
}

// ─── Resposta do dono ao cliente (por e-mail; a mesma resposta vai
// também para a caixa do cliente dentro da app). ─────────────────

const REPLY: Record<
  MailLang,
  { subject: (ref: string) => string; intro: (ref: string) => string; closing: string }
> = {
  en: {
    subject: (ref) => `[Hangar 101] Reply to your case ${ref}`,
    intro: (ref) => `We replied to your case ${ref}:`,
    closing:
      'You can answer from your mailbox inside the app (your case keeps the whole conversation) or by replying to this email.',
  },
  pt: {
    subject: (ref) => `[Hangar 101] Resposta ao seu caso ${ref}`,
    intro: (ref) => `Respondemos ao seu caso ${ref}:`,
    closing:
      'Pode responder pela caixa de correio dentro da app (o seu caso guarda a conversa inteira) ou respondendo a este e-mail.',
  },
  es: {
    subject: (ref) => `[Hangar 101] Respuesta a su caso ${ref}`,
    intro: (ref) => `Respondimos a su caso ${ref}:`,
    closing:
      'Puede responder desde su buzón dentro de la app (su caso guarda toda la conversación) o respondiendo a este correo.',
  },
  fr: {
    subject: (ref) => `[Hangar 101] Réponse à votre dossier ${ref}`,
    intro: (ref) => `Nous avons répondu à votre dossier ${ref} :`,
    closing:
      'Vous pouvez répondre depuis votre boîte aux lettres dans l’application (votre dossier garde toute la conversation) ou en répondant à ce courriel.',
  },
};

export function buildCaseReplyMail(args: {
  ref: string;
  body: string;
  lang: unknown;
}): { subject: string; text: string } {
  const lang = normalizeMailLang(args.lang);
  const t = REPLY[lang];
  const text = [t.intro(args.ref), '', args.body.trim().slice(0, 5000), '', t.closing, '', 'Hangar 101'].join(
    '\n',
  );
  return { subject: t.subject(args.ref), text };
}

// ─── Alerta ao dono (nova mensagem / resposta do cliente num caso).
// Inglês, como os outros alertas da casa; assunto com referência e
// categoria para triagem directa na caixa do dono. ────────────────

export function buildOwnerCaseAlert(args: {
  ref: string;
  category: unknown;
  fromEmail: string | null;
  fromName?: string | null;
  message: string;
  caseUrl: string;
  customerReply?: boolean;
}): { subject: string; text: string } {
  const cat = categoryLabel('en', args.category);
  const subject = args.customerReply
    ? `[Hangar 101 support] ${args.ref} — customer replied (${cat})`
    : `[Hangar 101 support] ${args.ref} — new case (${cat})`;
  const lines = [
    args.customerReply ? 'A customer replied on an open case.' : 'New support case.',
    '',
    `Case: ${args.ref}`,
    `Category: ${cat}`,
    `From: ${args.fromName ? `${args.fromName} ` : ''}<${args.fromEmail ?? 'not provided'}>`,
    `Open the case: ${args.caseUrl}`,
    '',
    args.message.trim().slice(0, 5000),
  ];
  return { subject, text: lines.join('\n') };
}
