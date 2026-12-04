/* Dispute / chargeback policy (owner, Dec 4 2026) — tests for the
   pure policy (src/lib/disputePolicy.ts, which builds on
   src/lib/refundPolicy.ts) with FABRICATED data only (no real Stripe
   events, no real purchases, no database).
   Run from the repo root:  node scripts/test-dispute-policy.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

function transpile(srcPath, outPath) {
  const src = fs.readFileSync(srcPath, 'utf8');
  const out = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  fs.writeFileSync(outPath, out);
}
// disputePolicy.cjs does require('./refundPolicy') — extensionless
// CJS resolution does not try .cjs, so the transpiled output is
// rewritten to the twin file's absolute path.
transpile('src/lib/refundPolicy.ts', '/tmp/refundPolicy.cjs');
{
  const src = fs.readFileSync('src/lib/disputePolicy.ts', 'utf8');
  const out = ts
    .transpileModule(src, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
    })
    .outputText.replace('require("./refundPolicy")', 'require("/tmp/refundPolicy.cjs")');
  fs.writeFileSync('/tmp/disputePolicy.cjs', out);
}
const lib = require('/tmp/disputePolicy.cjs');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

const DAY = 24 * 3600 * 1000;
const T0 = Date.UTC(2026, 11, 4, 12, 0, 0); // dispute opens
const Y1 = T0 + 365 * DAY; // pass end bought at T0
const T21 = T0 + 21 * DAY; // dispute closes 21 days later

const purchase = { productKey: 'm', planType: 'one-time', expiresAtMs: Y1 };
const bornRow = {
  licenseId: 'm',
  plan: 'premium',
  planType: 'one-time',
  expiresAtMs: Y1,
  logbook: true,
  logbookExpiresAtMs: null,
};

/* ---- snapshot round-trip ---- */
console.log('snapshot serialize/parse:');
const json = lib.serializeSnapshot([bornRow]);
const parsed = lib.parseSnapshot(json);
check('round-trip keeps the entry', parsed.length === 1 && parsed[0].licenseId === 'm');
check(
  'round-trip keeps plan/planType/clocks',
  parsed[0].plan === 'premium' &&
    parsed[0].planType === 'one-time' &&
    parsed[0].expiresAtMs === Y1 &&
    parsed[0].logbook === true &&
    parsed[0].logbookExpiresAtMs === null,
);
check('stored JSON uses ISO dates (draft format)', json.includes('"expiresAt":"2027-12-04T12:00:00.000Z"'));
check('null snapshot → []', lib.parseSnapshot(null).length === 0);
check('garbage snapshot → []', lib.parseSnapshot('{nope').length === 0);
check('non-array snapshot → []', lib.parseSnapshot('{"a":1}').length === 0);
check(
  'entry without licenseId is dropped, never invented',
  lib.parseSnapshot('[{"plan":"premium"}]').length === 0,
);
check(
  'entry with an unknown plan is dropped',
  lib.parseSnapshot('[{"licenseId":"m","plan":"gold"}]').length === 0,
);

/* ---- suspension decision ---- */
console.log('shouldSuspendEntitlement:');
check(
  'row born of the disputed purchase → suspend',
  lib.shouldSuspendEntitlement({ row: bornRow, purchase, protectedByOtherPurchase: false }) === true,
);
check(
  'protected by another active purchase (F17) → keep',
  lib.shouldSuspendEntitlement({ row: bornRow, purchase, protectedByOtherPurchase: true }) === false,
);
check(
  'already basic (replay of created) → no-op',
  lib.shouldSuspendEntitlement({
    row: { ...bornRow, plan: 'basic', planType: null, expiresAtMs: null },
    purchase,
    protectedByOtherPurchase: false,
  }) === false,
);
check(
  'manual grant (planType null) never matches a purchase',
  lib.shouldSuspendEntitlement({
    row: { ...bornRow, planType: null, expiresAtMs: null },
    purchase,
    protectedByOtherPurchase: false,
  }) === false,
);

/* ---- suspension update payload ---- */
console.log('suspendedEntitlementUpdate:');
const susp = lib.suspendedEntitlementUpdate(bornRow, T0);
check(
  'pass row → basic, clocks cleared, logbook off (no standalone clock)',
  susp.plan === 'basic' && susp.planType === null && susp.expiresAt === null &&
    susp.logbook === false && susp.logbookExpiresAt === null,
);
const rowWithStandalone = { ...bornRow, logbookExpiresAtMs: T0 + 90 * DAY };
const susp2 = lib.suspendedEntitlementUpdate(rowWithStandalone, T0);
check(
  'live standalone logbook clock survives the pass suspension',
  susp2.logbook === true && susp2.logbookExpiresAt?.getTime() === rowWithStandalone.logbookExpiresAtMs,
);

/* ---- extension math (D2) ---- */
console.log('suspensionExtensionMs:');
check('21 days suspended → 21 days of extension', lib.suspensionExtensionMs(T0, T21) === 21 * DAY);
check('resolved before suspended (clock skew) → 0', lib.suspensionExtensionMs(T21, T0) === 0);
check('NaN → 0', lib.suspensionExtensionMs(NaN, T21) === 0);

/* ---- suspend → won → restore + extension ---- */
console.log('restore after won:');
const suspendedRow = {
  licenseId: 'm',
  plan: 'basic',
  planType: null,
  expiresAtMs: null,
  logbook: false,
  logbookExpiresAtMs: null,
};
const ext = lib.suspensionExtensionMs(T0, T21);
const restored = lib.restoredEntitlementUpdate(bornRow, suspendedRow, ext);
check('suspended row is restored', restored !== null);
check(
  'restore brings back premium + planType',
  restored?.plan === 'premium' && restored?.planType === 'one-time',
);
check(
  'restore extends expiresAt by the suspended days (D2)',
  restored?.expiresAt?.getTime() === Y1 + 21 * DAY,
  `got ${restored?.expiresAt}`,
);
check('restore brings the pass logbook back', restored?.logbook === true);
check(
  'a NEW pass bought during the suspension is never clobbered',
  lib.restoredEntitlementUpdate(
    bornRow,
    { ...suspendedRow, plan: 'premium', planType: 'one-time', expiresAtMs: T21 + 365 * DAY },
    ext,
  ) === null,
);
const entryWithStandalone = { ...bornRow, logbookExpiresAtMs: T0 + 90 * DAY };
const restoredStandalone = lib.restoredEntitlementUpdate(
  entryWithStandalone,
  { ...suspendedRow, logbook: true, logbookExpiresAtMs: T0 + 90 * DAY },
  ext,
);
check(
  'standalone logbook clock that survived is restored WITHOUT extension',
  restoredStandalone?.logbookExpiresAt?.getTime() === T0 + 90 * DAY,
);

/* ---- standalone logbook suspension/restore ---- */
console.log('standalone logbook entries:');
const lbEntry = {
  licenseId: 'e',
  plan: 'basic',
  planType: null,
  expiresAtMs: null,
  logbook: true,
  logbookExpiresAtMs: Y1,
};
const lbRestored = lib.restoredEntitlementUpdate(
  lbEntry,
  { ...lbEntry, logbook: false, logbookExpiresAtMs: null },
  ext,
);
check(
  'suspended standalone logbook is restored WITH extension',
  lbRestored?.logbook === true && lbRestored?.logbookExpiresAt?.getTime() === Y1 + 21 * DAY,
);
check(
  'a NEW standalone logbook bought during the suspension is never clobbered',
  lib.restoredEntitlementUpdate(lbEntry, lbEntry, ext) === null,
);
check(
  'entry with nothing to restore → null',
  lib.restoredEntitlementUpdate({ ...lbEntry, logbook: false }, lbEntry, ext) === null,
);

/* ---- close action / idempotency ---- */
console.log('disputeCloseAction:');
check('open + won → restore', lib.disputeCloseAction('open', 'won') === 'restore');
check('open + lost → revoke', lib.disputeCloseAction('open', 'lost') === 'revoke');
check('already won + won replay → noop', lib.disputeCloseAction('won', 'won') === 'noop');
check('already lost + lost replay → noop', lib.disputeCloseAction('lost', 'lost') === 'noop');
check('already won + lost (late flip) → noop', lib.disputeCloseAction('won', 'lost') === 'noop');
check('open + unknown status → noop', lib.disputeCloseAction('open', 'under_review') === 'noop');

/* ---- suspend → lost: the row is already down, revocation is bookkeeping ---- */
console.log('suspend → lost flow:');
check(
  'after suspension the same purchase no longer matches (idempotent)',
  lib.shouldSuspendEntitlement({
    row: { ...bornRow, plan: susp.plan, planType: susp.planType, expiresAtMs: null },
    purchase,
    protectedByOtherPurchase: false,
  }) === false,
);

/* ---- purchase status transitions ---- */
console.log('purchase status transitions:');
check('opened: active → disputed', lib.purchaseStatusOnDisputeOpened('active') === 'disputed');
check('opened: refunded stays refunded', lib.purchaseStatusOnDisputeOpened('refunded') === 'refunded');
check('opened: disputed stays disputed (replay)', lib.purchaseStatusOnDisputeOpened('disputed') === 'disputed');
check('won: disputed → active', lib.purchaseStatusOnDisputeWon('disputed') === 'active');
check('won: cancelled stays cancelled', lib.purchaseStatusOnDisputeWon('cancelled') === 'cancelled');
check('lost: disputed → chargeback_lost', lib.purchaseStatusOnDisputeLost('disputed') === 'chargeback_lost');
check('lost: active → chargeback_lost (no suspension happened)', lib.purchaseStatusOnDisputeLost('active') === 'chargeback_lost');
check('lost: refunded stays refunded', lib.purchaseStatusOnDisputeLost('refunded') === 'refunded');

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll dispute-policy checks passed.');
