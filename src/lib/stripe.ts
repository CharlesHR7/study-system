import Stripe from 'stripe';

// Cliente Stripe preguiçoso: sem a chave no ambiente, retorna null
// e as rotas respondem "pagamentos ainda não configurados".
export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  return new Stripe(key);
}

export const LICENCE_PRICE_ENV: Record<string, string> = {
  m: 'STRIPE_PRICE_M',
  e: 'STRIPE_PRICE_E',
  s: 'STRIPE_PRICE_S',
  balloons: 'STRIPE_PRICE_BALLOONS',
  regs: 'STRIPE_PRICE_REGS',
  bundle: 'STRIPE_PRICE_BUNDLE',
  logbook: 'STRIPE_PRICE_LOGBOOK',
  // FAM One (linha separada das licenças): cursos de familiarização,
  // compra única. Sem a env definida, o checkout responde "price not
  // configured" (degrada bem).
  'fam-a220': 'STRIPE_PRICE_FAM_A220',
  'fam-b767': 'STRIPE_PRICE_FAM_B767',
  'fam-a320': 'STRIPE_PRICE_FAM_A320',
  'fam-a330': 'STRIPE_PRICE_FAM_A330',
  'fam-b727': 'STRIPE_PRICE_FAM_B727',
  'fam-a350': 'STRIPE_PRICE_FAM_A350',
};

// Produtos vendidos como assinatura (o resto é pagamento único).
export const SUBSCRIPTION_LICENCES = ['logbook'];

// Opção MENSAL dos passes de licença (decisão do Charles, 28/nov/2026:
// mensal PRÉ-beta, ao lado do passe único — preços fundador M/E/S C$11,20,
// Balloons/REGS C$4,40, Bundle C$21,20). Sem a env definida, o checkout
// responde "monthly not available" e a UI degrada sem quebrar (padrão FamGate).
// FAM One e logbook NÃO têm mensal: FAM é compra única e o logbook já é
// assinatura anual.
export const LICENCE_MONTHLY_PRICE_ENV: Record<string, string> = {
  m: 'STRIPE_PRICE_M_MONTHLY',
  e: 'STRIPE_PRICE_E_MONTHLY',
  s: 'STRIPE_PRICE_S_MONTHLY',
  balloons: 'STRIPE_PRICE_BALLOONS_MONTHLY',
  regs: 'STRIPE_PRICE_REGS_MONTHLY',
  bundle: 'STRIPE_PRICE_BUNDLE_MONTHLY',
};

// As 5 licenças: o bundle libera todas (decisão do Charles, 28/nov/2026:
// bundle inclui REGS) e o logbook avulso marca o logbook em todas.
export const ALL_LICENCES = ['m', 'e', 's', 'balloons', 'regs'];

// FAA One (hidden skeleton): the future "A&P Bundle" = the three FAA
// written exams. Lib-level constant ONLY — deliberately ABSENT from
// LICENCE_PRICE_ENV and LICENCE_MONTHLY_PRICE_ENV above, so checkout
// rejects these ids ("Invalid licence or price not configured" /
// "Monthly plan is not available for this product"), so no checkout
// session carrying an FAA licence in its metadata can ever be created
// for the webhook to grant; the bundle/logbook webhook paths iterate
// ALL_LICENCES only. No Stripe products exist yet.
export const ALL_FAA_LICENCES = ['faa-general', 'faa-airframe', 'faa-powerplant'];

// ANAC One (hidden skeleton): the four ANAC tracks — the Básico common
// core plus the CEL/GMP/AVI habilitações. Lib-level constant ONLY —
// deliberately ABSENT from LICENCE_PRICE_ENV and
// LICENCE_MONTHLY_PRICE_ENV above, so checkout rejects these ids
// ("Invalid licence or price not configured" / "Monthly plan is not
// available for this product"), so no checkout session carrying an ANAC
// licence in its metadata can ever be created for the webhook to grant;
// the bundle/logbook webhook paths iterate ALL_LICENCES only. No Stripe
// products exist yet (pricing is Charles's later call: CAD, value
// anchored to the Brazilian market; Hotmart is the design's launch
// gateway, not now).
export const ALL_ANAC_LICENCES = ['anac-basico', 'anac-cel', 'anac-gmp', 'anac-avi'];
