// Checkout do lado do cliente (30/nov/2026): os preços exibidos e a
// chamada ao /api/checkout, compartilhados pela página pública
// /pricing, pela revisão de compra (/app/checkout) e pelo painel de
// planos da conta (PlansSection). O valor COBRADO é sempre o do Stripe
// (price IDs no servidor) — estas strings são só a vitrine.
//
// Esqueleto da Vitrine, estágio 0 (30/nov/2026): os mapas abaixo NÃO são
// mais digitados aqui — derivam do REGISTRO ÚNICO de famílias/produtos
// (lib/families.ts), a fonte de verdade da vitrine inteira. A ordem de
// CHECKOUT_PRODUCTS é a ordem da lista da revisão de compra (apresentação
// do funil); os DADOS de cada produto vêm do registro.

import { getProduct } from './families';

export type CheckoutProduct =
  | 'm'
  | 'e'
  | 's'
  | 'balloons'
  | 'regs'
  | 'bundle'
  | 'logbook'
  // FAA One (LIVE 30/nov/2026): um passe por prova escrita + o pacote
  // A&P. Preços APROVADOS pelo Charles em 30/nov/2026, ancorados no
  // mercado dos EUA e cobrados em CAD: prova avulsa fundador C$36,40 /
  // regular C$47,20; pacote fundador C$94,40 / regular C$122,40; mensal
  // SÓ no pacote (fundador C$13,20 / regular C$17,20) — prova avulsa é
  // compra única.
  | 'faa-general'
  | 'faa-airframe'
  | 'faa-powerplant'
  | 'faa-bundle'
  // ANAC One (LIVE 30/nov/2026): um passe por módulo (Básico, Célula,
  // GMP, Aviônicos) + o pacote MMA completo. Preços APROVADOS pelo
  // Charles, ancorados no mercado brasileiro e cobrados em CAD: módulo
  // avulso fundador C$13,20 / regular C$17,20; pacote fundador
  // C$36,40 / regular C$47,20; mensal SÓ no pacote (fundador C$5,40 /
  // regular C$7,20) — módulo avulso é compra única.
  | 'anac-basico'
  | 'anac-cel'
  | 'anac-gmp'
  | 'anac-avi'
  | 'anac-bundle';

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
  'anac-basico',
  'anac-cel',
  'anac-gmp',
  'anac-avi',
  'anac-bundle',
];

function registryOneTime(
  pick: (p: { founding: string; regular?: string }) => string | undefined,
): Record<CheckoutProduct, string> {
  const out = {} as Record<CheckoutProduct, string>;
  for (const id of CHECKOUT_PRODUCTS) {
    const oneTime = getProduct(id)?.product.oneTime;
    const v = oneTime ? pick(oneTime) : undefined;
    if (v) out[id] = v;
  }
  return out;
}

// Preço fundador do passe único (logbook = assinatura anual avulsa).
export const ONE_TIME_PRICE: Record<CheckoutProduct, string> =
  registryOneTime((o) => o.founding);

// Preço regular do passe único (riscado ao lado do fundador). Logbook
// tem preço único — sem par fundador/regular.
export const REGULAR_PRICE: Partial<Record<CheckoutProduct, string>> =
  registryOneTime((o) => o.regular);

// Mensal fundador — licenças AME, os bundles e o pacote A&P. FAM é
// compra única e o logbook já é assinatura anual: nenhum dos dois tem
// mensal (o /api/checkout rejeita 'monthly' pra eles). FAA One: o
// mensal é SÓ o pacote A&P — as provas avulsas NÃO têm mensal (decisão
// do Charles, 30/nov/2026): sem entrada no mapa, hasMonthly() falso
// esconde a opção na UI e o servidor rejeita.
export const MONTHLY_PRICE: Partial<Record<CheckoutProduct, string>> = (() => {
  const out: Partial<Record<CheckoutProduct, string>> = {};
  for (const id of CHECKOUT_PRODUCTS) {
    const monthly = getProduct(id)?.product.monthly;
    if (monthly) out[id] = monthly.founding;
  }
  return out;
})();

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
