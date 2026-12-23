/* Folhas invisíveis por desencontro de chave (dono, 21/dez/2026 —
   auditoria de cobertura): a página do módulo passa ao AdvancedEngine
   um moduleId (ex.: "standard-practices-structures") mas o índice
   MODULE_SHEETS está chaveado pela chave do DECK
   ("s:standard-practices"), por isso a aba Curso mostrava "sem
   folhas" tendo-as registadas — E-SP 26 folhas, S-SP 16, REGS 5,
   BREGS 1 escondidas. A correção traduz página → deck com
   progressModule (lib/progress.ts), o mesmo mapa que já ligava a
   página ao deck de /api/study/deck, dentro de
   sheetsForModule/ownSheetsForModule (sheetIndexKey).
   Esta guarda fixa:
   1. os 4 casos da auditoria, com as contagens exactas;
   2. TODAS as chaves de MODULE_SHEETS são alcançáveis a partir de
      um par (licenseId, moduleId) REAL de uma página do site — se um
      desencontro destes voltar (folha registada que nenhuma página
      encontra), a guarda falha;
   3. toda a página cujo deck tem folhas registadas as encontra via
      sheetsForModule, e ownSheetsForModule devolve um subconjunto
      não vazio dessas (a repartição das Dominadas não fica órfã);
   4. os módulos que já funcionavam devolvem exactamente o mesmo
      (a tradução é identidade neles).
   Run from the repo root:  node scripts/test-module-sheets-keys.mjs
*/
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

let failures = 0;
let checks = 0;
function check(label, cond, extra = '') {
  checks += 1;
  if (cond) console.log(`  ok  ${label}`);
  else { failures += 1; console.log(`FAIL  ${label} ${extra}`); }
}
const read = (p) => fs.readFileSync(p, 'utf8');

function loadTs(rel, out, rewrites = {}) {
  let src = read(rel);
  for (const [from, to] of Object.entries(rewrites)) src = src.split(from).join(to);
  const js = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  fs.writeFileSync(out, js);
  return require(out);
}

/* ---- módulos reais (progress + índice + ligação) ---- */
// progress.ts passou a gerar os mundos EASA da matriz lib/easa.ts
// (alinhamento EASA, 21/dez/2026): transpilar a cadeia antes, com os
// caminhos reescritos pros ficheiros temporários.
loadTs('src/lib/moduleFlags.ts', '/tmp/h101-module-flags.cjs');
loadTs('src/lib/easa.ts', '/tmp/h101-easa.cjs', {
  './moduleFlags': '/tmp/h101-module-flags.cjs',
});
const progress = loadTs('src/lib/progress.ts', '/tmp/h101-progress.cjs', {
  '@/lib/easa': '/tmp/h101-easa.cjs',
});
const compass = loadTs('src/lib/compassSheetsIndex.ts', '/tmp/h101-compass-index.cjs');
loadTs('src/lib/stitching/easaModuleSheets.ts', '/tmp/h101-easa-module-sheets.cjs');
const ms = loadTs('src/lib/studySheets/moduleSheets.ts', '/tmp/h101-module-sheets.cjs', {
  "@/lib/compassSheetsIndex": '/tmp/h101-compass-index.cjs',
  "@/lib/progress": '/tmp/h101-progress.cjs',
  "@/lib/stitching/easaModuleSheets": '/tmp/h101-easa-module-sheets.cjs',
});
const { MODULE_SHEETS, sheetsForModule, ownSheetsForModule, sheetIndexKey } = ms;
check('módulo de ligação carrega (MODULE_SHEETS, sheetsForModule, ownSheetsForModule, sheetIndexKey)',
  MODULE_SHEETS && [sheetsForModule, ownSheetsForModule, sheetIndexKey].every((f) => typeof f === 'function'));

/* ---- 1. os 4 casos da auditoria ---- */
console.log('os 4 desencontros da auditoria de 21/dez/2026:');
const CASES = [
  ['e', 'standard-practices-avionics', 'e:standard-practices', 26],
  ['s', 'standard-practices-structures', 's:standard-practices', 16],
  ['regs', 'regs', 'regs:core', 5],
  ['balloons', 'balloons', 'balloons:bregs', 1],
];
for (const [lic, mod, key, n] of CASES) {
  check(`${lic}/${mod} traduz para ${key}`, sheetIndexKey(lic, mod) === key, `got ${sheetIndexKey(lic, mod)}`);
  const found = sheetsForModule(lic, mod);
  check(`${lic}/${mod} encontra as ${n} folhas`, found.length === n, `got ${found.length}`);
  check(`${lic}/${mod} encontra exactamente as registadas em ${key}`,
    JSON.stringify(found) === JSON.stringify(MODULE_SHEETS[key]));
  const own = ownSheetsForModule(lic, mod);
  check(`${lic}/${mod} ownSheets não vazio e subconjunto`, own.length > 0 && own.every((s) => found.includes(s)),
    `own=${own.length}`);
}

/* ---- 2+3. varredura de TODAS as páginas reais ---- */
console.log('varredura das páginas de módulo (src/app):');
function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (e.name.endsWith('.tsx')) out.push(p);
  }
  return out;
}
const pagePairs = new Map(); // "lic|mod" -> ficheiro
for (const file of walk('src/app')) {
  const src = read(file);
  const lics = [...src.matchAll(/licenseId="([^"]+)"/g)].map((m) => m[1]);
  const mods = [...src.matchAll(/moduleId="([^"]+)"/g)].map((m) => m[1]);
  if (lics.length === 0 || mods.length === 0) continue;
  for (const lic of new Set(lics)) for (const mod of new Set(mods)) {
    pagePairs.set(`${lic}|${mod}`, file);
  }
}
check('páginas de módulo encontradas na varredura', pagePairs.size >= 20, `got ${pagePairs.size}`);

const reachedKeys = new Map(); // chave do índice -> par da página
for (const [pair, file] of pagePairs) {
  const [lic, mod] = pair.split('|');
  const key = sheetIndexKey(lic, mod);
  const registered = key ? MODULE_SHEETS[key] : undefined;
  const found = sheetsForModule(lic, mod);
  if (registered) {
    reachedKeys.set(key, pair);
    check(`${pair} (${path.basename(path.dirname(file))}) encontra as ${registered.length} folhas de ${key}`,
      JSON.stringify(found) === JSON.stringify(registered), `got ${found.length}`);
  } else {
    check(`${pair} sem folhas registadas continua sem folhas`, found.length === 0, `got ${found.length}`);
  }
}
console.log('cobertura do índice:');
// Costura F0 (23/dez/2026): três chaves EASA m14 (a/b1/b3) NÃO têm
// página — o M14 só existe na trilha B2. Existem como portadoras da
// ligação de licença da R-FAA03 (decisão D6 do dono: a folha abre
// para qualquer passe EASA), não como índice de página. Declaradas
// aqui; qualquer OUTRA chave sem página continua a falhar.
const D6_CARRIER_KEYS = new Set(['easa-a:m14', 'easa-b1:m14', 'easa-b3:m14']);
for (const key of Object.keys(MODULE_SHEETS)) {
  if (D6_CARRIER_KEYS.has(key)) {
    check(`índice ${key} é portadora D6 declarada (sem página, por desenho)`,
      MODULE_SHEETS[key].some((l) => l.sheetId === 'R-FAA03'));
    continue;
  }
  check(`índice ${key} (${MODULE_SHEETS[key].length} folhas) é alcançável por uma página real`,
    reachedKeys.has(key), reachedKeys.has(key) ? '' : '— NENHUMA página resolve para esta chave');
}

/* ---- 4. identidade nos módulos que já funcionavam ---- */
console.log('sem regressão nos módulos cobertos:');
for (const [lic, mod, key] of [
  ['m', 'standard-practices', 'm:standard-practices'],
  ['m', 'airframe', 'm:airframe'],
  ['m', 'powerplant', 'm:powerplant'],
  ['e', 'rating-avionics', 'e:rating-avionics'],
  ['s', 'rating-structures', 's:rating-structures'],
  ['faa-general', 'general', 'faa-general:general'],
  ['anac-basico', 'basico', 'anac-basico:basico'],
]) {
  check(`${lic}/${mod} → ${key} intacto`,
    sheetIndexKey(lic, mod) === key && sheetsForModule(lic, mod).length === MODULE_SHEETS[key].length);
}
check('par vazio continua vazio', sheetsForModule(undefined, undefined).length === 0 && sheetIndexKey('e', undefined) === null);
check('índice: 16 chaves clássicas + chaves EASA da costura F0',
  Object.keys(MODULE_SHEETS).filter((k) => !k.startsWith('easa-')).length === 16 &&
  Object.keys(MODULE_SHEETS).filter((k) => k.startsWith('easa-')).length === 57,
  `got ${Object.keys(MODULE_SHEETS).length}`);
check('folhas do índice existem no índice Compass',
  Object.values(MODULE_SHEETS).flat().every((l) => compass.compassSheetMeta(l.sheetId) !== null));

console.log(`\n${checks} verificações, ${failures} falhas`);
process.exit(failures ? 1 : 0);
