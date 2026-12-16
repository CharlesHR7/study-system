// src/lib/fam/foundingAccess.ts
//
// Alternative F — founding-period free access (owner decision, 6 Dec 2026).
//
// Human Factors One (fam-hf1) is FREE for registered accounts during the
// founding period, which runs until 31 May 2027. Access is by registration
// only: there is no Stripe product and no purchase path for this course.
// Accounts created before the founding cutoff keep full access after the
// period ends ("accounts that joined keep their access"); accounts created
// on or after the cutoff do not receive it through this rule.
//
// Anonymous visitors keep the course's freeModules (0 and 1) — those are
// gated by the usual free-module rule, not by this file.

/** Founding period ends 31 May 2027; the cutoff is the start of 1 Jun 2027 (UTC). */
export const FOUNDING_ACCESS_CUTOFF = new Date('2027-06-01T00:00:00.000Z');

/** Products governed by the founding-free access model. */
export const FOUNDING_FREE_PRODUCTS: ReadonlySet<string> = new Set([
  'fam-hf1',
  // Dangerous Goods One (K-18) — pilot pair on the preview branch
  // `dgr-one-pilot-preview` (6 Dec 2026); the owner approved commercial
  // Alternative F for it exactly as for hf1, and the January 2027
  // checkpoint judges F vs A for both Training courses together.
  'fam-dgr1',
  // Chemical Safety One (K-19) — full production 6 Dec 2026; Alternative
  // F exactly as for hf1/dgr1; the January 2027 checkpoint judges F vs A
  // for the whole Training triad together.
  'fam-cs1',
  // Aircraft Inspection One — full production 13 Dec 2026 (owner
  // approval of Option B); Alternative F exactly as for the triad;
  // the January 2027 checkpoint judges F vs A for the whole Training
  // shelf together.
  'fam-insp1',
  // Fuel Tank Safety One \u2014 full production 16 Dec 2026 (attack plan item 2);
  // Alternative F exactly as for the shelf; the January 2027
  // checkpoint judges F vs A for the whole Training shelf together.
  'fam-fts1',
  // EWIS One \u2014 full production 16 Dec 2026 (attack plan item 2);
  // Alternative F exactly as for the shelf; the January 2027
  // checkpoint judges F vs A for the whole Training shelf together.
  'fam-ewis1',
  // Winter Operations One \u2014 full production 16 Dec 2026 (attack plan item 2);
  // Alternative F exactly as for the shelf; the January 2027
  // checkpoint judges F vs A for the whole Training shelf together.
  'fam-wops1',
]);

/**
 * True when the account qualifies for founding-period free access:
 * a registered account created before the founding cutoff.
 */
export function hasFoundingAccess(accountCreatedAt: Date | null | undefined): boolean {
  if (!accountCreatedAt) return false;
  return accountCreatedAt.getTime() < FOUNDING_ACCESS_CUTOFF.getTime();
}

/** True when the product is a founding-free course (access by registration). */
export function isFoundingFreeProduct(product: string): boolean {
  return FOUNDING_FREE_PRODUCTS.has(product);
}
