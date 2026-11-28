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
};

// Produtos vendidos como assinatura (o resto é pagamento único).
export const SUBSCRIPTION_LICENCES = ['logbook'];

export const ALL_LICENCES = ['m', 'e', 's', 'balloons'];
