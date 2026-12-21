/* F17 (decisão + emenda + correcção do dono, 3/dez/2026) — tests for
   the pure purchase-coexistence rules (src/lib/purchaseRules.ts) with
   FABRICATED data only (no real Stripe objects, no database).
   Run from the repo root:  node scripts/test-purchase-rules.mjs

   The rules under test:
   1. Active 12-month pass for a licence → monthly for that licence
      is BLOCKED (server guard in /api/checkout).
   2. Active monthly for a licence → the 12-month pass is an UPGRADE:
      the unused-days value comes back as a direct DISCOUNT on the
      12-month price (never a stored credit/balance), and the monthly
      subscription the upgrade fully replaces is cancelled.
   3. SECOND MONTHLY BLOCKED (owner, 3 Dec 2026, 15:58): a monthly
      purchase over an already-active monthly covering any target is
      refused — a second Stripe subscription would double-charge.
   4. RENEWAL ADDS TIME, WITH NOTICE (owner correction, 3 Dec 2026,
      16:00 — replaces a brief "block the second pass" extension):
      a one-time purchase over an active pass is a RENEWAL; the
      grant extends each covered licence from its own current end
      (new end = max(current end, now) + duration; expired starts
      from now; FAM +6 months), and the checkout review shows the
      dates before payment.
   5. UPGRADE GETS ONLY THE DISCOUNT (owner correction, 3 Dec 2026,
      ~16:30): a licence CONVERTED by an upgrade (held monthly) does
      NOT extend from the monthly period end — its pass starts at
      purchase (now + duration). The unused monthly days are
      compensated ONLY by the pro-rated discount; extending would
      count them twice. Mixed bundle: each licence follows its own
      origin.
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const src = fs.readFileSync('src/lib/purchaseRules.ts', 'utf8');
const out = ts.transpileModule(src, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
fs.writeFileSync('/tmp/purchaseRules.cjs', out);
const lib = require('/tmp/purchaseRules.cjs');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

const DAY = 24 * 3600 * 1000;
const T0 = Date.UTC(2026, 11, 1, 12, 0, 0); // 1 Dec 2026
const row = (licenseId, planType, expiresAtMs, plan = 'premium') => ({
  licenseId,
  plan,
  planType,
  expiresAtMs,
});

/* ---- grant targets ---- */
console.log('grantTargetsFor:');
check('bundle → 5 AME licences', JSON.stringify(lib.grantTargetsFor('bundle')) === JSON.stringify(['m', 'e', 's', 'balloons', 'regs']));
check('faa-bundle → 3 exams', lib.grantTargetsFor('faa-bundle').length === 3);
check('anac-bundle → 4 modules', lib.grantTargetsFor('anac-bundle').length === 4);
check('easa-bundle → 4 tracks', JSON.stringify(lib.grantTargetsFor('easa-bundle')) === JSON.stringify(['easa-a', 'easa-b1', 'easa-b2', 'easa-b3']));
check('easa track → itself', JSON.stringify(lib.grantTargetsFor('easa-b1')) === JSON.stringify(['easa-b1']));
check('anac-cel → [cel, basico]', JSON.stringify(lib.grantTargetsFor('anac-cel')) === JSON.stringify(['anac-cel', 'anac-basico']));
check('single licence → itself', JSON.stringify(lib.grantTargetsFor('m')) === JSON.stringify(['m']));

/* ---- (a) one-time active → monthly blocked ---- */
console.log('evaluatePurchase — block:');
const oneTimeM = [row('m', 'one-time', T0 + 300 * DAY)];
check(
  '(a) 12-month pass active on M → monthly M blocked',
  lib.evaluatePurchase({ rows: oneTimeM, product: 'm', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly',
);
check(
  '(a) 12-month pass active on M → monthly BUNDLE blocked too (M is a member)',
  lib.evaluatePurchase({ rows: oneTimeM, product: 'bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly',
);
check(
  '(a) expired 12-month pass → monthly allowed again',
  lib.evaluatePurchase({ rows: [row('m', 'one-time', T0 - DAY)], product: 'm', plan: 'monthly', nowMs: T0 }).kind === 'allow',
);
check(
  '(a) 12-month pass on E does not block monthly M',
  lib.evaluatePurchase({ rows: [row('e', 'one-time', T0 + 300 * DAY)], product: 'm', plan: 'monthly', nowMs: T0 }).kind === 'allow',
);
check(
  '(a) manual grant (planType null) does not block monthly',
  lib.evaluatePurchase({ rows: [row('m', null, null)], product: 'm', plan: 'monthly', nowMs: T0 }).kind === 'allow',
);

/* ---- (b) monthly active → one-time is an upgrade ---- */
console.log('evaluatePurchase — upgrade:');
const monthlyM = [row('m', 'monthly', T0 + 20 * DAY)];
const up = lib.evaluatePurchase({ rows: monthlyM, product: 'm', plan: 'one-time', nowMs: T0 });
check('(b) monthly active on M → 12-month M is an upgrade', up.kind === 'upgrade');
check('(b) upgrade names the monthly targets', up.kind === 'upgrade' && JSON.stringify(up.monthlyTargets) === JSON.stringify(['m']));
check(
  '(b) monthly on M → buying the BUNDLE as 12-month is also an upgrade',
  lib.evaluatePurchase({ rows: monthlyM, product: 'bundle', plan: 'one-time', nowMs: T0 }).kind === 'upgrade',
);
check(
  '(b) expired monthly → plain purchase, not an upgrade',
  lib.evaluatePurchase({ rows: [row('m', 'monthly', T0 - DAY)], product: 'm', plan: 'one-time', nowMs: T0 }).kind === 'allow',
);

/* ---- (c) no pass → both purchasable ---- */
console.log('evaluatePurchase — allow:');
check('(c) no rows → monthly allowed', lib.evaluatePurchase({ rows: [], product: 'm', plan: 'monthly', nowMs: T0 }).kind === 'allow');
check('(c) no rows → one-time allowed', lib.evaluatePurchase({ rows: [], product: 'm', plan: 'one-time', nowMs: T0 }).kind === 'allow');

/* ---- (d) second monthly blocked (owner, 3 Dec 2026 15:58) ---- */
console.log('evaluatePurchase — block-monthly-duplicate:');
const dupSingle = lib.evaluatePurchase({ rows: monthlyM, product: 'm', plan: 'monthly', nowMs: T0 });
check('(d) monthly active on M → second monthly M blocked', dupSingle.kind === 'block-monthly-duplicate');
check('(d) duplicate block names the covered licence', dupSingle.kind === 'block-monthly-duplicate' && JSON.stringify(dupSingle.coveredBy) === JSON.stringify(['m']));
check(
  '(d) monthly active on M → monthly BUNDLE blocked too (M already covered)',
  lib.evaluatePurchase({ rows: monthlyM, product: 'bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly-duplicate',
);
const monthlyBundleRows = ['m', 'e', 's', 'balloons', 'regs'].map((id) => row(id, 'monthly', T0 + 20 * DAY));
check(
  '(d) monthly BUNDLE active → monthly single M blocked (covered by the package)',
  lib.evaluatePurchase({ rows: monthlyBundleRows, product: 'm', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly-duplicate',
);
check(
  '(d) monthly on E does NOT block monthly M (different licence stays purchasable)',
  lib.evaluatePurchase({ rows: [row('e', 'monthly', T0 + 20 * DAY)], product: 'm', plan: 'monthly', nowMs: T0 }).kind === 'allow',
);
check(
  '(d) expired monthly → monthly purchasable again',
  lib.evaluatePurchase({ rows: [row('m', 'monthly', T0 - DAY)], product: 'm', plan: 'monthly', nowMs: T0 }).kind === 'allow',
);
check(
  '(d) pass + monthly both active → monthly purchase hits the ORIGINAL pass block first',
  lib.evaluatePurchase({ rows: [...oneTimeM, ...monthlyM], product: 'm', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly',
);

/* ---- (e) renewal adds time (owner correction, 3 Dec 2026 16:00) ---- */
console.log('evaluatePurchase — renew:');
const renewSingle = lib.evaluatePurchase({ rows: oneTimeM, product: 'm', plan: 'one-time', nowMs: T0 });
check('(e) 12-month pass active on M → one-time M is a RENEWAL (not blocked, not plain)', renewSingle.kind === 'renew');
check('(e) renewal names the covered licences', renewSingle.kind === 'renew' && JSON.stringify(renewSingle.oneTimeTargets) === JSON.stringify(['m']));
check(
  '(e) pass active on M → one-time BUNDLE is a renewal too',
  lib.evaluatePurchase({ rows: oneTimeM, product: 'bundle', plan: 'one-time', nowMs: T0 }).kind === 'renew',
);
check(
  '(e) expired pass → plain one-time purchase, not a renewal',
  lib.evaluatePurchase({ rows: [row('m', 'one-time', T0 - DAY)], product: 'm', plan: 'one-time', nowMs: T0 }).kind === 'allow',
);
check(
  '(e) pass on E does not make one-time M a renewal',
  lib.evaluatePurchase({ rows: [row('e', 'one-time', T0 + 300 * DAY)], product: 'm', plan: 'one-time', nowMs: T0 }).kind === 'allow',
);
const mixed = lib.evaluatePurchase({
  rows: [...monthlyM, row('e', 'one-time', T0 + 300 * DAY)],
  product: 'bundle',
  plan: 'one-time',
  nowMs: T0,
});
check('(e) monthly M + pass E → bundle one-time is an upgrade…', mixed.kind === 'upgrade');
check(
  '(e) …carrying the pass targets whose grants will EXTEND',
  mixed.kind === 'upgrade' && JSON.stringify(mixed.oneTimeTargets) === JSON.stringify(['e']),
);

/* ---- renewal math: new end = max(current end, now) + duration ---- */
console.log('computeExtendedExpiryMs:');
check('addMonthsMs: 15 Jan 2026 + 12 months → 15 Jan 2027', lib.addMonthsMs(Date.UTC(2026, 0, 15), 12) === Date.UTC(2027, 0, 15));
check('passDurationMonths: licences 12, FAM 6', lib.passDurationMonths('m') === 12 && lib.passDurationMonths('bundle') === 12 && lib.passDurationMonths('fam-a320') === 6);
check('passDurationMonths: EASA passes 12', lib.passDurationMonths('easa-a') === 12 && lib.passDurationMonths('easa-bundle') === 12);
const endM = T0 + 300 * DAY;
check(
  'active pass extends FROM ITS OWN END (+12 months)',
  lib.computeExtendedExpiryMs({ plan: 'premium', expiresAtMs: endM }, T0, 12) === lib.addMonthsMs(endM, 12),
);
check(
  'expired pass starts from NOW (+12 months)',
  lib.computeExtendedExpiryMs({ plan: 'premium', expiresAtMs: T0 - DAY }, T0, 12) === lib.addMonthsMs(T0, 12),
);
check(
  'no existing row starts from NOW',
  lib.computeExtendedExpiryMs(null, T0, 12) === lib.addMonthsMs(T0, 12),
);
check(
  'non-premium row with a future date still starts from NOW (no gifted time)',
  lib.computeExtendedExpiryMs({ plan: 'basic', expiresAtMs: endM }, T0, 12) === lib.addMonthsMs(T0, 12),
);
check(
  'premium row with NO clock (manual grant) is left untouched → null',
  lib.computeExtendedExpiryMs({ plan: 'premium', expiresAtMs: null }, T0, 12) === null,
);
const endE = T0 + 120 * DAY;
check(
  'bundle with mixed ends: M extends from M’s end, E from E’s end',
  lib.computeExtendedExpiryMs({ plan: 'premium', expiresAtMs: endM }, T0, 12) === lib.addMonthsMs(endM, 12) &&
    lib.computeExtendedExpiryMs({ plan: 'premium', expiresAtMs: endE }, T0, 12) === lib.addMonthsMs(endE, 12),
);
check(
  'FAM renewal adds 6 months to the current end',
  lib.computeExtendedExpiryMs({ plan: 'premium', expiresAtMs: endE }, T0, lib.passDurationMonths('fam-b767')) === lib.addMonthsMs(endE, 6),
);

/* ---- (f) upgrade origin: ONLY the discount (owner, 3 Dec 2026 ~16:30) ---- */
console.log('grantOriginFor + upgrade grant math:');
const monthlyEndM = T0 + 20 * DAY; // monthly period end, 20 unused days
check(
  '(f) origin: active monthly row → upgrade',
  lib.grantOriginFor({ plan: 'premium', planType: 'monthly', expiresAtMs: monthlyEndM }, T0) === 'upgrade',
);
check(
  '(f) origin: active one-time row → renew',
  lib.grantOriginFor({ plan: 'premium', planType: 'one-time', expiresAtMs: endM }, T0) === 'renew',
);
check(
  '(f) origin: expired monthly row → new (plain purchase)',
  lib.grantOriginFor({ plan: 'premium', planType: 'monthly', expiresAtMs: T0 - DAY }, T0) === 'new',
);
check(
  '(f) origin: no row / basic row → new',
  lib.grantOriginFor(null, T0) === 'new' &&
    lib.grantOriginFor({ plan: 'basic', planType: null, expiresAtMs: null }, T0) === 'new',
);
check(
  '(f) UPGRADE single: pass starts at PURCHASE (now + 12m), NOT monthly-end + 12m',
  lib.computeExtendedExpiryMs({ plan: 'premium', planType: 'monthly', expiresAtMs: monthlyEndM }, T0, 12) === lib.addMonthsMs(T0, 12) &&
    lib.computeExtendedExpiryMs({ plan: 'premium', planType: 'monthly', expiresAtMs: monthlyEndM }, T0, 12) !== lib.addMonthsMs(monthlyEndM, 12),
);
check(
  '(f) RENEWAL single (planType pinned): still extends from its own end',
  lib.computeExtendedExpiryMs({ plan: 'premium', planType: 'one-time', expiresAtMs: endM }, T0, 12) === lib.addMonthsMs(endM, 12),
);
check(
  '(f) expired monthly row grants from NOW (same as plain purchase)',
  lib.computeExtendedExpiryMs({ plan: 'premium', planType: 'monthly', expiresAtMs: T0 - DAY }, T0, 12) === lib.addMonthsMs(T0, 12),
);
check(
  '(f) monthly row with NO clock is still left untouched → null',
  lib.computeExtendedExpiryMs({ plan: 'premium', planType: 'monthly', expiresAtMs: null }, T0, 12) === null,
);
/* Mixed bundle, simulated exactly as the webhook grant loop does it:
   per target licence, feed its own row into the shared math. */
const mixedRows = [
  { licenseId: 'm', plan: 'premium', planType: 'monthly', expiresAtMs: monthlyEndM },
  { licenseId: 'e', plan: 'premium', planType: 'one-time', expiresAtMs: endE },
];
const grantFor = (rows, licence, months) => {
  const r = rows.find((x) => x.licenseId === licence) ?? null;
  return lib.computeExtendedExpiryMs(
    r ? { plan: r.plan, planType: r.planType, expiresAtMs: r.expiresAtMs } : null,
    T0,
    months,
  );
};
check(
  '(f) MIXED bundle: upgraded licence (monthly M) starts at purchase',
  grantFor(mixedRows, 'm', 12) === lib.addMonthsMs(T0, 12),
);
check(
  '(f) MIXED bundle: pass-held licence (E) extends from ITS OWN end',
  grantFor(mixedRows, 'e', 12) === lib.addMonthsMs(endE, 12),
);
check(
  '(f) MIXED bundle: uncovered licence (S) starts at purchase',
  grantFor(mixedRows, 's', 12) === lib.addMonthsMs(T0, 12),
);

/* ---- discount: the owner’s worked example ---- */
console.log('computeUpgradeDiscount:');
const P_START = Date.UTC(2026, 11, 1, 0, 0, 0);
const P_END = P_START + 30 * DAY; // a 30-day paid period
check(
  'owner example: C$11.20 paid day 1, upgrade day 10 → discount C$7.47',
  lib.computeUpgradeDiscount({ amountPaidCents: 1120, periodStartMs: P_START, periodEndMs: P_END, nowMs: P_START + 10 * DAY }) === 747,
);
check(
  'owner example: final price on the C$98.40 pass → C$90.93',
  9840 - lib.computeUpgradeDiscount({ amountPaidCents: 1120, periodStartMs: P_START, periodEndMs: P_END, nowMs: P_START + 10 * DAY }) === 9093,
);
check(
  'at period start → the whole paid amount comes back as discount',
  lib.computeUpgradeDiscount({ amountPaidCents: 1120, periodStartMs: P_START, periodEndMs: P_END, nowMs: P_START }) === 1120,
);
check(
  'period almost over (1 minute left) → discount ≈ 0',
  lib.computeUpgradeDiscount({ amountPaidCents: 1120, periodStartMs: P_START, periodEndMs: P_END, nowMs: P_END - 60 * 1000 }) === 0,
);
check(
  'after the period → 0',
  lib.computeUpgradeDiscount({ amountPaidCents: 1120, periodStartMs: P_START, periodEndMs: P_END, nowMs: P_END + DAY }) === 0,
);
check(
  'never more than what was paid (clock before period start)',
  lib.computeUpgradeDiscount({ amountPaidCents: 1120, periodStartMs: P_START, periodEndMs: P_END, nowMs: P_START - DAY }) === 1120,
);
check(
  'REGS monthly C$4.40, 31-day period, 15 days left → C$2.13',
  lib.computeUpgradeDiscount({ amountPaidCents: 440, periodStartMs: P_START, periodEndMs: P_START + 31 * DAY, nowMs: P_START + 16 * DAY }) === 213,
);
check(
  'illegible period → 0 (no invented discount)',
  lib.computeUpgradeDiscount({ amountPaidCents: 1120, periodStartMs: P_END, periodEndMs: P_START, nowMs: P_START }) === 0,
);
check(
  'nothing paid → 0',
  lib.computeUpgradeDiscount({ amountPaidCents: 0, periodStartMs: P_START, periodEndMs: P_END, nowMs: P_START }) === 0,
);

/* ---- cancellation selection ---- */
console.log('selectMonthlyCancellations:');
const sub = (id, licence, planType = 'monthly', status = 'active') => ({ id, licence, planType, status });
check(
  'monthly M sub is cancelled by the M upgrade',
  JSON.stringify(lib.selectMonthlyCancellations([sub('sub_m', 'm')], 'm')) === JSON.stringify(['sub_m']),
);
check(
  'monthly M sub is cancelled by the BUNDLE upgrade (fully replaced)',
  JSON.stringify(lib.selectMonthlyCancellations([sub('sub_m', 'm')], 'bundle')) === JSON.stringify(['sub_m']),
);
check(
  'monthly BUNDLE sub is NOT cancelled by a single-M upgrade (it also covers E/S/…)',
  lib.selectMonthlyCancellations([sub('sub_bundle', 'bundle')], 'm').length === 0,
);
check(
  'monthly BUNDLE sub is cancelled by the BUNDLE upgrade',
  JSON.stringify(lib.selectMonthlyCancellations([sub('sub_bundle', 'bundle')], 'bundle')) === JSON.stringify(['sub_bundle']),
);
check(
  'logbook subscription (planType subscription) is never touched',
  lib.selectMonthlyCancellations([sub('sub_lb', 'logbook', 'subscription')], 'bundle').length === 0,
);
check(
  'monthly sub of ANOTHER licence is untouched',
  lib.selectMonthlyCancellations([sub('sub_e', 'e')], 'm').length === 0,
);
check(
  'already-cancelled sub is not selected again (idempotency)',
  lib.selectMonthlyCancellations([sub('sub_m', 'm', 'monthly', 'canceled')], 'm').length === 0,
);
check(
  'past_due monthly is still selected (it can still charge)',
  JSON.stringify(lib.selectMonthlyCancellations([sub('sub_m', 'm', 'monthly', 'past_due')], 'm')) === JSON.stringify(['sub_m']),
);

/* ---- EASA One (fiação comercial, 12/dez/2026): F17 vale igual ---- */
console.log('EASA F17:');
const monthlyB1 = [row('easa-b1', 'monthly', T0 + 20 * DAY)];
const oneTimeA = [row('easa-a', 'one-time', T0 + 300 * DAY)];
check(
  'monthly B1 + one-time B1 → upgrade',
  lib.evaluatePurchase({ rows: monthlyB1, product: 'easa-b1', plan: 'one-time', nowMs: T0 }).kind === 'upgrade',
);
check(
  'monthly B1 + one-time easa-bundle → upgrade (bundle covers B1)',
  lib.evaluatePurchase({ rows: monthlyB1, product: 'easa-bundle', plan: 'one-time', nowMs: T0 }).kind === 'upgrade',
);
check(
  'one-time A + monthly easa-bundle → blocked (pass covers a target)',
  lib.evaluatePurchase({ rows: oneTimeA, product: 'easa-bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly',
);
check(
  'monthly B1 + monthly B1 again → duplicate blocked',
  lib.evaluatePurchase({ rows: monthlyB1, product: 'easa-b1', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly-duplicate',
);
check(
  'monthly B1 sub is cancelled by the easa-bundle upgrade (fully replaced)',
  JSON.stringify(lib.selectMonthlyCancellations([sub('sub_eb1', 'easa-b1')], 'easa-bundle')) === JSON.stringify(['sub_eb1']),
);
check(
  'monthly easa-bundle sub is NOT cancelled by a single-track upgrade',
  lib.selectMonthlyCancellations([sub('sub_ebundle', 'easa-bundle')], 'easa-b1').length === 0,
);
check(
  'monthly easa-bundle sub is cancelled by the easa-bundle upgrade',
  JSON.stringify(lib.selectMonthlyCancellations([sub('sub_ebundle', 'easa-bundle')], 'easa-bundle')) === JSON.stringify(['sub_ebundle']),
);

/* ---- Guarda de família 'coming' no checkout (P4, Agente 05) ---- */
console.log('checkout coming-family guard (source):');
{
  const routeSrc = fs.readFileSync('src/app/api/checkout/route.ts', 'utf8');
  check(
    'checkout route resolves the product in the families registry',
    routeSrc.includes("from '@/lib/families'") && routeSrc.includes('getProduct(licence)'),
  );
  check(
    "checkout route refuses products whose family is 'coming'",
    routeSrc.includes("registryEntry.family.status === 'coming'") &&
      routeSrc.includes('This product is not available yet'),
  );
  const familiesSrc = fs.readFileSync('src/lib/families.ts', 'utf8');
  // Flip executado a 12/dez/2026 (~17:32) com as aprovações do
  // proprietário (textos, 12 meses, P3): o pin pré-lançamento
  // ("stays 'coming'") foi substituído pela verificação do estado
  // 'live' — a guarda do checkout acima continua a recusar qualquer
  // família que volte a 'coming'.
  check(
    "EASA family is 'live' in the registry (flip executed 2026-12-12)",
    /id: 'easa',[\s\S]{0,400}?status: 'live'/.test(familiesSrc),
  );
  check(
    'EASA products exist in the registry (4 tracks + bundle)',
    ['easa-a', 'easa-b1', 'easa-b2', 'easa-b3', 'easa-bundle'].every((id) =>
      familiesSrc.includes(`id: '${id}'`),
    ),
  );
}

/* ---- English double-purchase guard (19 Dec 2026) ---- */
console.log('english guard:');
const engBundleMonthly = [row('m', 'monthly', T0 + 20 * DAY), row('english', 'monthly', T0 + 20 * DAY)];
check('english-bundle monthly → english-bundle monthly duplicate blocked',
  lib.evaluatePurchase({ rows: engBundleMonthly, product: 'english-bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly-duplicate');
check('M monthly → english-bundle monthly blocked (M already covered)',
  lib.evaluatePurchase({ rows: monthlyM, product: 'english-bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly-duplicate');
check('english one-time → english-bundle monthly blocked by pass',
  lib.evaluatePurchase({ rows: [row('english', 'one-time', T0 + 300 * DAY)], product: 'english-bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly');
check('M one-time → english-bundle monthly blocked by pass',
  lib.evaluatePurchase({ rows: oneTimeM, product: 'english-bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly');
check('english-bundle monthly → english one-time blocked (would double-charge)',
  lib.evaluatePurchase({ rows: engBundleMonthly, product: 'english', plan: 'one-time', nowMs: T0 }).kind === 'block-english-bundle-overlap');
check('english-bundle monthly → M one-time blocked (bundle not replaced)',
  lib.evaluatePurchase({ rows: engBundleMonthly, product: 'm', plan: 'one-time', nowMs: T0 }).kind === 'block-english-bundle-overlap');
check('english-bundle monthly → AME bundle one-time blocked (M overlap)',
  lib.evaluatePurchase({ rows: engBundleMonthly, product: 'bundle', plan: 'one-time', nowMs: T0 }).kind === 'block-english-bundle-overlap');
check('english-bundle monthly → E one-time still allowed (no overlap)',
  lib.evaluatePurchase({ rows: engBundleMonthly, product: 'e', plan: 'one-time', nowMs: T0 }).kind === 'allow');
check('M monthly alone → M one-time still upgrade (not english bundle)',
  lib.evaluatePurchase({ rows: [...monthlyM, row('english', 'one-time', T0 + 300 * DAY)], product: 'm', plan: 'one-time', nowMs: T0 }).kind === 'upgrade');
check('M monthly alone → english one-time allowed (add-on)',
  lib.evaluatePurchase({ rows: monthlyM, product: 'english', plan: 'one-time', nowMs: T0 }).kind === 'allow');
check('english one-time → english one-time renews (extends)',
  lib.evaluatePurchase({ rows: [row('english', 'one-time', T0 + 300 * DAY)], product: 'english', plan: 'one-time', nowMs: T0 }).kind === 'renew');
check('expired english-bundle → M one-time allowed again',
  lib.evaluatePurchase({ rows: [row('m', 'monthly', T0 - DAY), row('english', 'monthly', T0 - DAY)], product: 'm', plan: 'one-time', nowMs: T0 }).kind === 'allow');
check('checkout route surfaces ENGLISH_BUNDLE_ACTIVE',
  fs.readFileSync('src/app/api/checkout/route.ts', 'utf8').includes('ENGLISH_BUNDLE_ACTIVE'));

/* ---- Math for Mechanics (20 Dec 2026) ----
   math one-time C$39.90/12mo; math-bundle monthly C$16.90 granting
   m+english+math; english-bundle C$14.90 grandfathered WITHOUT math. */
console.log('math guard:');
check('math-bundle → [m, english, math]',
  JSON.stringify(lib.grantTargetsFor('math-bundle')) === JSON.stringify(['m', 'english', 'math']));
check('math → [math]', JSON.stringify(lib.grantTargetsFor('math')) === JSON.stringify(['math']));
check('english-bundle unchanged → [m, english] (grandfathered, no math)',
  JSON.stringify(lib.grantTargetsFor('english-bundle')) === JSON.stringify(['m', 'english']));
check('passDurationMonths: math/math-bundle 12',
  lib.passDurationMonths('math') === 12 && lib.passDurationMonths('math-bundle') === 12);
const mathBundleMonthly = [
  row('m', 'monthly', T0 + 20 * DAY),
  row('english', 'monthly', T0 + 20 * DAY),
  row('math', 'monthly', T0 + 20 * DAY),
];
/* second monthly blocked, both directions across the two bundles */
check('math-bundle monthly → math-bundle monthly duplicate blocked',
  lib.evaluatePurchase({ rows: mathBundleMonthly, product: 'math-bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly-duplicate');
check('english-bundle monthly → math-bundle monthly duplicate blocked (m/english overlap; migration caveat)',
  lib.evaluatePurchase({ rows: engBundleMonthly, product: 'math-bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly-duplicate');
check('math-bundle monthly → english-bundle monthly duplicate blocked',
  lib.evaluatePurchase({ rows: mathBundleMonthly, product: 'english-bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly-duplicate');
check('M monthly alone → math-bundle monthly duplicate blocked',
  lib.evaluatePurchase({ rows: monthlyM, product: 'math-bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly-duplicate');
/* active one-time pass blocks the math-bundle monthly */
check('math one-time → math-bundle monthly blocked by pass',
  lib.evaluatePurchase({ rows: [row('math', 'one-time', T0 + 300 * DAY)], product: 'math-bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly');
check('english one-time → math-bundle monthly blocked by pass',
  lib.evaluatePurchase({ rows: [row('english', 'one-time', T0 + 300 * DAY)], product: 'math-bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly');
check('M one-time → math-bundle monthly blocked by pass',
  lib.evaluatePurchase({ rows: oneTimeM, product: 'math-bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly');
check('expired math-bundle → math-bundle monthly allowed again',
  lib.evaluatePurchase({ rows: mathBundleMonthly.map((r) => row(r.licenseId, 'monthly', T0 - DAY)), product: 'math-bundle', plan: 'monthly', nowMs: T0 }).kind === 'allow');
/* one-time overlapping the live math-bundle monthly: blocked */
check('math-bundle monthly → math one-time blocked (would double-charge)',
  lib.evaluatePurchase({ rows: mathBundleMonthly, product: 'math', plan: 'one-time', nowMs: T0 }).kind === 'block-math-bundle-overlap');
check('math-bundle monthly → english one-time blocked (bundle not replaced)',
  lib.evaluatePurchase({ rows: mathBundleMonthly, product: 'english', plan: 'one-time', nowMs: T0 }).kind === 'block-math-bundle-overlap');
check('math-bundle monthly → M one-time blocked (bundle not replaced)',
  lib.evaluatePurchase({ rows: mathBundleMonthly, product: 'm', plan: 'one-time', nowMs: T0 }).kind === 'block-math-bundle-overlap');
check('math-bundle monthly → AME bundle one-time blocked (M overlap)',
  lib.evaluatePurchase({ rows: mathBundleMonthly, product: 'bundle', plan: 'one-time', nowMs: T0 }).kind === 'block-math-bundle-overlap');
check('math-bundle monthly → E one-time still allowed (no overlap)',
  lib.evaluatePurchase({ rows: mathBundleMonthly, product: 'e', plan: 'one-time', nowMs: T0 }).kind === 'allow');
check('expired math-bundle → math one-time allowed again',
  lib.evaluatePurchase({ rows: mathBundleMonthly.map((r) => row(r.licenseId, 'monthly', T0 - DAY)), product: 'math', plan: 'one-time', nowMs: T0 }).kind === 'allow');
/* THE add-on: english-bundle holder buying math one-time is legitimate */
check('english-bundle monthly → math one-time ALLOWED (add-on, no m/english overlap)',
  lib.evaluatePurchase({ rows: engBundleMonthly, product: 'math', plan: 'one-time', nowMs: T0 }).kind === 'allow');
check('english-bundle monthly + math one-time → math one-time RENEWs (extends, bundle untouched)',
  lib.evaluatePurchase({ rows: [...engBundleMonthly, row('math', 'one-time', T0 + 300 * DAY)], product: 'math', plan: 'one-time', nowMs: T0 }).kind === 'renew');
check('math one-time → math one-time renews (extends)',
  lib.evaluatePurchase({ rows: [row('math', 'one-time', T0 + 300 * DAY)], product: 'math', plan: 'one-time', nowMs: T0 }).kind === 'renew');
check('math renewal grant extends from its own end (+12 months)',
  lib.computeExtendedExpiryMs({ plan: 'premium', planType: 'one-time', expiresAtMs: endM }, T0, lib.passDurationMonths('math')) === lib.addMonthsMs(endM, 12));
check('M monthly alone → math one-time allowed (add-on)',
  lib.evaluatePurchase({ rows: monthlyM, product: 'math', plan: 'one-time', nowMs: T0 }).kind === 'allow');
/* cancellation selection: add-on never cancels a bundle; partial
   one-time never cancels the math-bundle */
check('english-bundle sub is NOT cancelled by the math add-on purchase',
  lib.selectMonthlyCancellations([sub('sub_eb', 'english-bundle')], 'math').length === 0);
check('math-bundle sub is NOT cancelled by math/english/M/AME-bundle one-time',
  ['math', 'english', 'm', 'bundle'].every(
    (p) => lib.selectMonthlyCancellations([sub('sub_mb', 'math-bundle')], p).length === 0,
  ));
check('english-bundle sub IS cancelled by a purchase replacing m+english+math (subset rule)',
  JSON.stringify(lib.selectMonthlyCancellations([sub('sub_eb', 'english-bundle')], 'math-bundle')) === JSON.stringify(['sub_eb']));
/* wiring pins (source): envs, prices, override, webhook monthly-only */
check('stripe envs: STRIPE_PRICE_MATH + STRIPE_PRICE_MATH_BUNDLE_MONTHLY',
  fs.readFileSync('src/lib/stripe.ts', 'utf8').includes("math: 'STRIPE_PRICE_MATH'") &&
    fs.readFileSync('src/lib/stripe.ts', 'utf8').includes("'math-bundle': 'STRIPE_PRICE_MATH_BUNDLE_MONTHLY'"));
check('checkoutClient: math C$39.90, math-bundle C$16.90 one-time + monthly',
  fs.readFileSync('src/lib/checkoutClient.ts', 'utf8').includes("math: 'C$39.90'") &&
    fs.readFileSync('src/lib/checkoutClient.ts', 'utf8').includes("'math-bundle': 'C$16.90'") &&
    fs.readFileSync('src/lib/checkoutClient.ts', 'utf8').includes("out['math-bundle'] = 'C$16.90'"));
check('serverAuth override list includes math',
  fs.readFileSync('src/lib/serverAuth.ts', 'utf8').includes("'english', 'math', 'metrology', 'faa-general'"));
check('upgradeServer loads english+math rows for the overlap guard',
  fs.readFileSync('src/lib/upgradeServer.ts', 'utf8').includes("[...targets, 'english', 'math']"));
check('checkout route surfaces MATH_BUNDLE_ACTIVE',
  fs.readFileSync('src/app/api/checkout/route.ts', 'utf8').includes('MATH_BUNDLE_ACTIVE'));
{
  const webhookSrc = fs.readFileSync('src/app/api/stripe/webhook/route.ts', 'utf8');
  check('webhook treats math-bundle as a bundle licence (subscription updated/deleted)',
    webhookSrc.includes('grantTargets(licence)') &&
      webhookSrc.includes('Generalizado a 21/dez/2026'));
  check('webhook monthly downgrade/renewal touches ONLY planType monthly rows (one-time math pass never shortened)',
    (webhookSrc.match(/planType: 'monthly'/g) ?? []).length >= 2);
}


/* ---- Licence M + Math bundle (20 Dec 2026) ----
   licence-math-bundle monthly C$14.90 granting m+math (NO english),
   mirroring english-bundle; math-bundle M+English+Math C$16.90
   unchanged. Monthly-row inference: english+math+m = full bundle;
   m+math without english = licence-math; m+english without math =
   english bundle. */
console.log('licence-math guard:');
check('licence-math-bundle → [m, math] (no english)',
  JSON.stringify(lib.grantTargetsFor('licence-math-bundle')) === JSON.stringify(['m', 'math']));
check('math-bundle unchanged → [m, english, math]',
  JSON.stringify(lib.grantTargetsFor('math-bundle')) === JSON.stringify(['m', 'english', 'math']));
const licMathMonthly = [row('m', 'monthly', T0 + 20 * DAY), row('math', 'monthly', T0 + 20 * DAY)];
/* second monthly blocked across all three bundles */
check('licence-math monthly → licence-math monthly duplicate blocked',
  lib.evaluatePurchase({ rows: licMathMonthly, product: 'licence-math-bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly-duplicate');
check('licence-math monthly → english-bundle monthly duplicate blocked (m overlap)',
  lib.evaluatePurchase({ rows: licMathMonthly, product: 'english-bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly-duplicate');
check('licence-math monthly → math-bundle monthly duplicate blocked (m/math overlap)',
  lib.evaluatePurchase({ rows: licMathMonthly, product: 'math-bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly-duplicate');
check('english-bundle monthly → licence-math monthly duplicate blocked (m overlap)',
  lib.evaluatePurchase({ rows: engBundleMonthly, product: 'licence-math-bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly-duplicate');
check('math-bundle monthly → licence-math monthly duplicate blocked',
  lib.evaluatePurchase({ rows: mathBundleMonthly, product: 'licence-math-bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly-duplicate');
check('M monthly alone → licence-math monthly duplicate blocked',
  lib.evaluatePurchase({ rows: monthlyM, product: 'licence-math-bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly-duplicate');
/* active one-time pass blocks licence-math monthly only on its targets */
check('math one-time → licence-math monthly blocked by pass',
  lib.evaluatePurchase({ rows: [row('math', 'one-time', T0 + 300 * DAY)], product: 'licence-math-bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly');
check('M one-time → licence-math monthly blocked by pass',
  lib.evaluatePurchase({ rows: oneTimeM, product: 'licence-math-bundle', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly');
check('english one-time → licence-math monthly ALLOWED (english pass untouched)',
  lib.evaluatePurchase({ rows: [row('english', 'one-time', T0 + 300 * DAY)], product: 'licence-math-bundle', plan: 'monthly', nowMs: T0 }).kind === 'allow');
check('expired licence-math → licence-math monthly allowed again',
  lib.evaluatePurchase({ rows: licMathMonthly.map((r) => row(r.licenseId, 'monthly', T0 - DAY)), product: 'licence-math-bundle', plan: 'monthly', nowMs: T0 }).kind === 'allow');
/* one-time overlapping the live licence-math monthly: blocked, own kind */
check('licence-math monthly → math one-time blocked (would double-charge)',
  lib.evaluatePurchase({ rows: licMathMonthly, product: 'math', plan: 'one-time', nowMs: T0 }).kind === 'block-licence-math-bundle-overlap');
check('licence-math monthly → M one-time blocked (bundle not replaced)',
  lib.evaluatePurchase({ rows: licMathMonthly, product: 'm', plan: 'one-time', nowMs: T0 }).kind === 'block-licence-math-bundle-overlap');
check('licence-math monthly → AME bundle one-time blocked (M overlap)',
  lib.evaluatePurchase({ rows: licMathMonthly, product: 'bundle', plan: 'one-time', nowMs: T0 }).kind === 'block-licence-math-bundle-overlap');
check('licence-math monthly → E one-time still allowed (no overlap)',
  lib.evaluatePurchase({ rows: licMathMonthly, product: 'e', plan: 'one-time', nowMs: T0 }).kind === 'allow');
check('expired licence-math → math one-time allowed again',
  lib.evaluatePurchase({ rows: licMathMonthly.map((r) => row(r.licenseId, 'monthly', T0 - DAY)), product: 'math', plan: 'one-time', nowMs: T0 }).kind === 'allow');
/* THE add-on mirror: licence-math holder buying english one-time */
check('licence-math monthly → english one-time ALLOWED (add-on, no m/math overlap)',
  lib.evaluatePurchase({ rows: licMathMonthly, product: 'english', plan: 'one-time', nowMs: T0 }).kind === 'allow');
check('licence-math monthly + english one-time → english one-time RENEWs (bundle untouched)',
  lib.evaluatePurchase({ rows: [...licMathMonthly, row('english', 'one-time', T0 + 300 * DAY)], product: 'english', plan: 'one-time', nowMs: T0 }).kind === 'renew');
check('licence-math monthly + english one-time → math one-time still blocked as licence-math (not full)',
  lib.evaluatePurchase({ rows: [...licMathMonthly, row('english', 'one-time', T0 + 300 * DAY)], product: 'math', plan: 'one-time', nowMs: T0 }).kind === 'block-licence-math-bundle-overlap');
check('english-bundle monthly + math one-time → english one-time still blocked as english-bundle (not full)',
  lib.evaluatePurchase({ rows: [...engBundleMonthly, row('math', 'one-time', T0 + 300 * DAY)], product: 'english', plan: 'one-time', nowMs: T0 }).kind === 'block-english-bundle-overlap');
/* cancellation selection */
check('licence-math sub is NOT cancelled by the english add-on purchase',
  lib.selectMonthlyCancellations([sub('sub_lm', 'licence-math-bundle')], 'english').length === 0);
check('licence-math sub is NOT cancelled by math/M/AME-bundle one-time',
  ['math', 'm', 'bundle'].every(
    (p) => lib.selectMonthlyCancellations([sub('sub_lm', 'licence-math-bundle')], p).length === 0,
  ));
check('licence-math sub IS cancelled by a purchase replacing m+english+math (subset rule)',
  JSON.stringify(lib.selectMonthlyCancellations([sub('sub_lm', 'licence-math-bundle')], 'math-bundle')) === JSON.stringify(['sub_lm']));
/* wiring pins */
check('stripe env STRIPE_PRICE_LICENCE_MATH_BUNDLE_MONTHLY',
  fs.readFileSync('src/lib/stripe.ts', 'utf8').includes("'licence-math-bundle': 'STRIPE_PRICE_LICENCE_MATH_BUNDLE_MONTHLY'"));
check('checkoutClient: licence-math-bundle C$14.90 one-time + monthly',
  fs.readFileSync('src/lib/checkoutClient.ts', 'utf8').includes("'licence-math-bundle': 'C$14.90'") &&
    fs.readFileSync('src/lib/checkoutClient.ts', 'utf8').includes("out['licence-math-bundle'] = 'C$14.90'"));
check('checkout route surfaces LICENCE_MATH_BUNDLE_ACTIVE',
  fs.readFileSync('src/app/api/checkout/route.ts', 'utf8').includes('LICENCE_MATH_BUNDLE_ACTIVE'));
check('webhook treats licence-math-bundle as a bundle licence',
  fs.readFileSync('src/app/api/stripe/webhook/route.ts', 'utf8').includes('grantTargets(licence)'));

/* ---- Metrology for Mechanics (20 Dec 2026) ----
   Standalone one-time C$39.90/12mo granting only 'metrology';
   add-on over ANY monthly bundle (english / licence-math /
   math-bundle): never blocked, never cancels a bundle, and a
   bundle subscription ending/renewing never touches the
   'metrology' one-time row (outside every bundle's targets +
   webhook planType 'monthly' filter). Monthly standalone
   C$5.90 added 21 Dec 2026 (final table: monthly on everything). */
console.log('metrology guard:');
check('metrology → [metrology]', JSON.stringify(lib.grantTargetsFor('metrology')) === JSON.stringify(['metrology']));
check('bundles unchanged, none grants metrology',
  ['english-bundle', 'licence-math-bundle', 'math-bundle'].every(
    (p) => !lib.grantTargetsFor(p).includes('metrology')));
check('passDurationMonths: metrology 12', lib.passDurationMonths('metrology') === 12);
for (const [name, rows] of [
  ['english-bundle', engBundleMonthly],
  ['licence-math-bundle', licMathMonthly],
  ['math-bundle', mathBundleMonthly],
  ['M monthly alone', monthlyM],
]) {
  check(`${name} monthly → metrology one-time ALLOWED (add-on)`,
    lib.evaluatePurchase({ rows, product: 'metrology', plan: 'one-time', nowMs: T0 }).kind === 'allow');
}
check('metrology one-time → metrology one-time renews (extends)',
  lib.evaluatePurchase({ rows: [row('metrology', 'one-time', T0 + 300 * DAY)], product: 'metrology', plan: 'one-time', nowMs: T0 }).kind === 'renew');
check('math-bundle monthly + metrology one-time → metrology one-time RENEWs (bundle untouched)',
  lib.evaluatePurchase({ rows: [...mathBundleMonthly, row('metrology', 'one-time', T0 + 300 * DAY)], product: 'metrology', plan: 'one-time', nowMs: T0 }).kind === 'renew');
check('metrology renewal grant extends from its own end (+12 months, never shortened)',
  lib.computeExtendedExpiryMs({ plan: 'premium', planType: 'one-time', expiresAtMs: endM }, T0, lib.passDurationMonths('metrology')) === lib.addMonthsMs(endM, 12));
check('expired metrology → metrology one-time allowed again',
  lib.evaluatePurchase({ rows: [row('metrology', 'one-time', T0 - DAY)], product: 'metrology', plan: 'one-time', nowMs: T0 }).kind === 'allow');
/* cancellation selection: metrology add-on never cancels any bundle */
check('no bundle sub is cancelled by the metrology add-on purchase',
  ['english-bundle', 'licence-math-bundle', 'math-bundle'].every(
    (p) => lib.selectMonthlyCancellations([sub('sub_x', p)], 'metrology').length === 0));
/* wiring pins */
check('stripe env STRIPE_PRICE_METROLOGY + monthly env (21/dez/2026)',
  fs.readFileSync('src/lib/stripe.ts', 'utf8').includes("metrology: 'STRIPE_PRICE_METROLOGY'") &&
    fs.readFileSync('src/lib/stripe.ts', 'utf8').includes("metrology: 'STRIPE_PRICE_METROLOGY_MONTHLY'"));
check('checkoutClient: metrology C$39.90 + monthly C$5.90 (21/dez/2026)',
  fs.readFileSync('src/lib/checkoutClient.ts', 'utf8').includes("metrology: 'C$39.90'") &&
    fs.readFileSync('src/lib/checkoutClient.ts', 'utf8').includes("out['metrology'] = 'C$5.90'"));
check('serverAuth override list includes metrology',
  fs.readFileSync('src/lib/serverAuth.ts', 'utf8').includes("'english', 'math', 'metrology', 'faa-general'"));
{
  const webhookSrc = fs.readFileSync('src/app/api/stripe/webhook/route.ts', 'utf8');
  check('webhook: metrology one-time outside bundle targets, monthly-only downgrade (never shortened)',
    webhookSrc.includes("linha 'metrology'") &&
      (webhookSrc.match(/planType: 'monthly'/g) ?? []).length >= 2);
}

/* ---- Mensal AVULSO das Skills + Training (21 Dec 2026) ----
   Final table: english/math/metrology get a standalone monthly
   (C$5.90). A lone english monthly row (NO m row) is NOT a bundle:
   the one-time english pass is a plain upgrade (discount + cancel),
   and buying M one-time does not touch it. Training sells for the
   first time: 6 courses + bundle, 12-month passes (FAM aircraft
   stays 6). */
console.log('standalone-skill-monthly + training guard:');
const engMonthlyAlone = [row('english', 'monthly', T0 + 20 * DAY)];
check('standalone english monthly → english one-time is UPGRADE (not bundle-blocked)',
  lib.evaluatePurchase({ rows: engMonthlyAlone, product: 'english', plan: 'one-time', nowMs: T0 }).kind === 'upgrade');
check('standalone english monthly → M one-time ALLOWED (no overlap)',
  lib.evaluatePurchase({ rows: engMonthlyAlone, product: 'm', plan: 'one-time', nowMs: T0 }).kind === 'allow');
check('standalone english monthly → english monthly duplicate blocked',
  lib.evaluatePurchase({ rows: engMonthlyAlone, product: 'english', plan: 'monthly', nowMs: T0 }).kind === 'block-monthly-duplicate');
check('standalone english+math monthlies (no M) → math one-time is UPGRADE',
  lib.evaluatePurchase({ rows: [...engMonthlyAlone, row('math', 'monthly', T0 + 20 * DAY)], product: 'math', plan: 'one-time', nowMs: T0 }).kind === 'upgrade');
check('english-bundle monthly (m+english) → english one-time STILL bundle-blocked',
  lib.evaluatePurchase({ rows: engBundleMonthly, product: 'english', plan: 'one-time', nowMs: T0 }).kind === 'block-english-bundle-overlap');
check('standalone english sub IS cancelled by the english one-time upgrade (subset rule)',
  JSON.stringify(lib.selectMonthlyCancellations([sub('sub_eng', 'english')], 'english')) === JSON.stringify(['sub_eng']));
check('training-bundle → the 6 training courses',
  JSON.stringify(lib.grantTargetsFor('training-bundle')) === JSON.stringify(['fam-dgr1', 'fam-cs1', 'fam-insp1', 'fam-fts1', 'fam-ewis1', 'fam-wops1']));
check('passDurationMonths: training courses + bundle 12, FAM aircraft 6',
  lib.passDurationMonths('fam-dgr1') === 12 && lib.passDurationMonths('training-bundle') === 12 && lib.passDurationMonths('fam-a320') === 6);
check('stripe envs: training one-time + monthly + bundle',
  fs.readFileSync('src/lib/stripe.ts', 'utf8').includes("'fam-dgr1': 'STRIPE_PRICE_TRAINING_DGR1'") &&
    fs.readFileSync('src/lib/stripe.ts', 'utf8').includes("'fam-dgr1': 'STRIPE_PRICE_TRAINING_DGR1_MONTHLY'") &&
    fs.readFileSync('src/lib/stripe.ts', 'utf8').includes("'training-bundle': 'STRIPE_PRICE_TRAINING_BUNDLE'") &&
    fs.readFileSync('src/lib/stripe.ts', 'utf8').includes("'training-bundle': 'STRIPE_PRICE_TRAINING_BUNDLE_MONTHLY'"));
check('stripe envs: new monthlies (faa/anac singles, fam, skills, logbook)',
  ['STRIPE_PRICE_FAA_GENERAL_MONTHLY', 'STRIPE_PRICE_ANAC_CELULA_MONTHLY', 'STRIPE_PRICE_FAM_A220_MONTHLY', 'STRIPE_PRICE_ENGLISH_MONTHLY', 'STRIPE_PRICE_MATH_MONTHLY', 'STRIPE_PRICE_LOGBOOK_MONTHLY']
    .every((e) => fs.readFileSync('src/lib/stripe.ts', 'utf8').includes(e)));

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll F17 checks passed.');
