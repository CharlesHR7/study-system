// Checkout do lado do cliente (30/nov/2026): UMA fonte da verdade pros
// preços exibidos e UMA chamada ao /api/checkout, compartilhada pela
// página pública /pricing, pela revisão de compra (/app/checkout) e
// pelo painel de planos da conta (PlansSection). O valor COBRADO é
// sempre o do Stripe (price IDs no servidor) — estas strings são só a
// vitrine, espelhando os IDs configurados.

export type CheckoutProduct =
  | 'm'
  | 'e'
  | 's'
  | 'balloons'
  | 'regs'
  | 'bundle'
  | 'logbook'
  // FAA One (LIVE 30/nov/2026): um passe por prova escrita + o pacote
  // A&P. Preços ESPELHAM o AME One (decisão registrada no backlog).
  | 'faa-general'
  | 'faa-airframe'
  | 'faa-powerplant'
  | 'faa-bundle';

export type CheckoutPlan = 'one-time' | 'monthly';

export const CHECKOUT_PRODUCTS: CheckoutProduct[] = [
  'm',
  'e',
  's',
  'regs',
  'balloons',
  'bundle',
  'logbook',
  'faa-general',
  'faa-airframe',
  'faa-powerplant',
  'faa-bundle',
];

// Preço fundador do passe único (logbook = assinatura anual avulsa).
export const ONE_TIME_PRICE: Record<CheckoutProduct, string> = {
  m: 'C$98.40',
  e: 'C$98.40',
  s: 'C$98.40',
  balloons: 'C$38.20',
  regs: 'C$38.20',
  bundle: 'C$198.40',
  logbook: 'C$48.20',
  'faa-general': 'C$98.40',
  'faa-airframe': 'C$98.40',
  'faa-powerplant': 'C$98.40',
  'faa-bundle': 'C$198.40',
};

// Preço regular do passe único (riscado ao lado do fundador). Logbook
// tem preço único — sem par fundador/regular.
export const REGULAR_PRICE: Partial<Record<CheckoutProduct, string>> = {
  m: 'C$128.20',
  e: 'C$128.20',
  s: 'C$128.20',
  balloons: 'C$48.40',
  regs: 'C$48.40',
  bundle: 'C$248.20',
  'faa-general': 'C$128.20',
  'faa-airframe': 'C$128.20',
  'faa-powerplant': 'C$128.20',
  'faa-bundle': 'C$248.20',
};

// Mensal fundador — só licenças e bundle. FAM é compra única e o
// logbook já é assinatura anual: nenhum dos dois tem mensal (o
// /api/checkout rejeita 'monthly' pra eles).
export const MONTHLY_PRICE: Partial<Record<CheckoutProduct, string>> = {
  m: 'C$11.20',
  e: 'C$11.20',
  s: 'C$11.20',
  balloons: 'C$4.40',
  regs: 'C$4.40',
  bundle: 'C$21.20',
  'faa-general': 'C$11.20',
  'faa-airframe': 'C$11.20',
  'faa-powerplant': 'C$11.20',
  'faa-bundle': 'C$21.20',
};

export function hasMonthly(product: CheckoutProduct): boolean {
  return !!MONTHLY_PRICE[product];
}

/**
 * Destino do botão Buy: a revisão de compra dentro do app, já com o
 * produto e a forma escolhidos NA PÁGINA. Sem sessão, o middleware
 * desvia pro login carregando este destino no `next` — e o destino
 * sobrevive a login, registro e Google.
 */
export function checkoutReviewHref(
  product: CheckoutProduct,
  plan: CheckoutPlan,
): string {
  return `/app/checkout?product=${product}&plan=${plan}`;
}

/**
 * POST /api/checkout (o MESMO caminho de sempre) e devolve a URL do
 * Stripe. Lança Error com a mensagem do servidor, ou Error('') quando
 * o servidor não deu mensagem — quem chama traduz o fallback.
 */
export async function startCheckout(
  licence: CheckoutProduct,
  plan: CheckoutPlan,
): Promise<string> {
  const res = await fetch('/api/checkout', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ licence, plan }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.url) {
    throw new Error(data?.error ?? '');
  }
  return data.url as string;
}
