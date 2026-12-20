import { sendSiteMessageMail } from '@/lib/contactMail';

// Aviso ao dono de cada compra concluída (despacho do proprietário,
// 16/dez/2026: "Liga o aviso de compra ao dono").
//
// Falha que isto fecha: a venda real do Rafael (Licença E, 13/dez/2026)
// passou completamente despercebida porque as compras não avisavam
// ninguém — os pedidos de handbook avisam o dono por email (Resend,
// lib/contactMail), as compras não avisavam de forma nenhuma.
//
// Desenho:
//  - O gancho vive no webhook do Stripe (ramo checkout.session.completed),
//    DEPOIS da transacção atómica que concede os entitlements e grava a
//    linha Purchase — e só corre na entrega que GRAVOU essa linha
//    (sinal purchaseRecorded vindo de dentro da transacção). As defesas
//    de idempotência a montante (registo de eventos reclamados +
//    guarda por sessão) fazem as reentregas sair antes daqui, e uma
//    sessão genuinamente nova é uma compra nova: exactamente um aviso
//    por compra, chaveado ao registo da compra/sessão — nunca à
//    contagem de eventos do webhook.
//  - Fail-soft absoluto: sendSiteMessageMail nunca lança, e esta
//    função também não — uma falha de email regista-se no log e a
//    concessão segue intacta. O aviso nunca pode partir nem atrasar
//    o fulfilment.
//  - Só compras concluídas, pagas e com concessão chamam isto: o ramo
//    do webhook já devolveu antes (sem conceder) para sessões com
//    payment_status !== 'paid' e para duplicados.

export interface PurchaseNotificationInput {
  buyerUsername: string | null;
  buyerEmail: string | null;
  userId: string;
  productKey: string;
  planType: string | null;
  amountCents: number | null;
  currency: string | null;
  purchasedAt: Date;
  stripeSubscriptionId: string | null;
  stripeCheckoutSessionId: string | null;
}

const PRODUCT_NAMES: Record<string, string> = {
  // AME One (Transport Canada)
  m: 'AME Licence M — Airplane & Helicopter (Transport Canada)',
  e: 'AME Licence E — Avionics (Transport Canada)',
  s: 'AME Licence S — Structures (Transport Canada)',
  regs: 'AME REGS — Regulations (Transport Canada)',
  balloons: 'AME Balloons (Transport Canada)',
  bundle: 'AME All Licences Bundle (Transport Canada)',
  logbook: 'Logbook — standalone annual subscription',
  // FAA One (A&P)
  'faa-general': 'FAA A&P — General',
  'faa-airframe': 'FAA A&P — Airframe',
  'faa-powerplant': 'FAA A&P — Powerplant',
  'faa-bundle': 'FAA A&P Bundle (General + Airframe + Powerplant)',
  // ANAC One (MMA)
  'anac-basico': 'ANAC MMA — Módulo Básico',
  'anac-cel': 'ANAC MMA — Célula (CEL)',
  'anac-gmp': 'ANAC MMA — Grupo Motopropulsor (GMP)',
  'anac-avi': 'ANAC MMA — Aviônicos (AVI)',
  'anac-bundle': 'ANAC MMA Bundle (all modules)',
  // EASA One (Part-66)
  'easa-a': 'EASA Part-66 — Category A track',
  'easa-b1': 'EASA Part-66 — Category B1 track',
  'easa-b2': 'EASA Part-66 — Category B2 track',
  'easa-b3': 'EASA Part-66 — Category B3 track',
  'easa-bundle': 'EASA Part-66 Bundle (all tracks)',
  // FAM One (familiarização — compra única)
  'fam-a220': 'FAM One — Airbus A220 Familiarization',
  'fam-a320': 'FAM One — Airbus A320 Familiarization',
  'fam-a330': 'FAM One — Airbus A330 Familiarization',
  'fam-a350': 'FAM One — Airbus A350 Familiarization',
  'fam-atr72': 'FAM One — ATR 72 Familiarization',
  'fam-b727': 'FAM One — Boeing 727 Familiarization',
  'fam-b737': 'FAM One — Boeing 737 Familiarization',
  'fam-b767': 'FAM One — Boeing 767 Familiarization',
  // English & Math for Mechanics + bundles com a Licença M
  english: 'English for Mechanics — 12-month pass',
  math: 'Math for Mechanics — 12-month pass',
  'english-bundle': 'Bundle Licence M + English — monthly',
  'licence-math-bundle': 'Bundle Licence M + Math — monthly',
  'math-bundle': 'Bundle Licence M + English + Math — monthly',
};

/** Nome legível do produto a partir da chave gravada na compra.
 *  Chave desconhecida NUNCA é disfarçada: devolve a própria chave,
 *  para um produto novo aparecer no aviso como é, até ganhar nome. */
export function productDisplayName(productKey: string): string {
  return PRODUCT_NAMES[productKey] ?? `Product (${productKey})`;
}

export function planTypeLabel(planType: string | null): string {
  if (planType === 'monthly') return 'Monthly subscription';
  if (planType === 'one-time') return 'One-time pass';
  if (planType === 'subscription') return 'Annual subscription';
  return planType ?? '—';
}

export function formatPurchaseAmount(amountCents: number | null, currency: string | null): string {
  if (amountCents === null || !Number.isFinite(amountCents)) return '—';
  const cur = (currency ?? 'cad').toUpperCase();
  return `${cur} ${(amountCents / 100).toFixed(2)}`;
}

export function buildPurchaseNotification(input: PurchaseNotificationInput): {
  subject: string;
  text: string;
} {
  const product = productDisplayName(input.productKey);
  const amount = formatPurchaseAmount(input.amountCents, input.currency);
  const subject = `[Hangar 101 sale] ${product} — ${amount}`;
  const lines: string[] = [
    'New completed purchase on hangar101.app',
    '',
    `Product: ${product} (${input.productKey})`,
    `Plan: ${planTypeLabel(input.planType)}`,
    `Amount: ${amount}`,
    `Buyer: ${input.buyerUsername ?? '—'} <${input.buyerEmail ?? '—'}>`,
    `Account user id: ${input.userId}`,
    `When (UTC): ${input.purchasedAt.toISOString()}`,
  ];
  if (input.stripeSubscriptionId) lines.push(`Stripe subscription: ${input.stripeSubscriptionId}`);
  if (input.stripeCheckoutSessionId) lines.push(`Stripe checkout session: ${input.stripeCheckoutSessionId}`);
  return { subject, text: lines.join('\n') };
}

type SiteMailer = typeof sendSiteMessageMail;

/**
 * Envia o aviso ao dono. Nunca lança: devolve { ok } e regista a
 * tentativa no log do servidor (a linha [purchase-notify] é a prova
 * operacional de que o aviso correu — e de que correu UMA vez).
 * O `mailer` é injectável só para testes; em produção é o mesmo
 * helper dos leads de handbook (Resend → ADMIN_EMAILS).
 */
export async function notifyOwnerOfPurchase(
  input: PurchaseNotificationInput,
  mailer: SiteMailer = sendSiteMessageMail,
): Promise<{ ok: boolean; error?: string }> {
  const { subject, text } = buildPurchaseNotification(input);
  console.log(
    '[purchase-notify] owner notification for new purchase:',
    input.stripeCheckoutSessionId ?? '(no session)',
    input.productKey,
  );
  try {
    const result = await mailer({
      subject,
      replyTo: input.buyerEmail ?? undefined,
      text,
    });
    if (!result.ok) {
      console.error('[purchase-notify] mail notification failed:', result.error);
    }
    return result;
  } catch (e: any) {
    console.error('[purchase-notify] mail notification failed:', String(e?.message ?? e));
    return { ok: false, error: String(e?.message ?? e) };
  }
}
