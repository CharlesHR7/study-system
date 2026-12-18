/* Correcção 09-SEX-01 (Agente 09, 18/dez/2026; decisão do
   proprietário no mesmo dia: "É lacuna — corrige com guarda no
   servidor") — o logbook avulso ficava fora das guardas F17 do
   checkout e não tinha guarda equivalente: quem já tinha a
   assinatura anual activa, ou o logbook incluído num passe vigente,
   podia comprar outra vez e ficar com uma segunda subscrição pelo
   mesmo acesso (cobrança dupla). A correcção: /api/checkout recusa
   a compra do logbook (409 LOGBOOK_ALREADY_ACTIVE) quando
   hasActiveLogbook — a régua pura em lib/planEntitlements, a mesma
   de effectiveEntitlement — diz que o acesso já está activo.
   Acesso vencido NÃO bloqueia: comprar depois de expirar é
   renovação legítima.
   Este teste: (1) exercita hasActiveLogbook sobre linhas fabricadas
   (activo avulso, incluído em passe, sem relógio, vencido, ausente);
   (2) guardas estáticas de que a rota aplica a guarda no servidor
   antes de criar a sessão Stripe e de que o ramo F17 continua
   intacto para os outros produtos.
   Run from the repo root:  node scripts/test-logbook-duplicate-guard.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

function load(rel, out) {
  const src = fs.readFileSync(rel, 'utf8');
  const js = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  fs.writeFileSync(out, js);
  return require(out);
}

const P = load('src/lib/planEntitlements.ts', '/tmp/planEntitlementsLogbookGuard.cjs');
const { hasActiveLogbook } = P;

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

const NOW = new Date('2026-12-18T12:00:00Z');
const PAST = new Date('2026-12-01T00:00:00Z');
const FUTURE = new Date('2027-12-01T00:00:00Z');

// --- (1) A régua pura: activo recusa, vencido/ausente passa ----------
// Assinatura avulsa vigente (relógio próprio no futuro) → activo.
check(
  'avulso vigente → activo (recusa duplicado)',
  hasActiveLogbook(
    [{ plan: 'basic', logbook: true, expiresAt: null, logbookExpiresAt: FUTURE }],
    NOW,
  ) === true,
);
// Logbook incluído num passe premium vigente → activo.
check(
  'incluído em passe vigente → activo (recusa duplicado)',
  hasActiveLogbook(
    [{ plan: 'premium', logbook: true, expiresAt: FUTURE, logbookExpiresAt: null }],
    NOW,
  ) === true,
);
// Concessão sem relógio (manual/legada) → activo, nunca expira.
check(
  'sem relógio → activo (recusa duplicado)',
  hasActiveLogbook(
    [{ plan: 'premium', logbook: true, expiresAt: null, logbookExpiresAt: null }],
    NOW,
  ) === true,
);
// Avulso VENCIDO → inactivo: recompra é renovação legítima, passa.
check(
  'avulso vencido → inactivo (renovação passa)',
  hasActiveLogbook(
    [{ plan: 'basic', logbook: true, expiresAt: null, logbookExpiresAt: PAST }],
    NOW,
  ) === false,
);
// Passe vencido com logbook incluído (sem relógio próprio) → inactivo.
check(
  'passe vencido → inactivo (renovação passa)',
  hasActiveLogbook(
    [{ plan: 'premium', logbook: true, expiresAt: PAST, logbookExpiresAt: null }],
    NOW,
  ) === false,
);
// Sem entitlement nenhum / só linhas basic sem logbook → inactivo.
check('sem linhas → inactivo (compra passa)', hasActiveLogbook([], NOW) === false);
check(
  'só basic sem logbook → inactivo (compra passa)',
  hasActiveLogbook(
    [
      { plan: 'basic', logbook: false, expiresAt: null, logbookExpiresAt: null },
      { plan: 'standard', logbook: false, expiresAt: FUTURE, logbookExpiresAt: null },
    ],
    NOW,
  ) === false,
);
// Mistura realista: 16 linhas basic + uma avulsa vigente → activo;
// a mesma mistura com a avulsa vencida → inactivo.
const basics = Array.from({ length: 16 }, () => ({
  plan: 'basic',
  logbook: false,
  expiresAt: null,
  logbookExpiresAt: null,
}));
check(
  'mistura com avulso vigente → activo',
  hasActiveLogbook(
    [...basics, { plan: 'basic', logbook: true, expiresAt: null, logbookExpiresAt: FUTURE }],
    NOW,
  ) === true,
);
check(
  'mistura com avulso vencido → inactivo',
  hasActiveLogbook(
    [...basics, { plan: 'basic', logbook: true, expiresAt: null, logbookExpiresAt: PAST }],
    NOW,
  ) === false,
);

// --- (2) Guardas estáticas: a rota aplica no servidor ----------------
const route = fs.readFileSync('src/app/api/checkout/route.ts', 'utf8');
check('rota: marcador 09-SEX-01 presente', route.includes('09-SEX-01'));
check(
  'rota: guarda do logbook chama resolveLogbookAlreadyActive',
  route.includes('resolveLogbookAlreadyActive(userId)'),
);
check('rota: recusa com código LOGBOOK_ALREADY_ACTIVE', route.includes("'LOGBOOK_ALREADY_ACTIVE'"));
const guardAt = route.indexOf('LOGBOOK_ALREADY_ACTIVE');
const sessionAt = route.indexOf('stripe.checkout.sessions.create');
check(
  'rota: guarda ANTES de criar a sessão Stripe (não cobra)',
  guardAt !== -1 && sessionAt !== -1 && guardAt < sessionAt,
);
check(
  'rota: ramo F17 dos outros produtos intacto',
  route.includes('MONTHLY_BLOCKED_BY_PASS') && route.includes('MONTHLY_ALREADY_ACTIVE'),
);

const server = fs.readFileSync('src/lib/upgradeServer.ts', 'utf8');
check(
  'upgradeServer: resolveLogbookAlreadyActive lê todas as linhas e aplica hasActiveLogbook',
  server.includes('export async function resolveLogbookAlreadyActive') &&
    server.includes('hasActiveLogbook(rows)'),
);

if (failures) {
  console.log(`\n${failures} FALHA(S)`);
  process.exit(1);
}
console.log('\nALL OK — 09-SEX-01: guarda anti-duplicado do logbook no servidor');
