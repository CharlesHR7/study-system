/* Regression guard (12/dez/2026, caso Cleiton): uma conta registada sem
   a linha LicenseEntitlement de uma licença (conta antiga, licença
   criada depois do registo) tem de ver o nível basic (desde
   21/dez/2026: caps 0/0/0 — explorar é grátis, estudar é do passe;
   logbook fechado) — nunca "sem acesso / não aparece a versão
   gratuita". O modelo publicado é "toda a licença começa no basic".
   Source-level guard (as rotas precisam de sessão + BD para correr).
   Run from the repo root:  node scripts/test-basic-missing-row.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

const plan = fs.readFileSync('src/lib/planEntitlements.ts', 'utf8');
const serverAuth = fs.readFileSync('src/lib/serverAuth.ts', 'utf8');
const student = fs.readFileSync('src/app/api/me/student/route.ts', 'utf8');
const client = fs.readFileSync('src/lib/entitlementsClient.ts', 'utf8');

const IDS = [
  'm', 'e', 's', 'balloons', 'regs',
  'faa-general', 'faa-airframe', 'faa-powerplant',
  'anac-basico', 'anac-cel', 'anac-gmp', 'anac-avi',
  // EASA One (estrutura, 12/dez/2026): o modelo basic-por-omissão
  // cobre também as quatro trilhas Part-66 desde o primeiro dia.
  'easa-a', 'easa-b1', 'easa-b2', 'easa-b3',
];
check('ALL_LICENCE_IDS lists the 16 licences', IDS.every((id) => plan.includes(`'${id}'`)) && /export const ALL_LICENCE_IDS/.test(plan));
check('basic caps are 0/0/0 (sem prática grátis desde 21/dez/2026)', /flashcardsPerDay: 0, practicePerDay: 0, testsPerWeek: 0/.test(plan));

check('getUserAccess synthesizes basic for missing rows', /for \(const lic of ALL_LICENCE_IDS\) \{[\s\S]*?licenseEntitlements\[lic\] = \{ plan: 'basic', logbook: false \};/.test(serverAuth));
check('server canAccessModule defaults missing known licence to basic', /ALL_LICENCE_IDS as readonly string\[\]\)\.includes\(licenseId\)[\s\S]*?\{ plan: 'basic', logbook: false \}/.test(serverAuth));
check("server logbook page/entries open on basic (owner correction 12/dez/2026)", /if \(moduleId === 'logbook'\) return true;/.test(serverAuth));
check("server logbook FEATURES still require the logbook flag", /export function canUseLogbookFeatures[\s\S]*?\.logbook/.test(serverAuth));

check('/api/me/student synthesizes basic experience for missing rows', /for \(const lic of ALL_LICENCE_IDS\) \{[\s\S]*?plan: 'basic',[\s\S]*?logbook: false,/.test(student));
check('old "do NOT auto-grant" rule is gone', !/do NOT auto-grant/.test(student));

check('client canAccessModuleFromState defaults missing known licence to basic', /LICENCE_PASS_IDS as readonly string\[\]\)\.includes\(licenseId\)[\s\S]*?defaultLicenseExperience\('basic'\)/.test(client));
check("client logbook page/entries open on basic (owner correction 12/dez/2026)", /if \(moduleId === 'logbook'\) return true;/.test(client));
check("client logbook FEATURES still require the logbook flag", /export function hasLogbookFeaturesFromState[\s\S]*?\.logbook/.test(client));
check('getLicenseExperience returns basic for missing known licence', /getLicenseExperience[\s\S]*?defaultLicenseExperience\('basic'\)/.test(client));

// Premium must still come only from a real row / override / grant:
// none of the synthesized defaults may mention premium.
for (const [name, src] of [['serverAuth', serverAuth], ['student', student], ['client', client]]) {
  const synth = src.match(/linha ausente[\s\S]{0,600}/i)?.[0] ?? '';
  check(`${name}: synthesized default grants no premium`, !/plan: 'premium'/.test(synth));
}

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll basic-missing-row checks passed.');
