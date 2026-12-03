// src/lib/purchaseRules.ts
//
// F17 (decisão do dono, 3/dez/2026) — regras PURAS de coexistência
// entre o passe único de 12 meses e o plano mensal da MESMA licença:
//
//   1. Passe único ACTIVO para uma licença → o MENSAL dessa licença
//      não se vende (a guarda vive no servidor, em /api/checkout —
//      lição F1 da Missão 4: nada disto pode depender do cliente).
//   2. Mensal ACTIVO para uma licença → o passe de 12 meses é
//      oferecido como UPGRADE: confirmação explícita do utilizador,
//      DESCONTO proporcional pelos dias não usados do mês já pago e,
//      ao activar, cancelamento da subscrição mensal daquela licença
//      (nunca cobrar duas vezes pelo mesmo acesso).
//   3. Emenda + correcção do dono (3/dez/2026): o valor proporcional
//      NÃO é crédito nem saldo guardado — entra como DESCONTO DIRECTO
//      no preço do pacote de 12 meses no momento do upgrade
//      (preço final = preço do pacote − desconto). É calculado no
//      servidor a partir da subscrição/período REAL —
//        desconto = valor pago no período × (tempo restante ÷ período)
//      limitado ao valor pago nesse período, aplicado uma vez.
//
// Sem imports e sem acesso a banco/Stripe de propósito (o mesmo
// padrão de lib/refundPolicy.ts): as rotas e o webhook buscam as
// linhas/subscrições e aplicam as decisões daqui;
// scripts/test-purchase-rules.mjs exercita tudo com dados fabricados.
//
// As listas de licenças espelham lib/stripe.ts (ALL_LICENCES,
// ALL_FAA_LICENCES, ALL_ANAC_LICENCES) e os alvos espelham o
// grantTargets do webhook — se um dia mudarem lá, mudam aqui também
// (o teste de sanidade abaixo fixa os alvos dos pacotes).

export const AME_LICENCES = ['m', 'e', 's', 'balloons', 'regs'];
export const FAA_LICENCES = ['faa-general', 'faa-airframe', 'faa-powerplant'];
export const ANAC_LICENCES = ['anac-basico', 'anac-cel', 'anac-gmp', 'anac-avi'];

/**
 * Alvos de concessão de um produto de checkout: o pacote AME libera
 * as 5 licenças; o A&P as 3 provas; o MMA os 4 módulos; cada
 * habilitação ANAC inclui o Básico; o resto concede só a si próprio.
 */
export function grantTargetsFor(product: string): string[] {
  if (product === 'bundle') return [...AME_LICENCES];
  if (product === 'faa-bundle') return [...FAA_LICENCES];
  if (product === 'anac-bundle') return [...ANAC_LICENCES];
  if (product === 'anac-cel' || product === 'anac-gmp' || product === 'anac-avi') {
    return [product, 'anac-basico'];
  }
  return [product];
}

export type EntitlementRowSnapshot = {
  licenseId: string;
  plan: string;
  planType: string | null;
  expiresAtMs: number | null;
};

export type Coverage = {
  /** Licenças-alvo com passe único de 12 meses ACTIVO. */
  oneTimeTargets: string[];
  /** Licenças-alvo com plano mensal ACTIVO. */
  monthlyTargets: string[];
};

/**
 * Cobertura activa de um conjunto de licenças-alvo. Uma linha conta
 * quando está premium, o planType casa com a forma e o relógio ainda
 * não venceu (expiresAt null = sem relógio = activo — as concessões
 * de compra gravam sempre o relógio; planType null é concessão
 * manual/legada e NÃO conta como nenhuma das formas: não bloqueia
 * nem vira upgrade, porque não nasceu de compra nenhuma).
 */
export function activeCoverage(
  rows: EntitlementRowSnapshot[],
  targets: string[],
  nowMs: number,
): Coverage {
  const oneTimeTargets: string[] = [];
  const monthlyTargets: string[] = [];
  for (const row of rows) {
    if (!targets.includes(row.licenseId)) continue;
    if (row.plan !== 'premium') continue;
    if (row.expiresAtMs !== null && row.expiresAtMs <= nowMs) continue;
    if (row.planType === 'one-time') oneTimeTargets.push(row.licenseId);
    else if (row.planType === 'monthly') monthlyTargets.push(row.licenseId);
  }
  return { oneTimeTargets, monthlyTargets };
}

export type PurchaseDecision =
  | { kind: 'allow' }
  | { kind: 'block-monthly'; coveredBy: string[] }
  | { kind: 'upgrade'; monthlyTargets: string[] };

/**
 * A decisão F17 para uma tentativa de compra:
 *  - plan 'monthly' + qualquer alvo com passe único activo → BLOQUEIA.
 *  - plan 'one-time' + qualquer alvo com mensal activo → UPGRADE
 *    (confirmação + desconto + cancelamento do mensal).
 *  - resto → comportamento de sempre (permitido, sem regras novas —
 *    o dono não legislou sobre único-sobre-único nem mensal-sobre-
 *    mensal, e este módulo não inventa política).
 */
export function evaluatePurchase(args: {
  rows: EntitlementRowSnapshot[];
  product: string;
  plan: 'one-time' | 'monthly';
  nowMs: number;
}): PurchaseDecision {
  const targets = grantTargetsFor(args.product);
  const cov = activeCoverage(args.rows, targets, args.nowMs);
  if (args.plan === 'monthly' && cov.oneTimeTargets.length > 0) {
    return { kind: 'block-monthly', coveredBy: cov.oneTimeTargets };
  }
  if (args.plan === 'one-time' && cov.monthlyTargets.length > 0) {
    return { kind: 'upgrade', monthlyTargets: cov.monthlyTargets };
  }
  return { kind: 'allow' };
}

/**
 * Desconto proporcional do upgrade (emenda + correcção do dono): a fracção NÃO
 * USADA do período já pago.
 *   desconto = valorPago × (fim − agora) ÷ (fim − início)
 * arredondado ao cêntimo, limitado a [0, valorPago]. Período ilegível
 * (fim ≤ início) ou valor ilegível → 0 (sem desconto inventado).
 */
export function computeUpgradeDiscount(args: {
  amountPaidCents: number;
  periodStartMs: number;
  periodEndMs: number;
  nowMs: number;
}): number {
  const amount = Math.floor(Number(args.amountPaidCents));
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  const start = Number(args.periodStartMs);
  const end = Number(args.periodEndMs);
  const now = Number(args.nowMs);
  if (!Number.isFinite(start) || !Number.isFinite(end) || !Number.isFinite(now)) return 0;
  const period = end - start;
  if (period <= 0) return 0;
  const remaining = Math.min(Math.max(end - now, 0), period);
  const discount = Math.round((amount * remaining) / period);
  return Math.min(Math.max(discount, 0), amount);
}

export type SubscriptionSnapshot = {
  id: string;
  status: string;
  licence: string | null;
  planType: string | null;
};

/**
 * Quais subscrições cancelar quando o upgrade de `product` activa:
 * só subscrições MENSAIS (planType 'monthly' no metadata), vivas
 * (active/trialing/past_due — past_due ainda pode cobrar), que o
 * produto comprado SUBSTITUI POR INTEIRO (os alvos da subscrição são
 * subconjunto dos alvos da compra). A regra do subconjunto protege o
 * caso misto: quem tem mensal de PACOTE e faz upgrade de UMA licença
 * não perde o mensal das outras — essa subscrição não é cancelada
 * nem gera desconto (o upgrade não a substitui). A subscrição do
 * logbook avulso (planType 'subscription') fica sempre intocada.
 */
export function selectMonthlyCancellations(
  subs: SubscriptionSnapshot[],
  product: string,
): string[] {
  const targets = grantTargetsFor(product);
  const out: string[] = [];
  for (const sub of subs) {
    if (!sub.id) continue;
    if (sub.planType !== 'monthly') continue;
    if (sub.status !== 'active' && sub.status !== 'trialing' && sub.status !== 'past_due') {
      continue;
    }
    if (!sub.licence) continue;
    const subTargets = grantTargetsFor(sub.licence);
    if (subTargets.every((t) => targets.includes(t))) out.push(sub.id);
  }
  return out;
}
