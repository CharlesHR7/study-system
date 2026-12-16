/* Aviso ao dono de compra nova (despacho do proprietário, 16/dez/2026:
   "Liga o aviso de compra ao dono") — cada compra concluída no
   hangar101.app tem de avisar o dono por email (Resend, o mesmo helper
   dos leads de handbook), exactamente UMA vez por compra, sem nunca
   poder partir ou atrasar o fulfilment.

   A falha que isto fecha: a venda real do Rafael (Licença E,
   13/dez/2026) passou despercebida porque as compras não avisavam
   ninguém.

   Método, no estilo da casa (dados fabricados, sem base de dados,
   sem Stripe real):
   1. COMPORTAMENTO: o lib REAL src/lib/purchaseNotify.ts é transpilado
      e corre com um mailer stub que regista as chamadas —
      o conteúdo do aviso (comprador, produto legível, plano, montante,
      carimbo, ids Stripe) é verificado campo a campo; um mailer que
      devolve erro e um mailer que LANÇA excepção provam o fail-soft
      (notifyOwnerOfPurchase nunca lança).
   2. FONTE: asserções sobre src/app/api/stripe/webhook/route.ts —
      a chamada ao aviso vive no ramo checkout.session.completed,
      DEPOIS da transacção que concede e grava a Purchase, portada
      pelo sinal purchaseRecorded (aceso dentro da transacção, logo
      após o tx.purchase.upsert), dentro de try/catch; e os dois
      retornos que NÃO podem avisar — payment_status !== 'paid' e o
      duplicado por sessão — ficam ANTES da chamada.
   Run from the repo root:  node scripts/test-purchase-notify.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

// Stub do helper de email (o lib importa-o só como mailer por omissão;
// os testes de comportamento injectam o seu próprio mailer ou usam
// este stub, que regista as chamadas).
fs.writeFileSync(
  '/tmp/contactMail-stub.cjs',
  `'use strict';
const calls = [];
async function sendSiteMessageMail(args) { calls.push(args); return { ok: true }; }
module.exports = { sendSiteMessageMail, calls };
`,
);

const src = fs.readFileSync('src/lib/purchaseNotify.ts', 'utf8');
let out = ts.transpileModule(src, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
out = out.replace(/require\(["']@\/lib\/contactMail["']\)/, 'require("/tmp/contactMail-stub.cjs")');
fs.writeFileSync('/tmp/purchaseNotify.cjs', out);
delete require.cache['/tmp/purchaseNotify.cjs'];
const lib = require('/tmp/purchaseNotify.cjs');
const stub = require('/tmp/contactMail-stub.cjs');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

/* ---- 1. BEHAVIOUR: content of the notification ---- */
console.log('notification content (fabricated purchase — the Rafael shape):');
const input = {
  buyerUsername: 'Rafofo',
  buyerEmail: 'rafaelkbk@gmail.com',
  userId: 'user_fabricated_1',
  productKey: 'e',
  planType: 'monthly',
  amountCents: 1120,
  currency: 'cad',
  purchasedAt: new Date('2026-12-13T00:13:42.663Z'),
  stripeSubscriptionId: 'sub_FABRICATED',
  stripeCheckoutSessionId: 'cs_live_FABRICATED',
};
const { subject, text } = lib.buildPurchaseNotification(input);
check('subject names the product in human terms', subject.includes('AME Licence E — Avionics (Transport Canada)'), subject);
check('subject carries the formatted amount', subject.includes('CAD 11.20'), subject);
check('text names the buyer username', text.includes('Rafofo'));
check('text names the buyer email', text.includes('rafaelkbk@gmail.com'));
check('text names the raw product key for cross-checking', text.includes('(e)'));
check('text labels the plan as a monthly subscription', text.includes('Monthly subscription'));
check('text carries the amount in CAD', text.includes('Amount: CAD 11.20'));
check('text carries the UTC timestamp', text.includes('2026-12-13T00:13:42.663Z'));
check('text carries the Stripe subscription id', text.includes('sub_FABRICATED'));
check('text carries the Stripe checkout session id', text.includes('cs_live_FABRICATED'));
check('text carries the account user id', text.includes('user_fabricated_1'));

/* ---- 2. BEHAVIOUR: names, plans, amounts ---- */
console.log('product names / plan labels / amount formatting:');
check("'m' reads as Licence M", lib.productDisplayName('m').includes('Licence M'));
check("'easa-b1' reads as the Part-66 B1 track", lib.productDisplayName('easa-b1').includes('Category B1'));
check("'anac-gmp' reads as the MMA GMP module", lib.productDisplayName('anac-gmp').includes('GMP'));
check("'fam-atr72' reads as the ATR 72 FAM course", lib.productDisplayName('fam-atr72').includes('ATR 72'));
check("'logbook' reads as the standalone logbook", lib.productDisplayName('logbook').toLowerCase().includes('logbook'));
check('unknown key is never disguised', lib.productDisplayName('brand-new-key') === 'Product (brand-new-key)');
check('one-time label', lib.planTypeLabel('one-time') === 'One-time pass');
check('subscription label (logbook annual)', lib.planTypeLabel('subscription') === 'Annual subscription');
check('amount formats cents to units', lib.formatPurchaseAmount(499, 'cad') === 'CAD 4.99');
check('amount uppercases the currency', lib.formatPurchaseAmount(6120, 'usd') === 'USD 61.20');
check('missing amount degrades to a dash, never NaN', lib.formatPurchaseAmount(null, 'cad') === '—');

/* ---- 3. BEHAVIOUR: send path — once per call, fail-soft ---- */
console.log('send path (stub + injected mailers):');
const sentBefore = stub.calls.length;
const r1 = await lib.notifyOwnerOfPurchase(input);
check('default mailer (stub) reports ok', r1.ok === true);
check('exactly one email per notify call', stub.calls.length === sentBefore + 1);
check('the stub received the built subject', stub.calls[stub.calls.length - 1].subject === subject);
check('reply-to is the buyer', stub.calls[stub.calls.length - 1].replyTo === 'rafaelkbk@gmail.com');

const r2 = await lib.notifyOwnerOfPurchase(input, async () => ({ ok: false, error: 'stub failure' }));
check('mailer failure is reported, not thrown', r2.ok === false && r2.error === 'stub failure');
const r3 = await lib.notifyOwnerOfPurchase(input, async () => {
  throw new Error('mailer exploded');
});
check('a THROWING mailer cannot break the caller (fail-soft)', r3.ok === false && String(r3.error).includes('mailer exploded'));

/* ---- 4. SOURCE: the hook placement in the webhook route ---- */
console.log('route source — hook placement and gating:');
const route = fs.readFileSync('src/app/api/stripe/webhook/route.ts', 'utf8');
const branchStart = route.indexOf("event.type === 'checkout.session.completed'");
const unpaidIdx = route.indexOf("payment_status !== 'paid'", branchStart);
const dupIdx = route.indexOf('duplicate: true', branchStart);
const txIdx = route.indexOf('prisma.$transaction', branchStart);
const purchaseUpsertIdx = route.indexOf('tx.purchase.upsert', branchStart);
const flagIdx = route.indexOf('purchaseRecorded = true', branchStart);
const notifyIdx = route.indexOf('notifyOwnerOfPurchase({', branchStart);
const gateIdx = route.indexOf('if (purchaseRecorded && userId && licence)', branchStart);
check('checkout.session.completed branch found', branchStart >= 0);
check('route imports the notify helper', route.includes("from '@/lib/purchaseNotify'"));
check('unpaid sessions return BEFORE the notification', unpaidIdx > branchStart && unpaidIdx < notifyIdx);
check('per-session duplicate return sits BEFORE the notification', dupIdx > branchStart && dupIdx < notifyIdx);
check('notification runs AFTER the grant transaction', notifyIdx > txIdx);
check('the recorded flag is set inside the transaction, right after the Purchase upsert',
  flagIdx > purchaseUpsertIdx && flagIdx < notifyIdx);
check('notification is gated on the recorded flag', gateIdx > txIdx && gateIdx < notifyIdx);
const notifyBlock = route.slice(gateIdx, gateIdx + 1600);
check('notification block is wrapped in try/catch (fail-soft)', notifyBlock.includes('try {') && notifyBlock.includes('catch (e)'));
check('buyer identity is read defensively (.catch to null)', notifyBlock.includes('.catch(() => null)'));

if (failures > 0) {
  console.log(`\n${failures} FAILURE(S)`);
  process.exit(1);
}
console.log('\nALL PASS');
