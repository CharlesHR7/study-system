/* Correcção 05-QUI-04 (Agente 05, 17/dez/2026; autorizada pelo
   proprietário às 12:31 CST) — o ramo `else` dos dois resolvedores de
   entitlements (src/lib/serverAuth.ts getUserAccess e
   src/app/api/me/student/route.ts) devolvia `plan: r.plan` cru, sem
   verificar expiresAt, para qualquer licenseId desconhecido. Foi
   exactamente assim que o achado P2 do EASA (12/dez) aconteceu: um
   prefixo novo no checkout antes de o resolvedor o conhecer ficaria
   premium para sempre. A correcção aplica effectiveEntitlement
   também no ramo final (fail-closed).
   Este teste: (1) corre effectiveEntitlement — a função que o ramo
   final agora aplica — sobre linhas de ID desconhecido vencidas,
   válidas e sem relógio; (2) guardas estáticas de que os dois
   resolvedores aplicam a régua no ramo final e já não devolvem o
   plano cru em sítio nenhum; (3) os ramos dos produtos vivos
   (licenças + fam-/faa-/anac-/easa-) continuam intactos.
   Run from the repo root:  node scripts/test-entitlement-else-branch.mjs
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

const P = load('src/lib/planEntitlements.ts', '/tmp/planEntitlementsElse.cjs');
const { effectiveEntitlement, experienceForPlan } = P;

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

const NOW = new Date('2026-12-17T12:31:00Z');
const PAST = new Date('2026-12-01T00:00:00Z');
const FUTURE = new Date('2027-12-01T00:00:00Z');

// --- (1) ID desconhecido no ramo final: a régua geral decide ---------
// Linha de um produto futuro ('xyz-…') com o relógio VENCIDO: antes da
// correcção o ramo else devolvia premium para sempre; agora resolve
// para NENHUM entitlement pago (basic, logbook fechado).
{
  const eff = effectiveEntitlement(
    { plan: 'premium', logbook: true, expiresAt: PAST, logbookExpiresAt: null },
    NOW,
  );
  check('desconhecido vencido → plan basic', eff.plan === 'basic', JSON.stringify(eff));
  check('desconhecido vencido → logbook fechado', eff.logbook === false);
  check('desconhecido vencido → expired=true', eff.expired === true);
}
{
  const eff = effectiveEntitlement(
    { plan: 'standard', logbook: false, expiresAt: PAST, logbookExpiresAt: null },
    NOW,
  );
  check('desconhecido standard vencido → basic', eff.plan === 'basic' && eff.expired === true);
}
// Linha desconhecida VÁLIDA (relógio no futuro): resolve como antes.
{
  const eff = effectiveEntitlement(
    { plan: 'premium', logbook: true, expiresAt: FUTURE, logbookExpiresAt: null },
    NOW,
  );
  check('desconhecido válido → premium mantido', eff.plan === 'premium' && eff.expired === false);
  check('desconhecido válido → logbook mantido', eff.logbook === true);
}
// Linha desconhecida SEM relógio (null): nunca expira — concessões
// manuais/legadas por desenho, igual às licenças conhecidas.
{
  const eff = effectiveEntitlement(
    { plan: 'premium', logbook: true, expiresAt: null, logbookExpiresAt: null },
    NOW,
  );
  check('desconhecido sem relógio → premium mantido', eff.plan === 'premium' && eff.expired === false);
}
// Logbook avulso com relógio próprio válido sobrevive ao passe vencido
// (a régua do logbook é a mesma em todos os ramos).
{
  const eff = effectiveEntitlement(
    { plan: 'premium', logbook: true, expiresAt: PAST, logbookExpiresAt: FUTURE },
    NOW,
  );
  check('passe vencido + relógio do logbook válido → logbook aberto', eff.logbook === true);
  check('passe vencido + relógio do logbook válido → plan basic', eff.plan === 'basic');
}
// Os limites emitidos pela rota /api/me/student no ramo final vêm do
// mapeamento central sobre o plano EFETIVO: vencido → limites basic.
{
  const eff = effectiveEntitlement(
    { plan: 'premium', logbook: true, expiresAt: PAST, logbookExpiresAt: null },
    NOW,
  );
  const exp = experienceForPlan(eff.plan);
  check(
    'vencido → limites basic (daily_limit/cooldown/weekly_limit)',
    exp.flashcards === 'daily_limit' && exp.practice === 'cooldown' && exp.test === 'weekly_limit',
    JSON.stringify(exp),
  );
}

// --- (2)+(3) Guardas estáticas dos dois resolvedores ------------------
for (const rel of ['src/lib/serverAuth.ts', 'src/app/api/me/student/route.ts']) {
  const src = fs.readFileSync(rel, 'utf8');
  check(`${rel}: nenhum 'plan: r.plan' cru resta`, !src.includes('plan: r.plan'));
  check(`${rel}: nenhum limite cru resta`, !src.includes('flashcards: r.flashcards'));
  const calls = (src.match(/const eff = effectiveEntitlement\(r\);/g) || []).length;
  check(
    `${rel}: effectiveEntitlement aplicado nos 6 ramos (5 produtos + final)`,
    calls === 6,
    `encontrados ${calls}`,
  );
  for (const branch of ["startsWith('fam-')", "startsWith('faa-')", "startsWith('anac-')", "startsWith('easa-')"]) {
    check(`${rel}: ramo ${branch} intacto`, src.includes(branch));
  }
  // O ramo final (depois do ramo easa-) aplica a régua: localizar o
  // marcador da correcção e confirmar effectiveEntitlement logo a seguir.
  const marker = src.indexOf('05-QUI-04');
  check(`${rel}: marcador 05-QUI-04 presente`, marker !== -1);
  if (marker !== -1) {
    const after = src.slice(marker, marker + 1600);
    check(`${rel}: ramo final aplica effectiveEntitlement`, after.includes('effectiveEntitlement(r)'));
  }
}

// Produtos vivos resolvem como antes (a função partilhada não mudou):
{
  const live = effectiveEntitlement(
    { plan: 'premium', logbook: true, expiresAt: FUTURE, logbookExpiresAt: null },
    NOW,
  );
  check('produto vivo válido (ex.: easa-b1) → premium', live.plan === 'premium');
  const liveExpired = effectiveEntitlement(
    { plan: 'premium', logbook: true, expiresAt: PAST, logbookExpiresAt: null },
    NOW,
  );
  check('produto vivo vencido → basic (régua de 12/dez mantida)', liveExpired.plan === 'basic');
}

if (failures) {
  console.log(`\n${failures} FALHA(S)`);
  process.exit(1);
}
console.log('\nALL OK — 05-QUI-04: ramo final dos resolvedores fail-closed');
