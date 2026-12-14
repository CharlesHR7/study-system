// src/lib/trialRules.ts
//
// Trial gratuito de 7 dias nos planos MENSAIS (proposta do dono,
// 14/dez/2026; parecer auditoria/parecer-trial-7-dias-2026-12-14.md;
// aprovação do dono no mesmo dia: «Achei top»). Regras PURAS — a
// rota de checkout e o webhook decidem com estas funções; os testes
// vivem em scripts/test-trial-rules.mjs.
//
// Âmbito aprovado (exacto):
//   - 7 dias, SEM cartão à entrada (payment_method_collection
//     'if_required' na sessão de checkout);
//   - UM trial por CONTA (não por produto), no produto mensal que o
//     aluno escolher — o registo vive na tabela TrialRedemption
//     (userId @unique) e nunca se repete na mesma conta;
//   - SÓ planos mensais: produtos com preço mensal em
//     lib/stripe.ts (LICENCE_MONTHLY_PRICE_ENV). FORA: passes únicos
//     (licenças 12 meses, EASA one-time, Bundle one-time), FAM
//     (compra única, e já tem os módulos 0–1 grátis), logbook avulso
//     (assinatura anual, planType 'subscription' — não é 'monthly')
//     e a prateleira Training (grátis para registados, Alternativa F).
//
// Interacções aprovadas no parecer:
//   - a janela de reembolso/cancelamento dos mensais conta a partir
//     da PRIMEIRA cobrança, que acontece no fim do trial (durante o
//     trial não há cobrança nenhuma);
//   - preço de fundador honrado para trials INICIADOS até
//     31/mai/2027: mecanicamente, a subscrição Stripe nasce com o
//     preço configurado no início do trial e o Stripe nunca o troca
//     na mesma subscrição — a troca das envs a 1/jun/2027 só afecta
//     subscrições novas. trialKeepsFounderPrice regista a regra.

export const TRIAL_PERIOD_DAYS = 7;

const TRIAL_DAY_MS = 24 * 3600 * 1000;

// Produtos com plano mensal — espelho EXACTO das chaves de
// LICENCE_MONTHLY_PRICE_ENV (lib/stripe.ts). O teste
// scripts/test-trial-rules.mjs extrai as chaves do mapa real e falha
// se os dois conjuntos divergirem: um produto mensal novo entra no
// trial só quando entrar também aqui, de propósito.
export const TRIAL_ELIGIBLE_PRODUCTS: readonly string[] = [
  'm',
  'e',
  's',
  'balloons',
  'regs',
  'bundle',
  'faa-bundle',
  'anac-bundle',
  'easa-a',
  'easa-b1',
  'easa-b2',
  'easa-b3',
  'easa-bundle',
];

export function isTrialEligibleProduct(licence: string | null | undefined): boolean {
  return typeof licence === 'string' && TRIAL_ELIGIBLE_PRODUCTS.includes(licence);
}

/**
 * Oferecer trial NESTE checkout? Só quando as três condições se
 * juntam: o pedido é pelo plano mensal ('monthly'), o produto tem
 * plano mensal elegível, e a conta nunca usou o seu trial
 * (sem linha em TrialRedemption). Qualquer outra combinação segue o
 * checkout normal, sem trial — nunca bloqueia a compra.
 */
export function shouldOfferTrial(args: {
  plan: string | null | undefined;
  licence: string | null | undefined;
  hasUsedTrial: boolean;
}): boolean {
  if (args.plan !== 'monthly') return false;
  if (args.hasUsedTrial) return false;
  return isTrialEligibleProduct(args.licence);
}

/** Fim do trial (ms) para um trial começado em `startMs`. */
export function trialEndMs(startMs: number): number {
  return startMs + TRIAL_PERIOD_DAYS * TRIAL_DAY_MS;
}

// Trials iniciados ANTES de 1/jun/2027 (UTC) — ou seja, até
// 31/mai/2027 inclusive — mantêm o preço de fundador da subscrição.
export const FOUNDER_TRIAL_CUTOFF_MS = Date.UTC(2027, 5, 1);

export function trialKeepsFounderPrice(startMs: number): boolean {
  return Number.isFinite(startMs) && startMs < FOUNDER_TRIAL_CUTOFF_MS;
}
