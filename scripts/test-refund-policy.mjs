/* Mission 4 · F4 — tests for the pure refund-revocation policy
   (src/lib/refundPolicy.ts) with FABRICATED data only (no real Stripe
   events, no real purchases, no database).
   Run from the repo root:  node scripts/test-refund-policy.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const src = fs.readFileSync('src/lib/refundPolicy.ts', 'utf8');
const out = ts.transpileModule(src, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
fs.writeFileSync('/tmp/refundPolicy.cjs', out);
const lib = require('/tmp/refundPolicy.cjs');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

const T0 = Date.UTC(2026, 11, 3, 12, 0, 0);
const Y1 = T0 + 365 * 24 * 3600 * 1000;

/* ---- classifyRefund ---- */
console.log('classifyRefund:');
check('no refund → none', lib.classifyRefund({ amount: 9840, amountRefunded: 0 }) === 'none');
check('missing amounts → none', lib.classifyRefund({}) === 'none');
check('partial (1000 of 9840) → partial', lib.classifyRefund({ amount: 9840, amountRefunded: 1000 }) === 'partial');
check('full (9840 of 9840) → full', lib.classifyRefund({ amount: 9840, amountRefunded: 9840 }) === 'full');
check('over-refund (rounding) → full', lib.classifyRefund({ amount: 9840, amountRefunded: 9841 }) === 'full');
check('amount unreadable + refunded flag → full', lib.classifyRefund({ amountRefunded: 500, refundedFlag: true }) === 'full');
check('amount unreadable, no flag → partial', lib.classifyRefund({ amountRefunded: 500 }) === 'partial');

/* ---- revocation decision ---- */
console.log('shouldRevokeEntitlement:');
const purchase = { productKey: 'm', planType: 'one-time', expiresAtMs: Y1 };
const bornRow = { plan: 'premium', planType: 'one-time', expiresAtMs: Y1, logbook: true, logbookExpiresAtMs: null };
check('row born of the purchase → revoke', lib.shouldRevokeEntitlement({ row: bornRow, purchase, protectedByOtherPurchase: false }) === true);
check('protected by another active purchase (F17) → keep', lib.shouldRevokeEntitlement({ row: bornRow, purchase, protectedByOtherPurchase: true }) === false);
check('already basic (replay of same event) → no-op', lib.shouldRevokeEntitlement({ row: { ...bornRow, plan: 'basic', planType: null, expiresAtMs: null }, purchase, protectedByOtherPurchase: false }) === false);
check('different planType (monthly row, one-time purchase) → keep', lib.shouldRevokeEntitlement({ row: { ...bornRow, planType: 'monthly' }, purchase, protectedByOtherPurchase: false }) === false);
check('different expiresAt (another purchase’s clock) → keep', lib.shouldRevokeEntitlement({ row: { ...bornRow, expiresAtMs: Y1 + 30 * 24 * 3600 * 1000 }, purchase, protectedByOtherPurchase: false }) === false);
check('manual grant (planType null) never matches a purchase', lib.shouldRevokeEntitlement({ row: { ...bornRow, planType: null, expiresAtMs: null }, purchase, protectedByOtherPurchase: false }) === false);
check('1s serialization tolerance still matches', lib.shouldRevokeEntitlement({ row: { ...bornRow, expiresAtMs: Y1 + 500 }, purchase, protectedByOtherPurchase: false }) === true);

/* ---- revocation update payload ---- */
console.log('revokedEntitlementUpdate:');
const upd1 = lib.revokedEntitlementUpdate(bornRow, T0);
check('pass row → basic, clocks cleared, logbook off (no standalone clock)', upd1.plan === 'basic' && upd1.planType === null && upd1.expiresAt === null && upd1.logbook === false && upd1.logbookExpiresAt === null);
const rowWithStandalone = { ...bornRow, logbookExpiresAtMs: T0 + 90 * 24 * 3600 * 1000 };
const upd2 = lib.revokedEntitlementUpdate(rowWithStandalone, T0);
check('live standalone logbook clock survives the pass revocation', upd2.logbook === true && upd2.logbookExpiresAt?.getTime() === rowWithStandalone.logbookExpiresAtMs);
const upd3 = lib.revokedEntitlementUpdate({ ...bornRow, logbookExpiresAtMs: T0 - 1000 }, T0);
check('expired standalone logbook clock does not survive', upd3.logbook === false && upd3.logbookExpiresAt === null);

/* ---- standalone logbook purchase ---- */
console.log('shouldRevokeStandaloneLogbook:');
const lbPurchase = { productKey: 'logbook', planType: 'subscription', expiresAtMs: Y1 };
const lbRow = { plan: 'basic', planType: null, expiresAtMs: null, logbook: true, logbookExpiresAtMs: Y1 };
check('basic row with this purchase’s logbook clock → revoke', lib.shouldRevokeStandaloneLogbook({ row: lbRow, purchase: lbPurchase, protectedByOtherPurchase: false }) === true);
check('premium row keeps logbook via the pass', lib.shouldRevokeStandaloneLogbook({ row: { ...lbRow, plan: 'premium' }, purchase: lbPurchase, protectedByOtherPurchase: false }) === false);
check('another active standalone purchase protects (F17)', lib.shouldRevokeStandaloneLogbook({ row: lbRow, purchase: lbPurchase, protectedByOtherPurchase: true }) === false);
check('different logbook clock (renewed/other purchase) → keep', lib.shouldRevokeStandaloneLogbook({ row: { ...lbRow, logbookExpiresAtMs: Y1 + 86400000 }, purchase: lbPurchase, protectedByOtherPurchase: false }) === false);

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll F4 checks passed.');
