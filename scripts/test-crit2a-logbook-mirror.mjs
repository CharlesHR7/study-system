/* CRIT-2 step (a) (P0 Block 4, owner-approved 4 Dec 2026) — the
   logbook record lived ONLY in the browser blob; losing the device
   meant losing the record. The fix is a server mirror
   (LogbookSnapshot + GET/PUT /api/logbook/state) with a verified
   one-time import of existing local data. Step (b) (normalized
   model, server as source of truth) is explicitly out of scope.

   Method, in the house style (fabricated data only, no database):
   1. BEHAVIOUR: the REAL pure lib (src/lib/logbookMirror.ts,
      transpiled, with the REAL logbookTasks.ts) — sha256 known-answer
      vectors; canonical extraction that can NEVER leak signatory
      sensitive fields; v2 round-trip blob -> payload -> blob;
      legacy positional blob -> payload via LEGACY_TASK_IDS; orphan
      reporting (slot without a DB signatory -> null id, never an
      invented one); hash stability under key reordering; tampered
      hashes rejected by the recompute helper; server-side payload
      normalization strips forged extra fields.
   2. SOURCE assertions tie the behaviour to the real files: the
      route has session + ownership, recomputes the hash, is
      fail-soft on a missing table (P2021 -> 200 mirrorAvailable:
      false on GET, 503 on PUT) and writes TASK_RECORDS_IMPORTED
      only on the first snapshot; LogbookUI never PUTs before
      hydration completes, keeps its local save behaviour, and never
      removes the local blob.

   Run from the repo root:  node scripts/test-crit2a-logbook-mirror.mjs
*/
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'crit2a-'));
for (const name of ['logbookMirror', 'logbookTasks', 'logbookTasksEasa']) {
  const src = fs.readFileSync(`src/lib/${name}.ts`, 'utf8');
  const out = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  fs.writeFileSync(path.join(tmpDir, `${name}.js`), out);
}
const lib = require(path.join(tmpDir, 'logbookMirror.js'));
const tasksLib = require(path.join(tmpDir, 'logbookTasks.js'));

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* ---- 1. BEHAVIOUR: sha256 known-answer vectors ---- */
console.log('logbookMirror — sha256 (pure TS, must match FIPS vectors + node:crypto):');
check('sha256("") matches the FIPS empty vector',
  lib.sha256Hex('') === 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
check('sha256("abc") matches the FIPS vector',
  lib.sha256Hex('abc') === 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
check('sha256 multi-block vector',
  lib.sha256Hex('abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq') ===
    '248d6a61d20638b8e5c026930c3e6039a33ce45964ff2167f6ecedd419db06c1');
{
  const probe = 'Hangar 101 — espelho do registo · çãõ · ' + 'x'.repeat(500);
  check('sha256 agrees with node:crypto on a long UTF-8 string',
    lib.sha256Hex(probe) === crypto.createHash('sha256').update(probe, 'utf8').digest('hex'));
}

/* ---- 2. BEHAVIOUR: canonical extraction excludes sensitive fields ---- */
console.log('logbookMirror — canonical extraction (sensitive fields can never leak):');
const SECRET = {
  svg: 'SECRET_SIGNATURE_SVG_DATA',
  email: 'jane.secret@example.invalid',
  name: 'Jane Secretname',
  licence: 'LIC-SECRET-1234',
  initials: 'ZZ',
  date: '2026-01-15',
};
const blobV2 = {
  applicantName: 'Charles Applicant',
  fileNumber: 'F-9001',
  licenceType: 'M',
  signatories: [
    { id: '', slotNumber: 1, name: '', email: '', licenceNumber: '', initials: '', signatureSvg: '', dateSigned: '', status: 'DRAFT' },
    {
      id: 'sig_DB_2', slotNumber: 2, name: SECRET.name, email: SECRET.email,
      licenceNumber: SECRET.licence, initials: SECRET.initials,
      signatureSvg: SECRET.svg, dateSigned: SECRET.date, status: 'VERIFIED',
    },
  ],
  taskStateVersion: 2,
  taskStateById: {
    'ata05-01': {
      status: 'signed', dateCompleted: '2026-02-01', aircraftOrComponent: 'Cessna 172',
      regOrSerial: 'C-FABC', initials: 'CA',
      organisation: '', reference: '',
      selectedSignatoryIndex: 1, signedBySignatoryIndex: 1,
    },
    'ata12-03': {
      status: 'na', dateCompleted: '', aircraftOrComponent: '',
      regOrSerial: '', initials: '',
      organisation: '', reference: '',
      selectedSignatoryIndex: -1, signedBySignatoryIndex: -1,
    },
  },
};
const built = lib.mirrorPayloadFromBlob('lb_1', blobV2);
check('v2 blob builds a payload', !!built);
{
  const serialized = JSON.stringify(built.payload);
  for (const [label, secret] of Object.entries(SECRET)) {
    check(`payload contains NO signatory ${label}`, !serialized.includes(secret), `leaked: ${secret}`);
  }
  for (const field of ['signatureSvg', 'email', 'licenceNumber', 'dateSigned']) {
    check(`payload has no "${field}" key anywhere`, !serialized.includes(`"${field}"`));
  }
  check('payload shape: version 2 + logbookId + cover',
    built.payload.version === 2 && built.payload.logbookId === 'lb_1' &&
      built.payload.cover.applicantName === 'Charles Applicant' &&
      built.payload.cover.fileNumber === 'F-9001' &&
      built.payload.cover.licenceType === 'M');
  check('signatories are id references only ({slotNumber, signatoryId})',
    eq(built.payload.signatories, [{ slotNumber: 2, signatoryId: 'sig_DB_2' }]));
  check('task entry converted index -> DB signatory id',
    built.payload.taskStateById['ata05-01'].signedBySignatoryId === 'sig_DB_2' &&
      built.payload.taskStateById['ata05-01'].selectedSignatoryId === 'sig_DB_2');
  check('no orphans when every referenced slot has a DB signatory',
    built.orphans.length === 0);
}

/* ---- 3. BEHAVIOUR: v2 round-trip blob -> payload -> blob ---- */
console.log('logbookMirror — v2 round-trip:');
{
  const back = lib.payloadToTaskStateById(built.payload);
  check('round-trip taskStateById is identical to the blob original',
    eq(back, blobV2.taskStateById),
    `got ${JSON.stringify(back)}`);
}

/* ---- 4. BEHAVIOUR: legacy positional blob -> payload ---- */
console.log('logbookMirror — legacy positional blob:');
{
  const legacy = {
    applicantName: 'Legacy User',
    fileNumber: 'L-1',
    licenceType: 'M1/M2',
    signatories: [
      { id: 'sig_LEGACY_1', name: SECRET.name, email: SECRET.email, signatureSvg: SECRET.svg },
    ],
    taskStatus: Array(11).fill('pending'),
    dateCompleted: Array(11).fill(''),
    aircraftOrComponent: Array(11).fill(''),
    regOrSerial: Array(11).fill(''),
    initialsField: Array(11).fill(''),
    selectedSignatoryIndex: Array(11).fill(-1),
    signedBySignatoryIndex: Array(11).fill(-1),
  };
  legacy.taskStatus[1] = 'signed';
  legacy.dateCompleted[1] = '2025-03-04';
  legacy.signedBySignatoryIndex[1] = 0;
  const out = lib.mirrorPayloadFromBlob('lb_legacy', legacy);
  check('legacy blob builds a payload', !!out);
  check('legacy index 1 lands on LEGACY_TASK_IDS[1] (ata05-02), signed, with DB id',
    tasksLib.LEGACY_TASK_IDS[1] === 'ata05-02' &&
      out.payload.taskStateById['ata05-02']?.status === 'signed' &&
      out.payload.taskStateById['ata05-02']?.dateCompleted === '2025-03-04' &&
      out.payload.taskStateById['ata05-02']?.signedBySignatoryId === 'sig_LEGACY_1');
  check('legacy cover: M1/M2 normalizes to M (same rule as the UI load)',
    out.payload.cover.licenceType === 'M');
  check('legacy payload leaks no signatory secrets either',
    !JSON.stringify(out.payload).includes(SECRET.svg) &&
      !JSON.stringify(out.payload).includes(SECRET.email));
}

/* ---- 5. BEHAVIOUR: orphans — reported, never invented ---- */
console.log('logbookMirror — orphan signatory slots:');
{
  const slotToId = new Map([[1, 'sig_ONLY_1']]);
  const { payload, orphans } = lib.buildMirrorPayload({
    logbookId: 'lb_orphan',
    cover: { applicantName: '', fileNumber: '', licenceType: 'M' },
    taskStateById: {
      'ata05-01': {
        status: 'signed', dateCompleted: '2026-01-01', aircraftOrComponent: '',
        regOrSerial: '', initials: '',
        selectedSignatoryIndex: 3, signedBySignatoryIndex: 3, // slot 4: no DB signatory
      },
      'ata05-02': {
        status: 'signed', dateCompleted: '2026-01-02', aircraftOrComponent: '',
        regOrSerial: '', initials: '',
        selectedSignatoryIndex: 0, signedBySignatoryIndex: 0, // slot 1: sig_ONLY_1
      },
    },
    slotToId,
  });
  check('orphan entry is KEPT, with signedBySignatoryId = null',
    payload.taskStateById['ata05-01']?.status === 'signed' &&
      payload.taskStateById['ata05-01']?.signedBySignatoryId === null &&
      payload.taskStateById['ata05-01']?.selectedSignatoryId === null);
  check('orphan reported as { taskId, slotNumber }',
    eq(orphans, [{ taskId: 'ata05-01', slotNumber: 4 }]), JSON.stringify(orphans));
  check('known slot still resolves to its DB id',
    payload.taskStateById['ata05-02']?.signedBySignatoryId === 'sig_ONLY_1');
  check('no id was invented for the orphan slot (the only id in the payload is sig_ONLY_1)',
    payload.signatories.length === 1 &&
      payload.signatories[0].signatoryId === 'sig_ONLY_1' &&
      (JSON.stringify(payload).match(/sig_[A-Z_0-9]+/g) || []).every((m) => m === 'sig_ONLY_1'));
}

/* ---- 6. BEHAVIOUR: hash stability + tamper rejection ---- */
console.log('logbookMirror — content hash:');
{
  const p1 = built.payload;
  // Same content, different key insertion order at every level.
  const p2 = {
    signatories: p1.signatories.map((s) => ({ signatoryId: s.signatoryId, slotNumber: s.slotNumber })),
    taskStateById: Object.fromEntries(
      Object.entries(p1.taskStateById).map(([k, e]) => [k, {
        signedBySignatoryId: e.signedBySignatoryId, selectedSignatoryId: e.selectedSignatoryId,
        reference: e.reference, organisation: e.organisation,
        initials: e.initials, regOrSerial: e.regOrSerial,
        aircraftOrComponent: e.aircraftOrComponent, dateCompleted: e.dateCompleted,
        status: e.status,
      }]),
    ),
    cover: { licenceType: p1.cover.licenceType, fileNumber: p1.cover.fileNumber, applicantName: p1.cover.applicantName },
    logbookId: p1.logbookId,
    version: p1.version,
  };
  check('canonical JSON is key-order independent', lib.canonicalJson(p1) === lib.canonicalJson(p2));
  check('same content -> same hash regardless of key order',
    lib.mirrorContentHash(p1) === lib.mirrorContentHash(p2));
  const p3 = JSON.parse(JSON.stringify(p1));
  p3.cover.fileNumber = 'F-9002';
  check('different content -> different hash',
    lib.mirrorContentHash(p1) !== lib.mirrorContentHash(p3));
  const good = lib.mirrorContentHash(p1);
  check('verify: the correct hash is accepted', lib.verifyMirrorContentHash(p1, good) === true);
  check('verify: a tampered hash is rejected',
    lib.verifyMirrorContentHash(p1, good.replace(/.$/, good.endsWith('0') ? '1' : '0')) === false);
  check('verify: hash of OTHER content is rejected for this payload',
    lib.verifyMirrorContentHash(p1, lib.mirrorContentHash(p3)) === false);
  check('verify: non-string hash is rejected', lib.verifyMirrorContentHash(p1, 42) === false);
}

/* ---- 7. BEHAVIOUR: server-side normalization strips forged fields ---- */
console.log('logbookMirror — normalizeMirrorPayload (route boundary):');
{
  const forged = JSON.parse(JSON.stringify(built.payload));
  forged.signatories[0].name = SECRET.name;
  forged.signatories[0].signatureSvg = SECRET.svg;
  forged.cover.email = SECRET.email;
  forged.extraTopLevel = SECRET.svg;
  const normalized = lib.normalizeMirrorPayload(forged);
  const serialized = JSON.stringify(normalized);
  check('forged signatory/cover/top-level fields are dropped, never stored',
    !!normalized && !serialized.includes(SECRET.svg) &&
      !serialized.includes(SECRET.name) && !serialized.includes(SECRET.email) &&
      !serialized.includes('extraTopLevel'));
  check('normalization preserves the content hash (canonical content unchanged)',
    lib.mirrorContentHash(normalized) === lib.mirrorContentHash(built.payload));
  check('garbage payloads normalize to null',
    lib.normalizeMirrorPayload(null) === null &&
      lib.normalizeMirrorPayload('x') === null &&
      lib.normalizeMirrorPayload({}) === null &&
      lib.normalizeMirrorPayload({ logbookId: '' }) === null);
  check('untrusted blob garbage normalizes to null',
    lib.normalizeUiBlob(null) === null && lib.normalizeUiBlob(42) === null);
}

/* ---- 8. SOURCE: the route ---- */
console.log('source — /api/logbook/state route:');
{
  const route = fs.readFileSync('src/app/api/logbook/state/route.ts', 'utf8');
  check('route: session + ownership (mirrors signatories/list)',
    route.includes('getSessionUser') && route.includes('getOwnedLogbook') &&
      route.includes("status: 401") && route.includes("status: 404") &&
      route.includes("status: 403"));
  check('route: GET fail-soft on missing table (P2021 -> 200, mirrorAvailable: false, never 500)',
    route.includes("'P2021'") && route.includes('isMissingTableError') &&
      route.includes('mirrorAvailable: false'));
  check('route: PUT fail-soft on missing table (503 mirror unavailable)',
    route.includes("error: 'mirror unavailable'") && route.includes('status: 503'));
  check('route: server recomputes the hash and rejects mismatch with 400',
    route.includes('verifyMirrorContentHash') && route.includes('mirrorContentHash') &&
      route.includes("error: 'Content hash mismatch'") && route.includes('status: 400'));
  check('route: payload logbookId must match the route logbookId',
    route.includes('payload.logbookId !== logbookId'));
  check('route: 1 MB size cap -> 413',
    route.includes('MAX_PAYLOAD_BYTES = 1024 * 1024') && route.includes('status: 413'));
  check('route: upsert by logbookId',
    route.includes('.upsert(') && route.includes('where: { logbookId }'));
  check('route: TASK_RECORDS_IMPORTED written ONLY on the first snapshot',
    route.includes("action: 'TASK_RECORDS_IMPORTED'") &&
      route.includes('const isFirstSnapshot = !existing') &&
      route.includes('if (isFirstSnapshot)'));
  check('route: first-snapshot check happens BEFORE the upsert (transition null->exists)',
    route.indexOf('const isFirstSnapshot = !existing') !== -1 &&
      route.indexOf('const isFirstSnapshot = !existing') < route.indexOf('.upsert('));
  check('route: audit meta carries contentHash + taskCount + orphanCount',
    route.includes('contentHash,') && route.includes('taskCount: Object.keys(payload.taskStateById).length') &&
      route.includes('orphanCount'));
  check('route: payload is canonicalized server-side before storing',
    route.includes('normalizeMirrorPayload(b.payload)') && route.includes('canonicalJson(payload)'));
}

/* ---- 9. SOURCE: LogbookUI wiring ---- */
console.log('source — LogbookUI mirror integration:');
{
  const ui = fs.readFileSync('src/app/app/m/logbook/LogbookUI.tsx', 'utf8');
  check('UI: local save behaviour unchanged (same blob key, same write)',
    ui.includes("localStorage.setItem(") &&
      ui.includes("storageKey(logbookId, 'ui_v1')") &&
      ui.includes('taskStateVersion: 2'));
  check('UI: NO localStorage removal introduced (blob never deleted/downgraded)',
    !ui.includes('localStorage.removeItem'));
  check('UI: mirror PUT is guarded by hydration completion (never PUT the initial empty state)',
    ui.includes('if (mirrorHydratedRef.current)') &&
      ui.includes('mirrorHydratedRef.current = true'));
  check('UI: mirror PUT fires only when the canonical hash changed',
    ui.includes('hash !== lastMirroredHashRef.current') &&
      ui.includes('buildMirrorPayload') && ui.includes('mirrorContentHash'));
  check('UI: mirror PUT is debounced >= 2 s and fire-and-forget',
    ui.includes('scheduleMirrorPut') && ui.includes('}, 2000);'));
  check('UI: hydration from snapshot records the snapshot hash (no immediate re-PUT)',
    ui.includes('lastMirroredHashRef.current = snapshot.contentHash'));
  check('UI: hydration uses payload -> blob reverse mapping',
    ui.includes('payloadToTaskStateById(payload, idToIndex)'));
  check('UI: one-time import branch exists (local present + no snapshot)',
    ui.includes('localBlobPresentRef.current') &&
      ui.includes('apiPutLogbookState'));
  check('UI: mirror fetch helpers are fail-soft (never throw)',
    ui.includes('apiGetLogbookState') &&
      /async function apiPutLogbookState[\s\S]*?catch \{\s*return false;/.test(ui));
  check('UI: mirror attempt waits for the DB signatories (Step 4.3)',
    ui.includes('dbSignatoriesLoaded') && ui.includes('setDbSignatoriesLoaded(true)'));
}

/* ---- 10. SOURCE: schema + SQL ---- */
console.log('source — schema and owner SQL:');
{
  const schema = fs.readFileSync('prisma/schema.prisma', 'utf8');
  check('schema: LogbookSnapshot model with unique logbookId + cascade relation',
    schema.includes('model LogbookSnapshot') &&
      /logbookId\s+String\s+@unique/.test(schema) &&
      /model LogbookSnapshot \{[\s\S]*?onDelete: Cascade/.test(schema) &&
      /snapshot\s+LogbookSnapshot\?/.test(schema));
  const sqlPath = '../compass-qualidade/bloco4-crit2a-sql-e-reconciliacao-2026-12-04.sql';
  const sql = fs.readFileSync(sqlPath, 'utf8');
  check('SQL: idempotent CREATE TABLE + unique index + FK to Logbook',
    sql.includes('CREATE TABLE IF NOT EXISTS "LogbookSnapshot"') &&
      sql.includes('CREATE UNIQUE INDEX IF NOT EXISTS "LogbookSnapshot_logbookId_key"') &&
      sql.includes('REFERENCES "Logbook"("id")') &&
      sql.includes('ON DELETE CASCADE'));
  check('SQL: reconciliation covers snapshot count + ownerless logbooks (read-only)',
    sql.includes('COUNT(*) AS snapshots') && sql.includes('l."userId" IS NULL') &&
      !/^\s*(UPDATE|DELETE|INSERT)\s/im.test(sql.split('PARTE 2')[1] || ''));
}


/* ---- 11. DELTA FIX 1: undefined delegate == missing table ---- */
console.log('delta — FIX 1 (route delegate guard):');
{
  const route = fs.readFileSync('src/app/api/logbook/state/route.ts', 'utf8');
  const getSeg = route.slice(route.indexOf('export async function GET'), route.indexOf('export async function PUT'));
  const putSeg = route.slice(route.indexOf('export async function PUT'));
  check('FIX1: delegate obtained through a possibly-undefined helper',
    route.includes('function getSnapshotDelegate') &&
      route.includes('logbookSnapshot?: SnapshotDelegate') &&
      route.includes('): SnapshotDelegate | undefined'));
  check('FIX1: GET guards an undefined delegate exactly as missing-table (200, mirrorAvailable: false)',
    getSeg.includes('const delegate = getSnapshotDelegate(prisma);') &&
      /if \(!delegate\) \{\s*return NextResponse\.json\(\{ snapshot: null, mirrorAvailable: false \}\);/.test(getSeg));
  check('FIX1: PUT guards an undefined delegate exactly as missing-table (503 mirror unavailable)',
    putSeg.includes('const delegate = getSnapshotDelegate(prisma);') &&
      /if \(!delegate\) \{\s*return NextResponse\.json\(\s*\{ error: 'mirror unavailable' \},\s*\{ status: 503 \},?\s*\);/.test(putSeg));
  check('FIX1: both handlers guard (at least two if (!delegate) guards)',
    (route.match(/if \(!delegate\)/g) || []).length >= 2);
  check('FIX1: no unguarded dereference of a module-level snapshotDelegate remains',
    !route.includes('snapshotDelegate.findUnique') &&
      !route.includes('snapshotDelegate.upsert') &&
      !route.includes('await snapshotDelegate'));
}

/* ---- 12. DELTA FIX 5: hash guard is an exact statement pattern ---- */
console.log('delta — FIX 5 (route hash guard statement pattern):');
{
  const route = fs.readFileSync('src/app/api/logbook/state/route.ts', 'utf8');
  const guardPattern = /^\s*if \(!verifyMirrorContentHash\(payload, b\.contentHash\)\) \{$/m;
  check('FIX5: PUT hash guard is exactly `if (!verifyMirrorContentHash(...)) {` with no short-circuit prefix',
    guardPattern.test(route));
  check('FIX5: no && / || anywhere inside the hash-guard condition',
    !/if \([^\n)]*(?:&&|\|\|)[^\n)]*verifyMirrorContentHash/.test(route) &&
      !/if \([^\n)]*verifyMirrorContentHash[^\n)]*(?:&&|\|\|)/.test(route));
  // Mutation-2 class: guard disabled while all strings remain.
  const mutated = route.replace(
    'if (!verifyMirrorContentHash(payload, b.contentHash)) {',
    'if (false && !verifyMirrorContentHash(payload, b.contentHash)) {');
  check('FIX5: the Mutation-2 mutation (false && guard, strings intact) FAILS the pattern',
    mutated !== route && mutated.includes('verifyMirrorContentHash') &&
      mutated.includes("error: 'Content hash mismatch'") &&
      !guardPattern.test(mutated));
}

/* ---- 13. DELTA FIX 4: first-snapshot audit is atomic ---- */
console.log('delta — FIX 4 (atomic first-snapshot transaction):');
{
  const route = fs.readFileSync('src/app/api/logbook/state/route.ts', 'utf8');
  const txStart = route.indexOf('await prisma.$transaction(async (tx) =>');
  const txSeg = txStart === -1 ? '' : route.slice(txStart, route.indexOf('return NextResponse.json({ ok: true, contentHash })'));
  check('FIX4: PUT wraps its writes in prisma.$transaction', txStart !== -1);
  check('FIX4: inside the transaction, order is findUnique -> upsert -> conditional audit create',
    txSeg.indexOf('.findUnique(') !== -1 &&
      txSeg.indexOf('.findUnique(') < txSeg.indexOf('.upsert(') &&
      txSeg.indexOf('.upsert(') < txSeg.indexOf('tx.auditEvent.create('));
  check('FIX4: TASK_RECORDS_IMPORTED is created ONLY inside the transaction, guarded by isFirstSnapshot',
    (route.match(/action: 'TASK_RECORDS_IMPORTED'/g) || []).length === 1 &&
      txSeg.includes("action: 'TASK_RECORDS_IMPORTED'") &&
      txSeg.includes('const isFirstSnapshot = !existing;') &&
      txSeg.includes('if (isFirstSnapshot)'));
  check('FIX4: transaction failure surfaces (missing table -> 503, anything else rethrown, snapshot rolled back with it)',
    route.slice(txStart).includes('isMissingTableError(err)') &&
      route.slice(txStart).includes("error: 'mirror unavailable'") &&
      /catch \(err\) \{[\s\S]*?throw err;/.test(route.slice(txStart)));
  check('FIX4: no snapshot write or audit create remains outside the transaction in PUT',
    !route.slice(route.indexOf('export async function PUT'), txStart).includes('.upsert(') &&
      !route.slice(route.indexOf('export async function PUT'), txStart).includes('auditEvent.create'));
}

/* ---- 14. DELTA FIX 2: read failure != read-empty ---- */
console.log('delta — FIX 2 (signatory load + GET failure discrimination):');
{
  const ui = fs.readFileSync('src/app/app/m/logbook/LogbookUI.tsx', 'utf8');
  check('FIX2: apiGetLogbookState returns a discriminated result (ok:true snapshot | ok:false)',
    ui.includes('type ApiGetLogbookStateResult') &&
      ui.includes('| { ok: false }') &&
      ui.includes('if (!res.ok) return { ok: false };') &&
      ui.includes('snapshot: json.snapshot ?? null'));
  // Logic-level: the discrimination contract itself.
  const classify = (resOk, snapshot) => (resOk ? { ok: true, snapshot: snapshot ?? null } : { ok: false });
  check('FIX2 logic: failed fetch and successful empty read are distinguishable',
    classify(false, { payload: 1 }).ok === false &&
      classify(true, null).ok === true && classify(true, null).snapshot === null &&
      classify(true, { payload: 1 }).snapshot !== null);
  const sigStart = ui.indexOf('Step 4.3 — Load signatories from DB on open');
  const sigSeg = ui.slice(sigStart, ui.indexOf('CRIT-2 step (a) — server mirror: hydrate', sigStart));
  check('FIX2: Step 4.3 records SUCCESS separately (load-ok ref + loaded flag only on success)',
    sigSeg.includes('dbSignatoriesLoadOkRef.current = true;') &&
      sigSeg.includes('setDbSignatoriesLoaded(true);') &&
      sigSeg.indexOf('dbSignatoriesLoadOkRef.current = true;') < sigSeg.indexOf('setDbSignatoriesLoaded(true);'));
  check('FIX2: Step 4.3 records FAILURE separately and flips NO loaded flag on failure',
    sigSeg.includes('dbSignatoriesLoadOkRef.current = false;') &&
      sigSeg.includes('setDbSignatoriesLoadFailed(true);'));
  check('FIX2: Step 4.3 has no `finally` flipping the loaded flag either way',
    !sigSeg.includes('finally'));
  const mirStart = ui.indexOf('CRIT-2 step (a) — server mirror: hydrate');
  const mirSeg = ui.slice(mirStart, ui.indexOf('Delta fix (reviews 08 LOW', mirStart));
  check('FIX2: mirror effect aborts on { ok: false } WITHOUT flipping mirrorHydratedRef',
    mirSeg.includes('const result = await apiGetLogbookState(logbookId);') &&
      mirSeg.includes('if (!result.ok) {') &&
      mirSeg.indexOf('if (!result.ok) {') < mirSeg.indexOf('mirrorHydratedRef.current = true') &&
      !mirSeg.slice(mirSeg.indexOf('if (!result.ok) {'), mirSeg.indexOf('if (!result.ok) {') + 500)
        .includes('mirrorHydratedRef.current = true'));
  check('FIX2: mirror effect is gated on the signatory load having SUCCEEDED',
    mirSeg.includes('if (!dbSignatoriesLoadOkRef.current) return;') &&
      mirSeg.includes('if (dbSignatoriesLoadFailed) return;'));
  check('FIX2: a successful { snapshot: null } still reaches the import branch',
    mirSeg.includes('const snapshot = result.snapshot;') &&
      mirSeg.includes('} else if (localBlobPresentRef.current) {'));
}

/* ---- 15. DELTA FIX 3: import uses latest (post-await) state ---- */
console.log('delta — FIX 3 (one-time import rebuilt from latest state):');
{
  const ui = fs.readFileSync('src/app/app/m/logbook/LogbookUI.tsx', 'utf8');
  check('FIX3: a latest-state ref is reassigned on every render',
    ui.includes('const latestMirrorStateRef = useRef({') &&
      ui.includes('latestMirrorStateRef.current = {'));
  check('FIX3: a builder reads cover/task arrays/signatories from the latest ref',
    ui.includes('const buildMirrorPayloadFromLatest = () => {') &&
      ui.includes('const latest = latestMirrorStateRef.current;'));
  const mirStart = ui.indexOf('CRIT-2 step (a) — server mirror: hydrate');
  const mirSeg = ui.slice(mirStart, ui.indexOf('Delta fix (reviews 08 LOW', mirStart));
  const afterGet = mirSeg.slice(mirSeg.indexOf('await apiGetLogbookState(logbookId)'));
  check('FIX3: the import payload is built AFTER the GET resolves, from the latest ref',
    afterGet.includes('buildMirrorPayloadFromLatest()') &&
      !afterGet.includes('arraysToTaskStateById(') &&
      !afterGet.includes('cover: { applicantName, fileNumber, licenceType }'));
  check('FIX3: an edit during the GET/PUT window triggers an immediate follow-up PUT with the newer hash',
    afterGet.includes('const followUp = buildMirrorPayloadFromLatest();') &&
      afterGet.includes('followUpHash !== lastMirroredHashRef.current') &&
      afterGet.includes('scheduleMirrorPut(') &&
      afterGet.includes('followUp.payload'));
  // Logic-level: latest-ref semantics — a mutation during the await
  // window is visible to a builder that reads the ref afterwards.
  const latestRef = { current: { fileNumber: 'BEFORE' } };
  const buildFromLatest = () => latestRef.current.fileNumber;
  const capturedBeforeAwait = latestRef.current.fileNumber;
  latestRef.current = { fileNumber: 'EDITED-DURING-GET' };
  check('FIX3 logic: post-await ref read sees the in-window edit; the pre-await capture does not',
    buildFromLatest() === 'EDITED-DURING-GET' && capturedBeforeAwait === 'BEFORE');
}

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll CRIT-2a logbook-mirror checks passed.');
