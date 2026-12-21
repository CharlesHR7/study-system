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
  // A&P. Tabela final 21/dez/2026: prova C$47,20 com mensal NOVO
  // C$7,20; pacote C$122,40 / C$17,20.
  | 'faa-general'
  | 'faa-airframe'
  | 'faa-powerplant'
  | 'faa-bundle'
  // ANAC One (LIVE 30/nov/2026): um passe por módulo (Básico, Célula,
  // GMP, Aviônicos) + o pacote MMA completo. Tabela final
  // 21/dez/2026: módulo C$17,20 com mensal NOVO C$4,90; pacote
  // C$47,20 / C$7,20.
  | 'anac-basico'
  | 'anac-cel'
  | 'anac-gmp'
  | 'anac-avi'
  | 'anac-bundle'
  // EASA One: um passe por trilha Part-66 (A, B1, B2, B3) + o
  // pacote das 4 trilhas. Tabela final 21/dez/2026: trilha C$47,20 /
  // C$9,90; pacote C$122,40 / C$22,40. O mensal existe em CADA trilha
  // e no pacote.
  | 'easa-a'
  | 'easa-b1'
  | 'easa-b2'
  | 'easa-b3'
  | 'easa-bundle'
  | 'english'
  | 'english-bundle'
  // Math for Mechanics (aprovado Charles 19/dez/2026): sozinho
  // C$39,90 uma vez / 12 meses; bundle M + inglês + matemática
  // C$16,90/mês (o english-bundle C$14,90 fica grandfathered, sem
  // matemática). Fora do CHECKOUT_PRODUCTS/registo, como o inglês:
  // os preços entram à mão nos mapas abaixo.
  | 'math'
  | 'math-bundle'
  // Licence M + Math (20/dez/2026): espelho do english-bundle —
  // C$14,90/mês, M + Math, SEM English. O math-bundle completo
  // (M + English + Math, C$16,90/mês) fica como está.
  | 'licence-math-bundle'
  // Metrology for Mechanics (aprovado Charles 20/dez/2026): avulso
  // C$39,90 uma vez / 12 meses, add-on sobre qualquer bundle. Tabela
  // final 21/dez/2026: ganha mensal NOVO C$5,90, como English e Math.
  | 'metrology'
  // Pacote Training (21/dez/2026): os 6 cursos Training num passe só
  // — C$119,00 único / C$21,20 mensal. Produto de checkout como os
  // bundles de Skills: fora do registro de famílias (os cursos
  // individuais vivem na família FAM), com preços nos mapas abaixo e
  // alvos de concessão em lib/purchaseRules.
  | 'training-bundle';
  // Study Sheets: os packs avulsos por licença SAÍRAM DE VENDA a
  // 21/dez/2026 (decisão do dono) — as folhas estão incluídas no
  // passe da licença e os produtos 'sheets-*' já não são compráveis
  // por aqui (o servidor também os recusa). Quem comprou mantém o
  // acesso pelo entitlement, fora deste fluxo.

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
  'easa-a',
  'easa-b1',
  'easa-b2',
  'easa-b3',
  'easa-bundle',
];

function registryOneTime(
  pick: (p: { price: string }) => string | undefined,
): Record<CheckoutProduct, string> {
  const out = {} as Record<CheckoutProduct, string>;
  for (const id of CHECKOUT_PRODUCTS) {
    const oneTime = getProduct(id)?.product.oneTime;
    const v = oneTime ? pick(oneTime) : undefined;
    if (v) out[id] = v;
  }
  return out;
}

// Preço do passe único (tabela final 21/dez/2026 — preço ÚNICO, sem
// par fundador/regular: o REGULAR_PRICE riscado MORREU nesta virada).
export const ONE_TIME_PRICE: Record<CheckoutProduct, string> = {
  ...registryOneTime((o) => o.price),
  english: 'C$39.90',
  'english-bundle': 'C$14.90',
  math: 'C$39.90',
  'math-bundle': 'C$16.90',
  'licence-math-bundle': 'C$14.90',
  metrology: 'C$39.90',
  'training-bundle': 'C$119.00',
};

// Mensal — desde 21/dez/2026 TODOS os produtos vendidos têm mensal:
// licenças e bundles pelo registro (incl. FAA/ANAC avulsos e o logbook
// C$5,40), FAM aeronave C$8,40 e Training C$5,90 pelo registro da
// família FAM (via monthlyPriceOf), Skills avulsos C$5,90 e os combos
// só-mensais à mão aqui.
export const MONTHLY_PRICE: Partial<Record<CheckoutProduct, string>> = (() => {
  const out: Partial<Record<CheckoutProduct, string>> = {};
  for (const id of CHECKOUT_PRODUCTS) {
    const monthly = getProduct(id)?.product.monthly;
    if (monthly) out[id] = monthly.price;
  }
  out['english'] = 'C$5.90';
  out['math'] = 'C$5.90';
  out['metrology'] = 'C$5.90';
  out['english-bundle'] = 'C$14.90';
  out['math-bundle'] = 'C$16.90';
  out['licence-math-bundle'] = 'C$14.90';
  out['training-bundle'] = 'C$21.20';
  return out;
})();

/** Preço mensal de QUALQUER produto vendido (mapa + registro FAM). */
export function monthlyPriceOf(product: string): string | undefined {
  return (
    (MONTHLY_PRICE as Record<string, string | undefined>)[product] ??
    getProduct(product)?.product.monthly?.price
  );
}

/** Preço do passe único de QUALQUER produto vendido (mapa + registro). */
export function oneTimePriceOf(product: string): string | undefined {
  return (
    (ONE_TIME_PRICE as Record<string, string | undefined>)[product] ??
    getProduct(product)?.product.oneTime?.price
  );
}

export function hasMonthly(product: string): boolean {
  return !!monthlyPriceOf(product);
}

/** Bundles com cursos são só mensais — não existe passe único deles. */
export function isMonthlyOnly(product: string): boolean {
  return (
    product === 'english-bundle' ||
    product === 'math-bundle' ||
    product === 'licence-math-bundle'
  );
}

/** Aliases legíveis aceites na URL da revisão (nunca cair no default M). */
export function normalizeCheckoutProduct(raw: string): string {
  const value = raw.trim().toLowerCase();
  if (value === 'bundle-english-math' || value === 'licence-english-math-bundle')
    return 'math-bundle';
  if (value === 'bundle-english' || value === 'licence-english-bundle')
    return 'english-bundle';
  if (
    value === 'bundle-math' ||
    value === 'bundle-licence-math' ||
    value === 'math-only-bundle' ||
    value === 'licence-math' ||
    value === 'license-math' ||
    value === 'license-math-bundle' ||
    value === 'licence-m-math' ||
    value === 'licence-m-math-bundle' ||
    value === 'm-math' ||
    value === 'm-math-bundle'
  )
    return 'licence-math-bundle';
  return value;
}

/**
 * Destino do botão Buy: a revisão de compra dentro do app, já com o
 * produto e a forma escolhidos NA PÁGINA. Sem sessão, o middleware
 * desvia pro login carregando este destino no `next` — e o destino
 * sobrevive a login, registro e Google.
 */
export function checkoutReviewHref(
  product: string,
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
