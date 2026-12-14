/* Trial gratuito de 7 dias (aprovação do dono, 14/dez/2026; parecer
   auditoria/parecer-trial-7-dias-2026-12-14.md) — tests for the pure
   trial rules (src/lib/trialRules.ts) with FABRICATED data only (no
   real Stripe objects, no database), plus source guards that keep
   the wiring honest.
   Run from the repo root:  node scripts/test-trial-rules.mjs

   The rules under test:
   1. The trial lasts exactly 7 days.
   2. Eligibility = EXACTLY the products that have a monthly price
      (the keys of LICENCE_MONTHLY_PRICE_ENV in src/lib/stripe.ts) —
      the test extracts the real keys from the source and fails if
      the two sets drift apart. One-time-only products (single FAA
      exams, single ANAC modules, every FAM course), the standalone
      logbook (annual subscription, not a monthly plan) and unknown
      products are NOT eligible.
   3. shouldOfferTrial: only plan 'monthly' + eligible product +
      account that has never used its trial. A used trial is never
      offered again (one per ACCOUNT, not per product); a one-time
      checkout never carries a trial.
   4. Founder price: trials started before 1 Jun 2027 UTC keep the
      founding price; trials started on/after it do not.
   5. Source guards: the checkout route must set trial_period_days
      and payment_method_collection 'if_required' (no card at entry);
      the webhook must verify a subscription is really 'trialing'
      before granting on a 'no_payment_required' session; the Terms
      must carry the trial paragraph (tmS4P5) in all 4 languages.
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const src = fs.readFileSync('src/lib/trialRules.ts', 'utf8');
const out = ts.transpileModule(src, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
fs.writeFileSync('/tmp/trialRules.cjs', out);
const lib = require('/tmp/trialRules.cjs');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

const DAY = 24 * 3600 * 1000;

// 1. Duration
check('trial lasts exactly 7 days', lib.TRIAL_PERIOD_DAYS === 7);
const T0 = Date.UTC(2026, 11, 14, 12, 0, 0);
check('trialEndMs = start + 7 days', lib.trialEndMs(T0) === T0 + 7 * DAY);

// 2. Eligibility mirrors the monthly price map, exactly
const stripeSrc = fs.readFileSync('src/lib/stripe.ts', 'utf8');
const mapBlock = stripeSrc.match(/LICENCE_MONTHLY_PRICE_ENV[^=]*=\s*\{([\s\S]*?)\n\};/);
check('monthly price map found in stripe.ts', !!mapBlock);
const monthlyKeys = mapBlock
  ? [...mapBlock[1].matchAll(/^\s*(?:'([^']+)'|(\w+)):/gm)].map((m) => m[1] ?? m[2]).sort()
  : [];
const eligible = [...lib.TRIAL_ELIGIBLE_PRODUCTS].sort();
check(
  'eligible set == monthly price map keys',
  JSON.stringify(eligible) === JSON.stringify(monthlyKeys),
  `eligible=${eligible} monthly=${monthlyKeys}`,
);
for (const p of ['m', 'e', 's', 'balloons', 'regs', 'bundle', 'faa-bundle', 'anac-bundle', 'easa-a', 'easa-b1', 'easa-b2', 'easa-b3', 'easa-bundle']) {
  check(`eligible: ${p}`, lib.isTrialEligibleProduct(p) === true);
}
for (const p of ['logbook', 'fam-a220', 'fam-atr72', 'faa-general', 'faa-airframe', 'anac-basico', 'anac-cel', 'hf1', '', 'unknown']) {
  check(`NOT eligible: ${p || '(empty)'}`, lib.isTrialEligibleProduct(p) === false);
}
check('NOT eligible: null/undefined', lib.isTrialEligibleProduct(null) === false && lib.isTrialEligibleProduct(undefined) === false);

// 3. Offer decision
check('offer: monthly + eligible + never used', lib.shouldOfferTrial({ plan: 'monthly', licence: 'easa-b1', hasUsedTrial: false }) === true);
check('no offer: trial already used (one per account)', lib.shouldOfferTrial({ plan: 'monthly', licence: 'm', hasUsedTrial: true }) === false);
check('no offer: one-time plan', lib.shouldOfferTrial({ plan: 'one-time', licence: 'm', hasUsedTrial: false }) === false);
check('no offer: subscription planType (logbook path)', lib.shouldOfferTrial({ plan: 'subscription', licence: 'bundle', hasUsedTrial: false }) === false);
check('no offer: monthly on ineligible product', lib.shouldOfferTrial({ plan: 'monthly', licence: 'fam-a220', hasUsedTrial: false }) === false);
check('no offer: missing plan', lib.shouldOfferTrial({ plan: undefined, licence: 'm', hasUsedTrial: false }) === false);

// 4. Founder-price cutoff
check('founder kept: 31 May 2027 23:59 UTC', lib.trialKeepsFounderPrice(Date.UTC(2027, 4, 31, 23, 59)) === true);
check('founder kept: trial started in 2026', lib.trialKeepsFounderPrice(T0) === true);
check('founder NOT kept: 1 Jun 2027 00:00 UTC', lib.trialKeepsFounderPrice(Date.UTC(2027, 5, 1)) === false);
check('founder NOT kept: NaN', lib.trialKeepsFounderPrice(NaN) === false);

// 5. Source guards on the wiring
const checkoutSrc = fs.readFileSync('src/app/api/checkout/route.ts', 'utf8');
check('checkout sets trial_period_days from the rules module', /trial_period_days:\s*TRIAL_PERIOD_DAYS/.test(checkoutSrc));
check("checkout uses payment_method_collection 'if_required' for trials", /payment_method_collection:\s*'if_required'/.test(checkoutSrc));
check('checkout reads TrialRedemption before offering', /trialRedemption\.findUnique/.test(checkoutSrc));

const webhookSrc = fs.readFileSync('src/app/api/stripe/webhook/route.ts', 'utf8');
check("webhook verifies subscription status 'trialing'", /trialSub\.status !== 'trialing'/.test(webhookSrc));
check('webhook records the redemption (upsert, first use wins)', /trialRedemption\.upsert/.test(webhookSrc));

const i18nSrc = fs.readFileSync('src/lib/i18n.tsx', 'utf8');
const termsCount = (i18nSrc.match(/tmS4P5:/g) || []).length;
check('Terms trial paragraph present in all 4 languages', termsCount === 4, `found ${termsCount}`);
const termsPageSrc = fs.readFileSync('src/app/terms/page.tsx', 'utf8');
check('Terms page renders tmS4P5', /<T k="tmS4P5" \/>/.test(termsPageSrc));

const schemaSrc = fs.readFileSync('prisma/schema.prisma', 'utf8');
check('schema has TrialRedemption with unique userId', /model TrialRedemption \{[^}]*userId\s+String\s+@unique/.test(schemaSrc));

console.log(failures === 0 ? '\nALL PASS' : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
