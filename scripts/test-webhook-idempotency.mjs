/* CRIT-1 containment (Block 0, owner-approved 4 Dec 2026) — the Stripe
   webhook's checkout.session.completed branch must grant/extend
   EXACTLY ONCE per checkout session, however many times Stripe
   redelivers the event.

   The containment is a minimal per-session guard in
   src/app/api/stripe/webhook/route.ts: BEFORE any grant work, look up
   the Purchase by stripeCheckoutSessionId (@unique); if one exists,
   skip the grant cycle and still answer 200. (The full
   processed-events registry is Block 1 — NOT this test's scope.)

   Method, in the house style (fabricated data only, no database, no
   real Stripe events):
   1. SOURCE assertions tie the guard to the real route file: the
      findUnique on stripeCheckoutSessionId sits inside the
      checkout.session.completed branch, BEFORE the first
      LicenseEntitlement upsert and BEFORE the Purchase upsert that
      records the session, and the duplicate path returns 200.
   2. BEHAVIOUR simulation: an in-memory replica of the branch's grant
      cycle (guard → computeExtendedExpiryMs from the REAL
      src/lib/purchaseRules.ts → entitlement upsert → Purchase record)
      receives the same fabricated checkout.session.completed payload
      twice; the entitlement expiry must be identical after the 1st
      and 2nd delivery (extended exactly once, to the millisecond).
      A control run WITHOUT the guard reproduces the original defect
      (+12 months per redelivery), proving the simulation is faithful.
      A second, NEW session id (a genuine renewal) must still extend —
      the guard never blocks a real new purchase.
   Run from the repo root:  node scripts/test-webhook-idempotency.mjs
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
const rules = require('/tmp/purchaseRules.cjs');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

/* ---- 1. SOURCE: the guard is really in the route, in the right place ---- */
console.log('route source — per-session guard placement:');
const route = fs.readFileSync('src/app/api/stripe/webhook/route.ts', 'utf8');
const branchStart = route.indexOf("event.type === 'checkout.session.completed'");
const guardIdx = route.indexOf('prisma.purchase.findUnique', branchStart);
const guardFieldIdx = route.indexOf('stripeCheckoutSessionId: s.id', guardIdx);
const firstGrantIdx = route.indexOf('prisma.licenseEntitlement.upsert', branchStart);
const purchaseWriteIdx = route.indexOf('prisma.purchase.upsert', branchStart);
check('checkout.session.completed branch found', branchStart >= 0);
check('guard looks up Purchase by stripeCheckoutSessionId', guardIdx > branchStart && guardFieldIdx > guardIdx);
check('guard runs BEFORE the first entitlement grant', guardIdx > branchStart && guardIdx < firstGrantIdx);
check('guard runs BEFORE the Purchase upsert that records the session', guardIdx < purchaseWriteIdx);
check('duplicate path answers 200 with duplicate flag', route.slice(guardIdx, guardIdx + 900).includes('duplicate: true'));

/* ---- 2. BEHAVIOUR: same payload twice → grant/extend exactly once ---- */
console.log('simulated branch — duplicate delivery:');
const T0 = Date.UTC(2026, 11, 4, 12, 0, 0);

// Fabricated checkout.session.completed payload (one-time pass, licence M).
const payload = {
  id: 'cs_test_FABRICATED_001',
  payment_status: 'paid',
  metadata: { userId: 'user_fabricated', licence: 'm', planType: 'one-time' },
  amount_total: 9840,
  currency: 'cad',
};

// In-memory replica of the branch's one-time grant cycle for one
// licence target, with a switchable guard (the route's containment).
function makeStore() {
  return { purchases: new Map(), entitlement: null };
}
function deliver(store, session, nowMs, { guard }) {
  if (session.payment_status !== 'paid') return { granted: false };
  // THE GUARD (route.ts, Block 0): a Purchase already recorded for
  // this checkout session id ⇒ duplicate delivery ⇒ skip everything.
  if (guard && store.purchases.has(session.id)) {
    return { granted: false, duplicate: true };
  }
  const licence = session.metadata.licence;
  const extendedMs = rules.computeExtendedExpiryMs(
    store.entitlement
      ? {
          plan: store.entitlement.plan,
          planType: store.entitlement.planType,
          expiresAtMs: store.entitlement.expiresAtMs,
        }
      : null,
    nowMs,
    rules.passDurationMonths(licence),
  );
  store.entitlement = {
    plan: 'premium',
    planType: 'one-time',
    expiresAtMs: extendedMs,
  };
  // The branch records the Purchase at the END (upsert by session id).
  store.purchases.set(session.id, { stripeCheckoutSessionId: session.id });
  return { granted: true };
}

const expectedFirstEnd = rules.addMonthsMs(T0, 12);

// Control: WITHOUT the guard the defect reproduces — the second
// delivery of the same session extends a second time (+24 months).
{
  const store = makeStore();
  deliver(store, payload, T0, { guard: false });
  deliver(store, payload, T0, { guard: false });
  check(
    'control (no guard): redelivery extends twice — defect reproduced',
    store.entitlement.expiresAtMs === rules.addMonthsMs(T0, 24),
    `got ${new Date(store.entitlement.expiresAtMs).toISOString()}`,
  );
}

// With the guard: exactly one grant; expiry identical to the ms.
{
  const store = makeStore();
  const r1 = deliver(store, payload, T0, { guard: true });
  const endAfterFirst = store.entitlement.expiresAtMs;
  const r2 = deliver(store, payload, T0, { guard: true });
  const r3 = deliver(store, payload, T0, { guard: true });
  check('first delivery grants', r1.granted === true);
  check('first delivery ends at purchase + 12 months', endAfterFirst === expectedFirstEnd);
  check('second delivery is flagged duplicate and grants nothing', r2.granted === false && r2.duplicate === true);
  check('third delivery also duplicate', r3.granted === false && r3.duplicate === true);
  check(
    'expiry after redeliveries is UNCHANGED to the millisecond',
    store.entitlement.expiresAtMs === endAfterFirst,
    `got ${new Date(store.entitlement.expiresAtMs).toISOString()}`,
  );
  check('exactly one Purchase recorded for the session', store.purchases.size === 1);

  // A genuine renewal is a NEW checkout session: it must still extend
  // from the current end (owner rule, 3 Dec 2026 — renewal adds time).
  const renewal = { ...payload, id: 'cs_test_FABRICATED_002' };
  const r4 = deliver(store, renewal, T0, { guard: true });
  check('new session (genuine renewal) still grants', r4.granted === true);
  check(
    'renewal extends from the current end (+12 more months)',
    store.entitlement.expiresAtMs === rules.addMonthsMs(T0, 24),
    `got ${new Date(store.entitlement.expiresAtMs).toISOString()}`,
  );
  check('two Purchases recorded (one per real session)', store.purchases.size === 2);
}

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll CRIT-1 containment checks passed.');
