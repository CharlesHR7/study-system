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

   BLOCK 1 (CRIT-1 complete, owner-approved 4 Dec 2026) extends this
   suite: the per-session guard above remains as defence in depth,
   and the suite now also proves the full fix —
   3. SOURCE: the processed-events registry claim
      (lib/webhookEventClaim.ts) is called after constructEvent and
      before any branch dispatch; a duplicate claim answers 200; the
      outer catch releases the claim and answers 500; success marks
      the claim done; the checkout grant cycle + the Purchase upsert
      run inside ONE prisma.$transaction with NO Stripe API call
      inside it. (Até 12/dez/2026 esta suite também fixava
      lib/purchaseRules.ts byte-idêntico a main @ b6cc323 — guarda da
      Missão Bloco 1, que não podia tocar nas regras. A fiação
      comercial EASA, aprovada pelo proprietário a 12/dez/2026,
      estende grantTargetsFor ao 'easa-bundle' de propósito: o pin foi
      aposentado e substituído pela verificação semântica da API F17
      abaixo; o comportamento das regras vive em
      scripts/test-purchase-rules.mjs.)
   4. BEHAVIOUR: the REAL claim functions run against an in-memory
      claim store, driving a simulated transactional grant cycle:
      (a) same event twice → duplicate, extended exactly once;
      (b) concurrent claims → exactly one winner (create race AND
      stale-reclaim race); (c) mid-loop failure → transaction rolls
      back (no partial grant, no Purchase), claim released to
      'failed', retry reclaims and grants exactly once (+12, to the
      ms); (c2) Purchase-write failure rolls the grants back too;
      (d) 'processing' younger than 15 min → duplicate, older →
      reclaimed; (e) 'failed' → reclaimed on retry; (f) a genuinely
      new event + session still grants (renewal extends).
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
// Block 1 moved the grant cycle into prisma.$transaction, so the
// grant/purchase writes are looked up on the transaction client
// (tx.*) — the assertions themselves are unchanged.
const firstGrantIdx = route.indexOf('tx.licenseEntitlement.upsert', branchStart);
const purchaseWriteIdx = route.indexOf('tx.purchase.upsert', branchStart);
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

/* ---- 3. SOURCE (Block 1): registry claim, outer catch, atomic grant ---- */
console.log('route source — Block 1 event registry + atomic grant:');
{
  const constructIdx = route.indexOf('constructEvent');
  const claimIdx = route.indexOf('claimWebhookEvent(', constructIdx);
  const dispatchIdx = route.indexOf('processEvent(event, stripe)');
  check('claim call present after constructEvent', constructIdx >= 0 && claimIdx > constructIdx);
  check(
    'claim runs BEFORE the first branch dispatch',
    claimIdx > constructIdx && dispatchIdx > claimIdx,
  );
  const postSegment = route.slice(claimIdx, dispatchIdx);
  check(
    'claim failure is fail-closed: 500 Webhook processing unavailable, no branch runs',
    postSegment.includes("'Webhook processing unavailable'") && postSegment.includes('status: 500'),
  );
  check(
    'duplicate-claim path answers 200 with duplicate flag',
    postSegment.includes('duplicate: true') && postSegment.includes('received: true'),
  );
  const completeIdx = route.indexOf('completeWebhookEventClaim(', dispatchIdx);
  const releaseIdx = route.indexOf('releaseWebhookEventClaim(', dispatchIdx);
  check(
    'successful dispatch completes the claim (done)',
    completeIdx > dispatchIdx && releaseIdx > completeIdx,
  );
  check('outer catch releases the claim', releaseIdx > dispatchIdx);
  check(
    'outer catch answers 500 Webhook processing failed',
    route.slice(releaseIdx, releaseIdx + 500).includes("'Webhook processing failed'"),
  );

  const txIdx = route.indexOf('prisma.$transaction', branchStart);
  const f17Idx = route.indexOf('cancelMonthlyForUpgrade', branchStart);
  const txBlock = txIdx >= 0 ? route.slice(txIdx, f17Idx) : '';
  check('checkout grant section runs inside prisma.$transaction', txIdx > branchStart);
  check(
    'first entitlement grant sits inside the transaction',
    firstGrantIdx > txIdx,
  );
  check('Purchase upsert sits inside the transaction', purchaseWriteIdx > txIdx);
  check(
    'Purchase upsert is NOT fail-soft anymore (old silent catch is gone)',
    !route.includes('histórico nasce depois'),
  );
  check(
    'no Stripe API call inside the transaction block',
    txIdx >= 0 && !/stripe\.(subscriptions|invoices)\.retrieve/.test(txBlock),
  );
  check(
    'invoice retrieve hoisted BEFORE the transaction',
    route.indexOf('stripe.invoices.retrieve', branchStart) > branchStart &&
      route.indexOf('stripe.invoices.retrieve', branchStart) < txIdx,
  );
  check(
    'period-end retrieves hoisted BEFORE the transaction',
    route.indexOf('retrievePeriodEnd(stripe', branchStart) > branchStart &&
      route.indexOf('retrievePeriodEnd(stripe', branchStart) < txIdx,
  );
  check(
    'F17 upgrade cancellation stays AFTER the transaction (fail-soft)',
    f17Idx > purchaseWriteIdx,
  );
}

// purchaseRules.ts: o pin byte-idêntico a main @ b6cc323 foi
// aposentado a 12/dez/2026 (ver o cabeçalho) — a fiação comercial
// EASA estende o ficheiro legitimamente. O que esta suite precisa de
// garantir é que a API F17 que a simulação abaixo exercita continua
// exportada e funcional; o comportamento completo das regras é
// coberto por scripts/test-purchase-rules.mjs.
{
  check(
    'purchaseRules still exports the F17 API the simulation drives',
    ['grantTargetsFor', 'grantOriginFor', 'computeExtendedExpiryMs', 'passDurationMonths'].every(
      (name) => typeof rules[name] === 'function',
    ),
  );
  check(
    'grant cycle maths unchanged for AME (bundle → 5 licences, 12 months)',
    JSON.stringify(rules.grantTargetsFor('bundle')) ===
      JSON.stringify(['m', 'e', 's', 'balloons', 'regs']) &&
      rules.passDurationMonths('bundle') === 12,
  );
}

/* ---- 4. BEHAVIOUR (Block 1): real claim lib + transactional grant ---- */
console.log('simulated registry + transactional grant cycle:');
const claimSrc = fs.readFileSync('src/lib/webhookEventClaim.ts', 'utf8');
const claimOut = ts.transpileModule(claimSrc, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
fs.writeFileSync('/tmp/webhookEventClaim.cjs', claimOut);
const claimLib = require('/tmp/webhookEventClaim.cjs');

// In-memory StripeWebhookEvent store exposing exactly the Prisma
// surface lib/webhookEventClaim uses (create/findUnique/updateMany/
// update), with real unique-violation (P2002) semantics.
function makeClaimDb() {
  const rows = new Map();
  const uniqueErr = () => {
    const e = new Error('Unique constraint failed on stripeEventId');
    e.code = 'P2002';
    return e;
  };
  return {
    rows,
    stripeWebhookEvent: {
      async create({ data }) {
        if (rows.has(data.stripeEventId)) throw uniqueErr();
        const row = {
          id: `row_${rows.size + 1}`,
          completedAt: null,
          createdAt: new Date(data.claimedAt),
          updatedAt: new Date(data.claimedAt),
          ...data,
        };
        rows.set(data.stripeEventId, row);
        return row;
      },
      async findUnique({ where }) {
        return rows.get(where.stripeEventId) ?? null;
      },
      async updateMany({ where, data }) {
        const row = rows.get(where.stripeEventId);
        if (!row) return { count: 0 };
        if (where.status !== undefined && row.status !== where.status) return { count: 0 };
        if (
          where.claimedAt !== undefined &&
          row.claimedAt.getTime() !== where.claimedAt.getTime()
        ) {
          return { count: 0 };
        }
        Object.assign(row, data);
        return { count: 1 };
      },
      async update({ where, data }) {
        const row = rows.get(where.stripeEventId);
        if (!row) {
          const e = new Error('Record to update not found');
          e.code = 'P2025';
          throw e;
        }
        Object.assign(row, data);
        return row;
      },
    },
  };
}

// All-or-nothing grant store: the simulated $transaction — writes
// land on a draft and commit only if the whole cycle resolves.
function makeGrantStore() {
  return {
    entitlements: new Map(), // licenseId -> expiresAtMs
    purchases: new Map(), // sessionId -> row
    async transaction(fn) {
      const draft = {
        entitlements: new Map(this.entitlements),
        purchases: new Map(this.purchases),
      };
      await fn(draft);
      this.entitlements = draft.entitlements;
      this.purchases = draft.purchases;
    },
  };
}

// Replica of the RESTRUCTURED route for a one-time bundle checkout:
// claim → per-session guard → ONE transaction (grant loop for 3
// targets + Purchase upsert) → complete; exception → release + 500.
// failAt: target index whose write fails, or 3 = the Purchase write.
async function deliverEvent(db, store, { eventId, sessionId, nowMs, failAt = -1 }) {
  let claim;
  try {
    claim = await claimLib.claimWebhookEvent(db, eventId, 'checkout.session.completed', nowMs);
  } catch {
    return { status: 500, claimFailed: true };
  }
  if (!claim.claimed) return { status: 200, duplicate: true };
  try {
    if (store.purchases.has(sessionId)) {
      await claimLib.completeWebhookEventClaim(db, eventId);
      return { status: 200, duplicate: true, guard: true };
    }
    await store.transaction(async (draft) => {
      const targets = ['m', 'e', 's'];
      for (let i = 0; i < targets.length; i++) {
        if (i === failAt) throw new Error('simulated mid-loop grant failure');
        const cur = draft.entitlements.has(targets[i]) ? draft.entitlements.get(targets[i]) : null;
        draft.entitlements.set(
          targets[i],
          rules.computeExtendedExpiryMs(
            cur !== null ? { plan: 'premium', planType: 'one-time', expiresAtMs: cur } : null,
            nowMs,
            rules.passDurationMonths('m'),
          ),
        );
      }
      if (failAt === targets.length) throw new Error('simulated Purchase write failure');
      draft.purchases.set(sessionId, { stripeCheckoutSessionId: sessionId });
    });
    await claimLib.completeWebhookEventClaim(db, eventId);
    return { status: 200, granted: true };
  } catch {
    await claimLib.releaseWebhookEventClaim(db, eventId);
    return { status: 500 };
  }
}

// claimDecision — the pure table.
check('claimDecision: no row → process', claimLib.claimDecision(null, T0) === 'process');
check(
  'claimDecision: done → duplicate',
  claimLib.claimDecision({ status: 'done', claimedAtMs: T0 }, T0 + 999_999_999) === 'duplicate',
);
check(
  'claimDecision: failed → reclaim',
  claimLib.claimDecision({ status: 'failed', claimedAtMs: T0 }, T0) === 'reclaim',
);
check(
  'claimDecision: processing fresh → duplicate',
  claimLib.claimDecision({ status: 'processing', claimedAtMs: T0 }, T0 + 60_000) === 'duplicate',
);
check(
  'claimDecision: processing at exactly STALE → duplicate',
  claimLib.claimDecision(
    { status: 'processing', claimedAtMs: T0 },
    T0 + claimLib.WEBHOOK_CLAIM_STALE_MS,
  ) === 'duplicate',
);
check(
  'claimDecision: processing stale → reclaim',
  claimLib.claimDecision(
    { status: 'processing', claimedAtMs: T0 },
    T0 + claimLib.WEBHOOK_CLAIM_STALE_MS + 1,
  ) === 'reclaim',
);
check(
  'WEBHOOK_CLAIM_STALE_MS is 15 minutes',
  claimLib.WEBHOOK_CLAIM_STALE_MS === 15 * 60 * 1000,
);

// (a) Same event delivered twice → duplicate; extended exactly once.
{
  const db = makeClaimDb();
  const store = makeGrantStore();
  const ev = { eventId: 'evt_A', sessionId: 'cs_A', nowMs: T0 };
  const a1 = await deliverEvent(db, store, ev);
  const endAfterFirst = store.entitlements.get('m');
  const a2 = await deliverEvent(db, store, { ...ev, nowMs: T0 + 1_000 });
  check('(a) first delivery grants', a1.granted === true);
  check('(a) claim marked done after success', db.rows.get('evt_A').status === 'done');
  check('(a) second delivery of the SAME event is a duplicate (200)', a2.status === 200 && a2.duplicate === true);
  check(
    '(a) expiry extended EXACTLY once (+12, to the ms)',
    store.entitlements.get('m') === rules.addMonthsMs(T0, 12) &&
      store.entitlements.get('m') === endAfterFirst,
  );
  check('(a) exactly one Purchase recorded', store.purchases.size === 1);

  // (f) A genuinely new event + new session (renewal) still grants.
  const f = await deliverEvent(db, store, {
    eventId: 'evt_F',
    sessionId: 'cs_F',
    nowMs: T0 + 86_400_000,
  });
  check('(f) new event + new session grants normally', f.granted === true);
  check(
    '(f) renewal extends from the current end (+12 more months)',
    store.entitlements.get('m') === rules.addMonthsMs(T0, 24),
    `got ${new Date(store.entitlements.get('m')).toISOString()}`,
  );
  check('(f) two Purchases recorded (one per real session)', store.purchases.size === 2);
}

// (b) Concurrent claims for the same event → exactly one winner,
// both for the create race and for the stale-reclaim race (R3).
{
  const db = makeClaimDb();
  const [c1, c2] = await Promise.all([
    claimLib.claimWebhookEvent(db, 'evt_B', 'checkout.session.completed', T0),
    claimLib.claimWebhookEvent(db, 'evt_B', 'checkout.session.completed', T0),
  ]);
  check(
    '(b) two concurrent claims (create race) → exactly one process',
    [c1, c2].filter((x) => x.claimed).length === 1,
  );

  const db2 = makeClaimDb();
  await claimLib.claimWebhookEvent(db2, 'evt_B2', 'checkout.session.completed', T0);
  const staleNow = T0 + claimLib.WEBHOOK_CLAIM_STALE_MS + 1;
  const [r1, r2] = await Promise.all([
    claimLib.claimWebhookEvent(db2, 'evt_B2', 'checkout.session.completed', staleNow),
    claimLib.claimWebhookEvent(db2, 'evt_B2', 'checkout.session.completed', staleNow),
  ]);
  check(
    '(b) two concurrent stale reclaims → exactly one wins (guarded updateMany)',
    [r1, r2].filter((x) => x.claimed).length === 1,
  );
}

// (c) Mid-loop failure → rollback, claim 'failed', retry grants once.
{
  const db = makeClaimDb();
  const store = makeGrantStore();
  const ev = { eventId: 'evt_C', sessionId: 'cs_C', nowMs: T0, failAt: 1 };
  const c1 = await deliverEvent(db, store, ev);
  check('(c) mid-loop failure answers 500', c1.status === 500);
  check('(c) transaction rolled back: NO partial grant', store.entitlements.size === 0);
  check('(c) transaction rolled back: NO Purchase row', store.purchases.size === 0);
  check('(c) claim released to failed', db.rows.get('evt_C').status === 'failed');
  const retryNow = T0 + 5_000;
  const c2 = await deliverEvent(db, store, { ...ev, failAt: -1, nowMs: retryNow });
  check('(e) failed claim is reclaimed on retry and grants', c2.granted === true);
  check(
    '(c) retry grants exactly once (+12 total, to the ms)',
    store.entitlements.get('m') === rules.addMonthsMs(retryNow, 12),
    `got ${new Date(store.entitlements.get('m')).toISOString()}`,
  );
  check('(c) all 3 targets granted by the retry', store.entitlements.size === 3);
  check('(c) exactly one Purchase after the retry', store.purchases.size === 1);
}

// (c2) Purchase-write failure (the old R2) rolls the grants back too.
{
  const db = makeClaimDb();
  const store = makeGrantStore();
  const ev = { eventId: 'evt_C2', sessionId: 'cs_C2', nowMs: T0, failAt: 3 };
  const r1 = await deliverEvent(db, store, ev);
  check('(c2) Purchase write failure answers 500', r1.status === 500);
  check('(c2) grants rolled back with the Purchase write', store.entitlements.size === 0);
  const r2 = await deliverEvent(db, store, { ...ev, failAt: -1, nowMs: T0 + 2_000 });
  check(
    '(c2) retry grants exactly once',
    r2.granted === true && store.entitlements.get('m') === rules.addMonthsMs(T0 + 2_000, 12),
  );
}

// (d) A 'processing' claim: fresh blocks, stale is reclaimed.
{
  const db = makeClaimDb();
  const first = await claimLib.claimWebhookEvent(db, 'evt_D', 'checkout.session.completed', T0);
  const fresh = await claimLib.claimWebhookEvent(db, 'evt_D', 'checkout.session.completed', T0 + 60_000);
  check('(d) first claim wins', first.claimed === true);
  check('(d) processing claim younger than 15 min → duplicate', fresh.claimed === false);
  const stale = await claimLib.claimWebhookEvent(
    db,
    'evt_D',
    'checkout.session.completed',
    T0 + claimLib.WEBHOOK_CLAIM_STALE_MS + 1,
  );
  check('(d) processing claim older than 15 min → reclaimed', stale.claimed === true);
}

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll CRIT-1 containment + Block 1 checks passed.');
