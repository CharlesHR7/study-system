/* Proof for the logbook correction package (2026-12-03):
   - task counts per chapter vs. the audit dossier (TC AWM 566 App. B);
   - stable-ID uniqueness;
   - the legacy positional -> by-ID migration lands signed records on
     the SAME tasks (old state -> new state).
   Run from the repo root:  node scripts/test-logbook-tasks.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const src = fs.readFileSync('src/lib/logbookTasks.ts', 'utf8');
const out = ts.transpileModule(src, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2020,
  },
}).outputText;
fs.writeFileSync('/tmp/logbookTasks.cjs', out);
// logbookTasks.ts importa a lista EASA (logbookTasksEasa.ts) desde
// 22/dez/2026 — transpila-a para junto do .cjs para o require
// './logbookTasksEasa' resolver.
const easaOut = ts.transpileModule(
  fs.readFileSync('src/lib/logbookTasksEasa.ts', 'utf8'),
  {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  },
).outputText;
fs.writeFileSync('/tmp/logbookTasksEasa.js', easaOut);
const lib = require('/tmp/logbookTasks.cjs');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* ---- 1. Counts vs. dossier §4 (TC official, per chapter) ---- */
console.log('Counts per ATA chapter (site data vs dossier):');
const DOSSIER_ATA = {
  '05': 6, '06': 2, '07': 3, '08': 4, '09': 2, '10': 4, '11': 2, '12': 11,
  '18': 2, '21': 12, '22': 11, '23': 12, '24': 12, '25': 10, '26': 7,
  '27': 14, '28': 8, '29': 8, '30': 9, '31': 8, '32': 17, '33': 7,
  '34': 21, '35': 7, '36': 6, '37': 4, '38': 4, '45': 4, '49': 3,
  '51': 7, '52': 5, '56': 3, '57': 5, '61': 13, '62': 7, '63': 7,
  '64': 3, '65': 5, '67': 9, '71': 8, '76': 9, '77': 5, '79': 9,
  '80': 5, '81': 5, '82': 5, '83': 3,
};
// split chapters: dossier counts per title
const DOSSIER_SPLIT = { ata72p: 11, ata72t: 6, ata73p: 9, ata73t: 6, ata74p: 9, ata74t: 5, ata78p: 4, ata78t: 3 };

for (const g of lib.ATA_TASK_GROUPS) {
  const expected = DOSSIER_SPLIT[g.key] ?? DOSSIER_ATA[g.ata];
  check(`ATA ${g.ata} (${g.key}) = ${expected}`, g.tasks.length === expected, `got ${g.tasks.length}`);
}
check('ATA groups = 55 titles', lib.ATA_TASK_GROUPS.length === 55, `got ${lib.ATA_TASK_GROUPS.length}`);
check('ATA tasks = 386', lib.countTasks(lib.ATA_TASK_GROUPS) === 386, `got ${lib.countTasks(lib.ATA_TASK_GROUPS)}`);

const DOSSIER_S = {
  's-corrosion-control': 5, 's-corrosion-assessment': 5, 's-aircraft-drawings': 1,
  's-sealing': 2, 's-fastener-installation': 10, 's-structural-damage-assessment': 3,
  's-aircraft-structure-and-designs': 4, 's-engine-and-mounting': 1, 's-metallurgy': 2,
  's-assembly': 15, 's-landing-gear': 2, 's-sheet-metal-structures': 7,
  's-sheet-metal-fabrication': 11, 's-composite-repairs': 10, 's-composite-fabrication': 9,
  's-fabric-and-wood-repair': 5, 's-wood-structures': 6, 's-fluid-lines': 3, 's-windows': 3,
};
for (const g of lib.S_TASK_GROUPS) {
  check(`S group ${g.key} = ${DOSSIER_S[g.key]}`, g.tasks.length === DOSSIER_S[g.key], `got ${g.tasks.length}`);
}
check('S groups = 19', lib.S_TASK_GROUPS.length === 19);
check('S tasks = 104', lib.countTasks(lib.S_TASK_GROUPS) === 104);

/* ---- 2. Per-logbook totals ---- */
check('M logbook = 386', lib.countTasks(lib.getLogbookTaskGroups('m')) === 386);
check('E logbook = 386', lib.countTasks(lib.getLogbookTaskGroups('e')) === 386);
check('S logbook = 490', lib.countTasks(lib.getLogbookTaskGroups('s')) === 490);
check('Balloons logbook = legacy 11 (Part 2 pending)', lib.countTasks(lib.getLogbookTaskGroups('balloons')) === 11);

/* ---- 3. ID uniqueness + legacy bridge ---- */
const sIds = lib.getLogbookTaskGroups('s').flatMap((g) => g.tasks.map((t) => t.id));
check('S list: 490 unique IDs', new Set(sIds).size === 490, `unique=${new Set(sIds).size}`);
check('LEGACY_TASK_IDS = 11', lib.LEGACY_TASK_IDS.length === 11);
const ataIds = lib.ATA_TASK_GROUPS.flatMap((g) => g.tasks.map((t) => t.id));
check('legacy IDs are the first 11 ATA IDs, same order', eq(lib.LEGACY_TASK_IDS, ataIds.slice(0, 11)));

/* ---- 4. Corrected wording (dossier §7) ---- */
const ata05 = lib.ATA_TASK_GROUPS[0];
check('ATA 05 title corrected', ata05.title === 'Time limits & Maintenance checks', ata05.title);
check('ATA 05 item 2 = official "B or C" text', ata05.tasks[1].text === '"B" or "C" check (transport category aircraft)', ata05.tasks[1].text);
check('ATA 06 item 1 = component(s)', lib.ATA_TASK_GROUPS[1].tasks[0].text === 'Locate component(s) by station number');
check('ATA 06 title corrected', lib.ATA_TASK_GROUPS[1].title === 'Dimensions/areas');
check('ATA 07 title corrected', lib.ATA_TASK_GROUPS[2].title === 'Lifting and shoring');

/* ---- 5. MIGRATION CASE: legacy signed state -> new state ---- */
console.log('Migration case:');
const legacy = {
  taskStatus: Array(11).fill('pending'),
  dateCompleted: Array(11).fill(''),
  aircraftOrComponent: Array(11).fill(''),
  regOrSerial: Array(11).fill(''),
  initialsField: Array(11).fill(''),
  selectedSignatoryIndex: Array(11).fill(-1),
  signedBySignatoryIndex: Array(11).fill(-1),
};
// old row 1 = the "B or C check" task, fully signed
legacy.taskStatus[1] = 'signed';
legacy.dateCompleted[1] = '2025-03-04';
legacy.aircraftOrComponent[1] = 'Boeing 737';
legacy.regOrSerial[1] = 'C-GABC';
legacy.initialsField[1] = 'JD';
legacy.selectedSignatoryIndex[1] = 2;
legacy.signedBySignatoryIndex[1] = 2;
// old row 6 = "Locate components by station number", signed
legacy.taskStatus[6] = 'signed';
legacy.dateCompleted[6] = '2025-04-10';
legacy.signedBySignatoryIndex[6] = 0;
// old row 10 = "Sling or trestle major component", marked N/A
legacy.taskStatus[10] = 'na';

const byId = lib.legacyArraysToTaskStateById(legacy);
check('migration keeps exactly 3 non-default entries', Object.keys(byId).length === 3, Object.keys(byId).join(','));
check('ata05-02 signed with its data', byId['ata05-02']?.status === 'signed' && byId['ata05-02']?.dateCompleted === '2025-03-04' && byId['ata05-02']?.regOrSerial === 'C-GABC' && byId['ata05-02']?.signedBySignatoryIndex === 2);
check('ata06-01 signed', byId['ata06-01']?.status === 'signed' && byId['ata06-01']?.dateCompleted === '2025-04-10');
check('ata07-03 is na', byId['ata07-03']?.status === 'na');

for (const rating of ['m', 's']) {
  const groups = lib.getLogbookTaskGroups(rating);
  const arrays = lib.taskStateByIdToArrays(byId, groups);
  const flat = groups.flatMap((g) => g.tasks);
  const idxSigned = flat.findIndex((t) => t.id === 'ata05-02');
  check(`${rating}: ata05-02 lands signed at row ${idxSigned}`, arrays.taskStatus[idxSigned] === 'signed' && arrays.dateCompleted[idxSigned] === '2025-03-04' && arrays.initialsField[idxSigned] === 'JD');
  check(`${rating}: signed task text is the corrected official one`, flat[idxSigned].text === '"B" or "C" check (transport category aircraft)');
  check(`${rating}: exactly 2 signed + 1 na after migration`,
    arrays.taskStatus.filter((s) => s === 'signed').length === 2 &&
    arrays.taskStatus.filter((s) => s === 'na').length === 1);
  const roundTrip = lib.arraysToTaskStateById(arrays, groups);
  check(`${rating}: round-trip byId identical`, eq(roundTrip, byId));
}

console.log(failures === 0 ? '\nALL CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
