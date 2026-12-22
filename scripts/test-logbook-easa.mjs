/* Logbook EASA Part-66 — guarda da frente de 22/dez/2026.
   Decisão do dono: logbook SÓ onde a agência o exige de verdade —
   a EASA (66.A.30 prova-se com logbook de tarefas contrassinado).
   FAA e ANAC NÃO têm logbook (a FAA pede prova documental/Form
   8610-2; a ANAC, a Declaração de Experiência da empresa).

   O que esta guarda prova, no estilo da casa (dados fabricados,
   sem base de dados):
   1. LISTA: getLogbookTaskGroups devolve, para as quatro chaves
      easa-a/b1/b2/b3, A MESMA lista — Appendix II to AMC to
      Part-66, Part 1, Section A: 58 grupos / 486 tarefas, com as
      contagens por grupo do dossiê de transcrição, IDs únicos e
      tipos (LOC/INS/FOT/SGH/R-I/MEL/TS) válidos em todas as
      tarefas. As listas TC ficam intactas (M/E 386, S 490).
   2. GATE: logbookFeaturesAllowed (a regra real de
      planEntitlements) — o passe da PRÓPRIA trilha destrava;
      outra trilha não destrava; o plano avulso ('logbook')
      destrava todas; basic não destrava nenhuma.
   3. ESPELHO: buildMirrorPayload → normalizeMirrorPayload →
      payloadToTaskStateById preserva organisation/reference e a
      capa 'B1' (categorias EASA aceites pelo normalizador).
   4. FONTE: families.ts (EASA includesLogbook: true; FAA/ANAC
      false — a promessa falsa latente corrigida), moduleFlags
      (logbook activo nas 4 trilhas), rotas das 4 trilhas,
      webhook (o avulso itera ALL_EASA_LICENCES) e o LogbookUI
      (categoria derivada da licenceKey, colunas Organisation/
      Reference, medidor de cobertura Appendix II).

   Run from the repo root:  node scripts/test-logbook-easa.mjs
*/
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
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

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'lbeasa-'));
for (const name of ['planEntitlements', 'logbookTasksEasa', 'logbookTasks', 'logbookMirror']) {
  const src = fs.readFileSync(`src/lib/${name}.ts`, 'utf8');
  const out = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  fs.writeFileSync(path.join(tmpDir, `${name}.js`), out.outputText);
}
const { getLogbookTaskGroups, emptyTaskEntry } = require(path.join(tmpDir, 'logbookTasks.js'));
const { logbookFeaturesAllowed } = require(path.join(tmpDir, 'planEntitlements.js'));
const mirror = require(path.join(tmpDir, 'logbookMirror.js'));

/* ---- 1. LISTA ---- */
console.log('Appendix II list — behaviour:');
const EXPECTED_COUNTS = {
  'easa-ata05': 8, 'easa-ata06': 2, 'easa-ata07': 3, 'easa-ata08': 4,
  'easa-ata09': 3, 'easa-ata10': 4, 'easa-ata11': 2, 'easa-ata12': 12,
  'easa-ata18': 3, 'easa-ata21': 15, 'easa-ata22': 15, 'easa-ata23': 12,
  'easa-ata24': 15, 'easa-ata25': 14, 'easa-ata26': 9, 'easa-ata27': 25,
  'easa-ata28': 18, 'easa-ata29': 13, 'easa-ata30': 13, 'easa-ata31': 12,
  'easa-ata32': 28, 'easa-ata33': 9, 'easa-ata34i': 12, 'easa-ata34s': 6,
  'easa-ata34n': 6, 'easa-ata35': 7, 'easa-ata36': 8, 'easa-ata37': 5,
  'easa-ata38': 6, 'easa-ata45': 4, 'easa-ata49': 3, 'easa-ata51': 8,
  'easa-ata52': 9, 'easa-ata56': 4, 'easa-ata57': 6, 'easa-ata61': 11,
  'easa-ata62': 7, 'easa-ata63': 7, 'easa-ata64': 3, 'easa-ata65': 9,
  'easa-ata67': 9, 'easa-ata71': 10, 'easa-ata72p': 9, 'easa-ata72t': 9,
  'easa-ata73p': 9, 'easa-ata73t': 9, 'easa-ata74p': 9, 'easa-ata74t': 6,
  'easa-ata76': 9, 'easa-ata77': 5, 'easa-ata78p': 4, 'easa-ata78t': 7,
  'easa-ata79': 9, 'easa-ata80': 5, 'easa-ata81': 5, 'easa-ata82': 5,
  'easa-ata83': 3, 'easa-ata49apu': 4,
};
const ALLOWED_TYPES = new Set(['LOC', 'INS', 'FOT', 'SGH', 'R/I', 'MEL', 'TS']);
const EASA_KEYS = ['easa-a', 'easa-b1', 'easa-b2', 'easa-b3'];

let referenceIds = null;
for (const key of EASA_KEYS) {
  const groups = getLogbookTaskGroups(key);
  const tasks = groups.flatMap((g) => g.tasks);
  check(`${key}: 58 grupos`, groups.length === 58, `got ${groups.length}`);
  check(`${key}: 486 tarefas`, tasks.length === 486, `got ${tasks.length}`);
  const ids = tasks.map((t) => t.id);
  check(`${key}: IDs únicos`, new Set(ids).size === ids.length);
  if (!referenceIds) referenceIds = ids;
  else check(`${key}: a mesma lista das outras categorias`, JSON.stringify(ids) === JSON.stringify(referenceIds));
  const countsOk = groups.every((g) => EXPECTED_COUNTS[g.key] === g.tasks.length);
  check(`${key}: contagens por grupo = dossiê oficial`, countsOk);
  const typesOk = tasks.every(
    (t) => Array.isArray(t.types) && t.types.length >= 1 && t.types.every((x) => ALLOWED_TYPES.has(x)),
  );
  check(`${key}: toda a tarefa tem ≥1 tipo válido`, typesOk);
}
const allTasks = getLogbookTaskGroups('easa-b1').flatMap((g) => g.tasks);
const dist = {};
for (const t of allTasks) for (const x of t.types) dist[x] = (dist[x] ?? 0) + 1;
console.log(`       distribuição de tipos (classificação da casa): ${JSON.stringify(dist)}`);
check('MEL = 0 na Part 1 (a lista não tem tarefas MEL)', (dist['MEL'] ?? 0) === 0);
check('LOC = 1 (a única tarefa "Locate" da lista)', dist['LOC'] === 1, `got ${dist['LOC']}`);
check('TS = 38 (as linhas "Troubleshoot faulty system")', dist['TS'] === 38, `got ${dist['TS']}`);
check('TC intacto: M = 386 tarefas', getLogbookTaskGroups('m').flatMap((g) => g.tasks).length === 386);
check('TC intacto: E = 386 tarefas', getLogbookTaskGroups('e').flatMap((g) => g.tasks).length === 386);
check('TC intacto: S = 490 tarefas', getLogbookTaskGroups('s').flatMap((g) => g.tasks).length === 490);

/* ---- 2. GATE ---- */
console.log('logbookFeaturesAllowed — behaviour:');
const basic = Object.fromEntries(EASA_KEYS.map((k) => [k, { logbook: false }]));
check('basic: nenhuma trilha destrava', EASA_KEYS.every((k) => !logbookFeaturesAllowed(basic, k)));
const ownPass = { ...basic, 'easa-b1': { logbook: true } };
check('passe B1 destrava o logbook B1', logbookFeaturesAllowed(ownPass, 'easa-b1') === true);
check('passe B1 NÃO destrava o logbook B2', logbookFeaturesAllowed(ownPass, 'easa-b2') === false);
check('passe B1 NÃO destrava o logbook A', logbookFeaturesAllowed(ownPass, 'easa-a') === false);
const standalone = { ...basic, logbook: { logbook: true } };
check('plano avulso destrava as 4 trilhas', EASA_KEYS.every((k) => logbookFeaturesAllowed(standalone, k)));

/* ---- 3. ESPELHO ---- */
console.log('mirror round-trip — behaviour:');
const entry = {
  ...emptyTaskEntry(),
  status: 'pending',
  dateCompleted: '2026-12-01',
  aircraftOrComponent: 'A320',
  regOrSerial: 'D-ABCD',
  initials: 'JS',
  organisation: 'Example Maintenance GmbH (Part-145)',
  reference: 'AMM 32-11-00',
};
const { payload } = mirror.buildMirrorPayload({
  logbookId: 'lb-easa-test',
  cover: { applicantName: 'Test Person', fileNumber: '', licenceType: 'B1' },
  taskStateById: { 'easa-ata32-01': entry },
  slotToId: new Map(),
});
check('payload guarda organisation', payload.taskStateById['easa-ata32-01']?.organisation === entry.organisation);
check('payload guarda reference', payload.taskStateById['easa-ata32-01']?.reference === 'AMM 32-11-00');
const normalized = mirror.normalizeMirrorPayload(payload);
check('normalizador aceita a capa B1', normalized.cover.licenceType === 'B1', `got ${normalized.cover.licenceType}`);
const back = mirror.payloadToTaskStateById(normalized, new Map());
check('round-trip preserva organisation', back['easa-ata32-01']?.organisation === entry.organisation);
check('round-trip preserva reference', back['easa-ata32-01']?.reference === 'AMM 32-11-00');

/* ---- 4. FONTE ---- */
console.log('source assertions:');
const families = fs.readFileSync('src/lib/families.ts', 'utf8');
// Janela por produto: do `id: '<id>'` até ao próximo produto (as
// linhas têm objectos aninhados — uma regex [^}]* pára cedo demais).
function productWindow(id) {
  const start = families.indexOf(`id: '${id}'`);
  if (start < 0) return '';
  const rest = families.slice(start);
  const next = rest.indexOf("\n      { id: '", 10);
  const nextBlock = rest.indexOf("\n      {\n", 10);
  const ends = [next, nextBlock].filter((n) => n > 0);
  return rest.slice(0, ends.length ? Math.min(...ends) : 600);
}
for (const id of ['easa-a', 'easa-b1', 'easa-b2', 'easa-b3']) {
  check(`families: ${id} includesLogbook: true`, productWindow(id).includes('includesLogbook: true'));
}
for (const id of ['faa-general', 'faa-airframe', 'faa-powerplant', 'faa-bundle', 'anac-basico', 'anac-cel', 'anac-gmp', 'anac-avi', 'anac-bundle']) {
  check(`families: ${id} includesLogbook: false (sem promessa falsa)`, productWindow(id).includes('includesLogbook: false'));
}
const flags = fs.readFileSync('src/lib/moduleFlags.ts', 'utf8');
check('moduleFlags: logbook activo nas 4 trilhas EASA', (flags.match(/logbook: \{ status: 'active' \}/g) ?? []).length >= 4);
for (const key of EASA_KEYS) {
  const page = fs.readFileSync(`src/app/app/${key}/logbook/page.tsx`, 'utf8');
  const wrap = fs.readFileSync(`src/app/app/${key}/logbook/LogbookClientWrapper.tsx`, 'utf8');
  const layout = fs.readFileSync(`src/app/app/${key}/logbook/layout.tsx`, 'utf8');
  check(`${key}: rota com moduleKey ${key}.logbook`, page.includes(`moduleKey="${key}.logbook"`));
  check(`${key}: wrapper abre o logbook da própria trilha`, wrap.includes(`ensureLogbookId('${key}')`) && wrap.includes(`licenceKey="${key}"`));
  check(`${key}: layout com ModuleGate logbook`, layout.includes('moduleId="logbook"') && layout.includes(`licenseId="${key}"`));
}
const webhook = fs.readFileSync('src/app/api/stripe/webhook/route.ts', 'utf8');
check('webhook: o avulso itera também ALL_EASA_LICENCES', webhook.includes('[...ALL_LICENCES, ...ALL_EASA_LICENCES]'));
const ui = fs.readFileSync('src/app/app/m/logbook/LogbookUI.tsx', 'utf8');
check('LogbookUI: categoria derivada da licenceKey (easa-b1 → B1)', ui.includes("licenceKey === 'easa-b1'"));
check('LogbookUI: colunas Organisation/Reference no modo EASA', ui.includes('Organisation') && ui.includes('Reference (AMM/IPC/SRM)'));
check('LogbookUI: medidor de cobertura Appendix II com a ressalva', ui.includes('Appendix II coverage') && ui.includes('does not promise acceptance'));
check('LogbookUI: capa EASA Part-66', ui.includes('EASA Part-66 — Practical Experience Logbook'));

console.log(failures === 0 ? '\nALL OK' : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
