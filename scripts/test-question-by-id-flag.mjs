/* Achado P1 da auditoria independente do Agente 05 (12/dez/2026):
   /api/question-by-id servia questões de módulos coming_soon (com
   correctAnswer e explanation) a qualquer conta registada — só
   verificava o entitlement, nunca as flags de módulo que as rotas
   /api/study/* impõem desde o merge 37d0ee9.

   Este teste fixa:
   (a) a regra de recusa para flags coming_soon (não-admin recusado,
       admin abre), pela MESMA regra das rotas de estudo
       (getEffectiveFlag + flagAllowsOpen sobre flagScopeForRel) —
       desde a abertura total de 22/dez/2026 não há exemplares vivos
       coming_soon, por isso a secção (a) fixa a semântica na matriz
       pura e os antigos exemplares vivem na secção (b) como activos;
   (b) paths de módulos activos das outras famílias continuam
       permitidos a não-admins (não-regressão: todas estão active);
   (c) a derivação path→(licença, módulo) está correcta para as 4
       trilhas EASA e pelo menos um módulo de cada outra família;
   (d) a rota está ligada à guarda e o achado P2 (vigência easa-*)
       está espelhado em serverAuth e em /api/me/student.

   Run from the repo root:  node scripts/test-question-by-id-flag.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

function loadLib(relPath, tmpName) {
  const src = fs.readFileSync(relPath, 'utf8');
  const out = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  fs.writeFileSync(tmpName, out);
  return require(tmpName);
}
const flags = loadLib('src/lib/moduleFlags.ts', '/tmp/moduleFlags-qid.cjs');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

// Replica EXACTAMENTE a guarda nova da rota (escopo de licença):
// flagScopeForRel → getEffectiveFlag → flagAllowsOpen(isAdmin).
function routeFlagAllows(rel, isAdmin) {
  const s = flags.flagScopeForRel(rel);
  if (!s) return null;
  const flag = flags.getEffectiveFlag(s.license, s.module);
  return flags.flagAllowsOpen(flag, isAdmin);
}
const scope = (rel) => flags.flagScopeForRel(rel);

console.log('(c) derivação path→(licença, módulo) — trilhas EASA:');
check("easa-a/m11 → ('easa-a','m11')", scope('easa-a/m11/01_aeronaves.json')?.license === 'easa-a' && scope('easa-a/m11/01_aeronaves.json')?.module === 'm11');
check("easa-b1/m11 → ('easa-b1','m11')", scope('easa-b1/m11/01_aeronaves.json')?.license === 'easa-b1' && scope('easa-b1/m11/01_aeronaves.json')?.module === 'm11');
check("easa-b2/m13 → ('easa-b2','m13')", scope('easa-b2/m13/01_sistemas.json')?.license === 'easa-b2' && scope('easa-b2/m13/01_sistemas.json')?.module === 'm13');
check("easa-b3/m16 → ('easa-b3','m16')", scope('easa-b3/m16/01_motor.json')?.license === 'easa-b3' && scope('easa-b3/m16/01_motor.json')?.module === 'm16');
check("easa-a/m1 → ('easa-a','m1')", scope('easa-a/m1/01_aritmetica.json')?.module === 'm1');

console.log('(c) derivação — outras famílias (≥1 módulo cada):');
check("m/standard_practices → ('m','standard-practices')", scope('m/standard_practices/01.json')?.license === 'm' && scope('m/standard_practices/01.json')?.module === 'standard-practices');
check("m/airframe → ('m','airframe')", scope('m/airframe/01.json')?.module === 'airframe');
check("e/standardpractices → ('e','standard-practices') [alias]", scope('e/standardpractices/01.json')?.license === 'e' && scope('e/standardpractices/01.json')?.module === 'standard-practices');
check("e/e-rating → ('e','rating-avionics') [alias]", scope('e/e-rating/01.json')?.module === 'rating-avionics');
check("s/standardpractices → ('s','standard-practices') [alias]", scope('s/standardpractices/1.json')?.license === 's' && scope('s/standardpractices/1.json')?.module === 'standard-practices');
check("s/s-rating → ('s','rating-structures') [alias]", scope('s/s-rating/13_sheet_metal.json')?.module === 'rating-structures');
check("bregs/CARs.json → ('balloons', sem módulo)", scope('bregs/CARs.json')?.license === 'balloons' && scope('bregs/CARs.json')?.module === undefined);
check("regs/CARs.json → ('regs', sem módulo)", scope('regs/CARs.json')?.license === 'regs' && scope('regs/CARs.json')?.module === undefined);
check("faa-general/… → ('faa-general', sem módulo)", scope('faa-general/01_regulations.json')?.license === 'faa-general' && scope('faa-general/01_regulations.json')?.module === undefined);
check("faa-airframe/… → ('faa-airframe', sem módulo)", scope('faa-airframe/02_systems.json')?.license === 'faa-airframe' && scope('faa-airframe/02_systems.json')?.module === undefined);
check("faa-powerplant/… → ('faa-powerplant', sem módulo)", scope('faa-powerplant/03_recip.json')?.license === 'faa-powerplant' && scope('faa-powerplant/03_recip.json')?.module === undefined);
check("anac-basico/… → ('anac-basico', sem módulo)", scope('anac-basico/01_matematica.json')?.license === 'anac-basico' && scope('anac-basico/01_matematica.json')?.module === undefined);
check("anac-cel/… → ('anac-cel', sem módulo)", scope('anac-cel/01_estruturas.json')?.license === 'anac-cel' && scope('anac-cel/01_estruturas.json')?.module === undefined);
check("anac-gmp/… → ('anac-gmp', sem módulo)", scope('anac-gmp/01_motores.json')?.license === 'anac-gmp' && scope('anac-gmp/01_motores.json')?.module === undefined);
check("anac-avi/… → ('anac-avi', sem módulo)", scope('anac-avi/03_eletronica_digital.json')?.license === 'anac-avi' && scope('anac-avi/03_eletronica_digital.json')?.module === undefined);

console.log('(c) derivação — casos limite seguros:');
check('fam/* → null (escopo FAM intocado)', scope('fam/a220/module-07/questions.json') === null);
check('easa desconhecida → null', scope('easa-c/m1/x.json') === null);
check('família desconhecida → null', scope('compass-sheets/A01.json') === null);
check('módulo inexistente na matriz (easa-a/m99) → só licença', scope('easa-a/m99/x/y.json')?.license === 'easa-a' && scope('easa-a/m99/x/y.json')?.module === undefined);
check('pasta drafts (m) → só licença', scope('m/drafts/x.json')?.license === 'm' && scope('m/drafts/x.json')?.module === undefined);

console.log('(a) EASA coming_soon: a regra de recusa continua de pé (sem exemplares vivos):');
// Flip EASA (12/dez/2026 ~17:32): easa-a/m11 e easa-b1/m1 foram
// ACTIVADOS no lançamento — os exemplares coming_soon desta secção
// passaram a ser m12 (A e B1); m13 (B2) e m16 (B3) continuam
// fechados. Os dois módulos activados mudaram-se para a secção (b).
// ABERTURA TOTAL (22/dez/2026): o proprietário mandou subir todos
// os cursos desenhados — m12 (A/B1), m13/m14 (B2) e m16 (B3) também
// passaram a 'active' e mudaram-se para a secção (b). Já não existe
// NENHUM módulo coming_soon no site, por isso esta secção fixa a
// semântica da recusa na matriz pura (a mesma função que a rota
// aplica sobre flagScopeForRel): se uma flag voltar a
// coming_soon, o não-admin é recusado e o admin abre em preview.
check('flag sintética coming_soon → não-admin NEGADO', flags.flagAllowsOpen({ status: 'coming_soon' }, false) === false);
check('flag sintética coming_soon → admin permitido (preview)', flags.flagAllowsOpen({ status: 'coming_soon' }, true) === true);
check('flag sintética maintenance → NEGADO para todos', flags.flagAllowsOpen({ status: 'maintenance' }, false) === false && flags.flagAllowsOpen({ status: 'maintenance' }, true) === false);

console.log('(b) módulos activos das outras famílias: não-admin continua permitido (não-regressão):');
for (const rel of [
  'easa-a/m11/01_aeronaves.json',
  'easa-a/m12/01_aerodinamica.json',
  'easa-b1/m12/01_aerodinamica.json',
  'easa-b2/m13/01_sistemas.json',
  'easa-b2/m14/01_propulsao.json',
  'easa-b3/m16/01_motor.json',
  'easa-b3/m17/01_helices.json',
  'easa-b1/m1/01_aritmetica.json',
  'm/standard_practices/01.json',
  'm/airframe/01.json',
  'm/powerplant/01.json',
  'e/standardpractices/01.json',
  'e/e-rating/01.json',
  's/standardpractices/1.json',
  's/s-rating/13_sheet_metal.json',
  'bregs/CARs.json',
  'regs/CARs.json',
  'faa-general/01_regulations.json',
  'faa-airframe/02_systems.json',
  'faa-powerplant/03_recip.json',
  'anac-basico/01_matematica.json',
  'anac-cel/01_estruturas.json',
  'anac-gmp/01_motores.json',
  'anac-avi/03_eletronica_digital.json',
]) {
  check(`${rel} → não-admin permitido`, routeFlagAllows(rel, false) === true, `scope=${JSON.stringify(scope(rel))}`);
}

console.log('(d) ligação da rota + P2 (vigência easa-*):');
const route = fs.readFileSync('src/app/api/question-by-id/route.ts', 'utf8');
check('rota importa flagScopeForRel/getEffectiveFlag/flagAllowsOpen', /flagScopeForRel, getEffectiveFlag, flagAllowsOpen/.test(route));
check('rota aplica a guarda só ao escopo de licença (FAM intocado)', /scope\?\.kind === 'licence'/.test(route) && /flagAllowsOpen\(flag, access\.isAdmin\)/.test(route));
check("rota devolve 403 'coming_soon'/'maintenance' como as rotas de estudo", /flag\.status === 'maintenance' \? 'maintenance' : 'coming_soon'/.test(route));
for (const f of ['src/lib/serverAuth.ts', 'src/app/api/me/student/route.ts']) {
  const src = fs.readFileSync(f, 'utf8');
  check(`${f}: ramo easa- com effectiveEntitlement`, /key\.startsWith\('easa-'\)[\s\S]{0,400}?effectiveEntitlement\(r\)/.test(src));
}

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll question-by-id flag checks passed.');
