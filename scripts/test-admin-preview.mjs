/* Preview do dono (12/dez/2026) — módulos coming_soon abrem para
   admins do site (isSiteAdmin), e SÓ para eles; maintenance fecha
   para todos. O proprietário fundiu o conteúdo EASA (lote 1 + M11)
   atrás das flags coming_soon e não conseguia vê-lo na própria
   conta. Este teste fixa:
   1. a matriz pura flagAllowsOpen (moduleFlags.ts);
   2. a imposição no servidor nas três rotas /api/study/* (antes, o
      deck — com respostas — era servido a qualquer conta com
      entitlement que chamasse a rota directamente: a flag só vivia
      no cliente);
   3. as superfícies cliente (ModuleGate, EntitlementGuard) ligadas
      ao isAdmin DERIVADO NO SERVIDOR (/api/me/student →
      StudentState), nunca afirmado pelo cliente. (A terceira
      superfície histórica, ChooserDoors, saiu com o Lobby na
      aposentação da família Compass — ordem do dono, 21/dez/2026.)
   ACTUALIZAÇÃO (flip EASA, 12/dez/2026 ~17:32): o módulo
   easa-b1.m11, usado aqui como exemplar coming_soon, foi ACTIVADO
   no lançamento; o pin do estado coming_soon passou para o
   easa-b1.m12 (continua fechado) e o m11 passou a ser verificado
   como activo — a matriz flagAllowsOpen não mudou.
   ACTUALIZAÇÃO (abertura total EASA, 22/dez/2026): o proprietário
   mandou subir todos os cursos desenhados ("Sobe os cursos todos
   que fizestes") — o easa-b1.m12 e TODOS os restantes módulos
   EASA passaram a 'active'; já não existe nenhum módulo
   coming_soon no site. O m12 passou a ser verificado como activo
   e a semântica coming_soon fica fixada só pela matriz pura com
   flags sintéticas — a matriz flagAllowsOpen não mudou.
   Run from the repo root:  node scripts/test-admin-preview.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}
const read = (p) => fs.readFileSync(p, 'utf8');

/* ---- 1. matriz pura ---- */
console.log('flagAllowsOpen matrix:');
{
  const src = read('src/lib/moduleFlags.ts');
  const out = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  fs.writeFileSync('/tmp/moduleFlags.cjs', out);
  const lib = require('/tmp/moduleFlags.cjs');
  check('active abre para todos', lib.flagAllowsOpen({ status: 'active' }, false) === true && lib.flagAllowsOpen({ status: 'active' }, true) === true);
  check('coming_soon abre SÓ para admin', lib.flagAllowsOpen({ status: 'coming_soon' }, true) === true && lib.flagAllowsOpen({ status: 'coming_soon' }, false) === false);
  check('maintenance fecha para todos', lib.flagAllowsOpen({ status: 'maintenance' }, true) === false && lib.flagAllowsOpen({ status: 'maintenance' }, false) === false);
  const m12 = lib.getEffectiveFlag('easa-b1', 'm12');
  check('easa-b1.m12 activo desde a abertura total (22/dez/2026)', m12.status === 'active' && lib.flagAllowsOpen(m12, false) === true);
  const m11 = lib.getEffectiveFlag('easa-b1', 'm11');
  check('easa-b1.m11 activo desde o flip (12/dez/2026)', m11.status === 'active' && lib.flagAllowsOpen(m11, false) === true);
}

/* ---- 2. imposição no servidor ---- */
console.log('server enforcement in /api/study/*:');
for (const p of ['src/app/api/study/deck/route.ts', 'src/app/api/study/start/route.ts', 'src/app/api/study/usage/route.ts']) {
  const s = read(p);
  check(`${p} usa flagAllowsOpen com access.isAdmin`, /flagAllowsOpen\(flag, access\.isAdmin\)/.test(s) && /getEffectiveFlag\(/.test(s));
}

/* ---- 3. superfícies cliente ligadas ao isAdmin do servidor ---- */
console.log('client surfaces wired to server-derived isAdmin:');
{
  const student = read('src/app/api/me/student/route.ts');
  check('/api/me/student expõe isAdmin = isSiteAdmin puro', /const siteAdmin = await isSiteAdmin\(/.test(student) && /isAdmin: siteAdmin/.test(student));
  const client = read('src/lib/entitlementsClient.ts');
  check('StudentState carrega isAdmin do payload', /isAdmin: data\?\.isAdmin === true/.test(client));
  const gate = read('src/lib/ModuleGate.tsx');
  check('ModuleGate: bypass só em coming_soon, via getAdminUser', /flag\.status === 'coming_soon'/.test(gate) && /await getAdminUser\(\)/.test(gate));
  const guard = read('src/components/EntitlementGuard.tsx');
  check('EntitlementGuard: preview só coming_soon + isAdmin, com faixa', /flagInfo\.status === 'coming_soon' && student\?\.isAdmin === true/.test(guard) && /egAdminPreview/.test(guard));
  /* A porta EASA do Lobby (ChooserDoors) saiu com a aposentação da
     família Compass (21/dez/2026); o preview de admin vive hoje nas
     superfícies verificadas acima (ModuleGate/EntitlementGuard). */
}

if (failures) {
  console.log(`\n${failures} FAILURE(S)`);
  process.exit(1);
}
console.log('\nALL PASS');
