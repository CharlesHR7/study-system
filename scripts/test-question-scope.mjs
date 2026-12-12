/* Mission 4 · F6 — tests for the pure question-scope mapping
   (src/lib/questionScope.ts) used by /api/question-by-id.
   The bug: files under data/faa-* and data/anac-* mapped to scope
   null, so the route fell back to the admin/reviewer override and
   legitimate FAA/ANAC buyers received 403.
   Run from the repo root:  node scripts/test-question-scope.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const src = fs.readFileSync('src/lib/questionScope.ts', 'utf8');
const out = ts.transpileModule(src, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
fs.writeFileSync('/tmp/questionScope.cjs', out);
const lib = require('/tmp/questionScope.cjs');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}
const lic = (rel) => lib.scopeForRel(rel)?.moduleKey;

console.log('FAA files map to their licence .core scope (was: null → 403):');
check('faa-general → faa-general.core', lic('faa-general/01_regulations.json') === 'faa-general.core');
check('faa-airframe → faa-airframe.core', lic('faa-airframe/02_systems.json') === 'faa-airframe.core');
check('faa-powerplant → faa-powerplant.core', lic('faa-powerplant/03_recip.json') === 'faa-powerplant.core');

console.log('ANAC files map to their licence .core scope (was: null → 403):');
check('anac-basico → anac-basico.core', lic('anac-basico/01_matematica.json') === 'anac-basico.core');
check('anac-cel → anac-cel.core', lic('anac-cel/01_estruturas.json') === 'anac-cel.core');
check('anac-gmp → anac-gmp.core', lic('anac-gmp/01_motores.json') === 'anac-gmp.core');
check('anac-avi → anac-avi.core', lic('anac-avi/03_eletronica_digital.json') === 'anac-avi.core');

console.log('pre-existing mappings unchanged:');
check('m → m.core', lic('m/airframe.json') === 'm.core');
check('e → e.core', lic('e/avionics.json') === 'e.core');
check('s → s.core', lic('s/structures.json') === 's.core');
check('regs → regs.core', lic('regs/CARs.json') === 'regs.core');
check('bregs → balloons.core', lic('bregs/CARs.json') === 'balloons.core');
const fam = lib.scopeForRel('fam/a220/module-07/questions.json');
check('fam/a220/module-07 → fam scope slug+module', fam?.kind === 'fam' && fam.courseSlug === 'a220' && fam.module === 7, JSON.stringify(fam));

console.log('unknown families stay unmapped (override-only, as before):');
check('easa-* → null', lib.scopeForRel('easa-m01/questions.json') === null);
check('compass-sheets → null', lib.scopeForRel('compass-sheets/A01.json') === null);
check('faa-unknown part → null', lib.scopeForRel('faa-rotorcraft/x.json') === null);
check('anac-unknown part → null', lib.scopeForRel('anac-heli/x.json') === null);

// EASA One (estrutura, 12/dez/2026): os ficheiros das trilhas Part-66
// mapeiam para o âmbito da própria licença, como FAA/ANAC.
check('easa-a → easa-a.core', lic('easa-a/m1/01_aritmetica.json') === 'easa-a.core');
check('easa-b1 → easa-b1.core', lic('easa-b1/m7/01_praticas.json') === 'easa-b1.core');
check('easa-b2 → easa-b2.core', lic('easa-b2/m13/01_sistemas.json') === 'easa-b2.core');
check('easa-b3 → easa-b3.core', lic('easa-b3/m16/01_motor.json') === 'easa-b3.core');
check('easa-unknown track → null', lib.scopeForRel('easa-c/x.json') === null);
check('prefix lookalike (faa-generalx) → null', lib.scopeForRel('faa-generalx/x.json') === null);

// The mapped licence ids must be real entitlement keys: serverAuth keys
// licenseEntitlements by these ids and synthesizes them for overrides.
const serverAuth = fs.readFileSync('src/lib/serverAuth.ts', 'utf8');
for (const id of ['faa-general', 'faa-airframe', 'faa-powerplant', 'anac-basico', 'anac-cel', 'anac-gmp', 'anac-avi']) {
  check(`serverAuth override list contains '${id}'`, serverAuth.includes(`'${id}'`));
}

// Route wiring: the route must use the lib and gate licences through
// canAccessModule (not just the override fallback).
const route = fs.readFileSync('src/app/api/question-by-id/route.ts', 'utf8');
check('route imports scopeForRel from the lib', /from '@\/lib\/questionScope'/.test(route));
check('route gates licence scope via canAccessModule', /canAccessModule\(access, scope\.moduleKey\)/.test(route));

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll F6 checks passed.');
