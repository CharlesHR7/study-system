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
  // FAM One (linha separada das licenças): curso A220, compra única.
  // Sem a env definida, o checkout responde "price not configured" (degrada bem).
  'fam-a220': 'STRIPE_PRICE_FAM_A220',
};

// Produtos vendidos como assinatura (o resto é pagamento único).
export const SUBSCRIPTION_LICENCES = ['logbook'];

// As 5 licenças: o bundle libera todas (decisão do Charles, 28/nov/2026:
// bundle inclui REGS) e o logbook avulso marca o logbook em todas.
export const ALL_LICENCES = ['m', 'e', 's', 'balloons', 'regs'];
