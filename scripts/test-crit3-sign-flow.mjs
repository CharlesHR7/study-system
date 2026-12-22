/* CRIT-3 full fix (P0 Block 3, owner-approved 4 Dec 2026) — the local
   "Sign" button bypassed the audited remote signing flow.

   The fix: the button became "Request signature" (POST
   /api/sign-request/create, which now sends via the REAL Resend
   sender instead of the sendEmailDev console stub, and validates
   taskIds against the house task universe, deriving ata/title/
   taskText server-side); the signed state shown by LogbookUI is
   DERIVED from AuditEvent TASKS_SIGNED via the new read route
   GET /api/logbook/signed-tasks; local 'signed' marks without an
   AuditEvent stay legacy ("Local signature — not verified", outside
   the official count and print-as-signed).

   Method, in the house style (fabricated data only, no database):
   1. BEHAVIOUR: the REAL pure lib (src/lib/auditedSignatures.ts,
      transpiled) parses new payloads, ignores legacy positional
      payloads, tolerates mixed/malformed input, folds events into
      the derived map (earliest signing wins), builds the task
      universe from the REAL logbookTasks groups and builds request
      items from IDs (unknown ID → null).
   2. SOURCE assertions tie the behaviour to the real files: the
      create route sends via Resend (no sendEmailDev) and validates
      taskIds against the universe; the legacy send-verify sibling is
      on Resend too; the signed-tasks route has session + ownership
      and leaks no emails/SVGs; LogbookUI has NO path that sets a
      local 'signed' from a button, wires the request + read routes,
      and its audited signature image is NOT screen-only (it prints).

   Delta fix (reviews 05/08, 4 Dec 2026) adds section 5:
   - FIX 1 (05 MEDIUM-1): a failed Resend send (returned `error` OR
     thrown) must not be invisible — sign-request/create and the
     legacy signatory/[id]/send-verify delete their just-created row,
     write NO audit event, and return 502. Source-level assertions
     (ordering included: the 502 return precedes the audit write).
   - FIX 2 (08 LOW / 05 LOW-4): signedCount/totalApplicable must
     agree with display/print — an audited-signed row counts as
     signed AND applicable regardless of its local status. The
     derivation lives inline in useMemo (not extractable), so these
     are source-level assertions on the extracted memo blocks.

   Run from the repo root:  node scripts/test-crit3-sign-flow.mjs
*/
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'crit3-'));
for (const name of ['auditedSignatures', 'logbookTasks', 'logbookTasksEasa']) {
  const src = fs.readFileSync(`src/lib/${name}.ts`, 'utf8');
  const out = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  fs.writeFileSync(path.join(tmpDir, `${name}.js`), out);
}
const lib = require(path.join(tmpDir, 'auditedSignatures.js'));
const tasksLib = require(path.join(tmpDir, 'logbookTasks.js'));

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

/* ---- 1. BEHAVIOUR: parsing TASKS_SIGNED payloads ---- */
console.log('auditedSignatures — payload parsing:');
const NEW_PAYLOAD = JSON.stringify({
  tasks: [
    { taskId: 'ata05-01', ata: '05', title: 'Time limits & Maintenance checks', taskText: '100 hour check (general aviation aircraft)' },
    { taskId: 'ata12-03', ata: '12', title: 'Servicing', taskText: 'Check tire pressures' },
  ],
});
const LEGACY_PAYLOAD = JSON.stringify({
  tasks: [
    { rowIndex: 0, ata: '05', taskText: '100 hour check (general aviation aircraft)' },
    { rowIndex: 5, taskText: 'Inspection following lightning strike' },
  ],
});
const MIXED_PAYLOAD = JSON.stringify({
  tasks: [
    { rowIndex: 0, taskText: 'legacy item' },
    { taskId: 'ata32-09', ata: '32', title: 'Landing Gear', taskText: 'Bleed brakes' },
    { taskId: '', taskText: 'empty id' },
    { taskId: 42, taskText: 'numeric id' },
    'not-an-object',
    null,
  ],
});

check('new payload: both taskIds parsed',
  JSON.stringify(lib.parseSignedTaskIds(NEW_PAYLOAD)) ===
    JSON.stringify(['ata05-01', 'ata12-03']));
check('legacy payload: positional items are UNMAPPABLE → none parsed',
  lib.parseSignedTaskIds(LEGACY_PAYLOAD).length === 0);
check('mixed payload: only the valid taskId survives',
  JSON.stringify(lib.parseSignedTaskIds(MIXED_PAYLOAD)) === JSON.stringify(['ata32-09']));
check('malformed JSON → empty', lib.parseSignedTaskIds('{not json').length === 0);
check('null metaJson → empty', lib.parseSignedTaskIds(null).length === 0);
check('undefined metaJson → empty', lib.parseSignedTaskIds(undefined).length === 0);
check('payload without tasks array → empty',
  lib.parseSignedTaskIds(JSON.stringify({ nope: 1 })).length === 0);

/* ---- 2. BEHAVIOUR: folding events into the derived map ---- */
console.log('auditedSignatures — derived map:');
{
  const map = lib.collectAuditedSignatures([
    { metaJson: NEW_PAYLOAD, actorId: 'sig_A', createdAt: '2026-12-01T10:00:00.000Z' },
    { metaJson: LEGACY_PAYLOAD, actorId: 'sig_B', createdAt: '2026-12-02T10:00:00.000Z' },
    { metaJson: '{broken', actorId: 'sig_C', createdAt: '2026-12-03T10:00:00.000Z' },
  ]);
  check('map holds exactly the 2 new-format tasks', map.size === 2, `got ${map.size}`);
  check('signatoryId comes from the event actorId',
    map.get('ata05-01')?.signatoryId === 'sig_A');
  check('signedAt comes from the event createdAt',
    map.get('ata12-03')?.signedAt === '2026-12-01T10:00:00.000Z');

  const dup = lib.collectAuditedSignatures([
    { metaJson: NEW_PAYLOAD, actorId: 'sig_LATE', createdAt: new Date('2026-12-05T10:00:00.000Z') },
    { metaJson: NEW_PAYLOAD, actorId: 'sig_EARLY', createdAt: new Date('2026-12-01T10:00:00.000Z') },
  ]);
  check('duplicate coverage: the EARLIEST signing wins',
    dup.get('ata05-01')?.signatoryId === 'sig_EARLY');
  check('empty event list → empty map', lib.collectAuditedSignatures([]).size === 0);
}

/* ---- 3. BEHAVIOUR: task universe + request item building ---- */
console.log('auditedSignatures — universe from the real task groups:');
{
  const allGroups = ['m', 'e', 's', 'balloons'].flatMap((k) =>
    tasksLib.getLogbookTaskGroups(k),
  );
  const universe = lib.buildTaskUniverse(allGroups);
  check('universe covers the S logbook (490 unique tasks)',
    universe.size === 490, `got ${universe.size}`);
  check('universe item carries server-derived ata/title/taskText',
    universe.get('ata05-01')?.ata === '05' &&
      universe.get('ata05-01')?.taskText ===
        '100 hour check (general aviation aircraft)');

  const items = lib.buildSignRequestTaskItems(['ata05-01', 's-assembly-07'], universe);
  check('build items: known IDs → derived items',
    Array.isArray(items) && items.length === 2 &&
      items[1].taskId === 's-assembly-07' && items[1].taskText.length > 0);
  check('build items: unknown ID → null (whole request rejected)',
    lib.buildSignRequestTaskItems(['ata05-01', 'ata99-99'], universe) === null);
  check('build items: empty list → null',
    lib.buildSignRequestTaskItems([], universe) === null);
  check('build items: non-string ID → null',
    lib.buildSignRequestTaskItems([42], universe) === null);
  check('build items: non-array → null',
    lib.buildSignRequestTaskItems('ata05-01', universe) === null);

  // Balloons precedence: the route overlays the logbook's own licence
  // groups LAST, so a balloons logbook derives the legacy wording.
  const balloonsUniverse = lib.buildTaskUniverse(tasksLib.getLogbookTaskGroups('balloons'));
  check('balloons universe: legacy wording for ata05-02',
    balloonsUniverse.get('ata05-02')?.taskText ===
      'Involvement in A,B or C check (transport category aircraft)');
}

/* ---- 4. SOURCE assertions ---- */
console.log('source — routes and LogbookUI wiring:');
{
  const create = fs.readFileSync('src/app/api/sign-request/create/route.ts', 'utf8');
  check('create route: sends via the real Resend sender',
    create.includes("from '@/lib/resend'") && create.includes('resend.emails.send'));
  check('create route: sendEmailDev stub is GONE (no import, no call)',
    !create.includes("from '@/lib/email-dev'") && !/sendEmailDev\(/.test(create));
  check('create route: from address follows the sibling pattern',
    create.includes("process.env.RESEND_FROM || 'Hangar 101 <no-reply@hangar101.app>'"));
  check('create route: validates taskIds against the task universe',
    create.includes('buildTaskUniverse') &&
      create.includes('buildSignRequestTaskItems') &&
      create.includes('getLogbookTaskGroups') &&
      create.includes('status: 400'));
  check('create route: payload is the server-derived items',
    create.includes('payloadJson: JSON.stringify({ tasks: items })'));
  check('create route: keeps session + ownership + VERIFIED checks',
    create.includes('getSessionUser') && create.includes('getOwnedLogbook') &&
      create.includes("signatory.status !== 'VERIFIED'"));
  check('create route: keeps the TASK_SIGNATURE_REQUEST_SENT audit event',
    create.includes("'TASK_SIGNATURE_REQUEST_SENT'"));

  const legacyVerify = fs.readFileSync('src/app/api/signatory/[id]/send-verify/route.ts', 'utf8');
  check('legacy [id]/send-verify: also on Resend, stub gone',
    legacyVerify.includes('resend.emails.send') &&
      !legacyVerify.includes("from '@/lib/email-dev'") &&
      !/sendEmailDev\(/.test(legacyVerify));

  const read = fs.readFileSync('src/app/api/logbook/signed-tasks/route.ts', 'utf8');
  check('signed-tasks route: session + ownership (mirrors signatories/list)',
    read.includes('getSessionUser') && read.includes('getOwnedLogbook') &&
      read.includes("status: 401") && read.includes("status: 403"));
  check('signed-tasks route: derives from TASKS_SIGNED events + open requests',
    read.includes("action: 'TASKS_SIGNED'") && read.includes('collectAuditedSignatures') &&
      read.includes('usedAt: null'));
  check('signed-tasks route: no emails / SVGs leak',
    !read.includes('signatureSvg') && !read.includes('.email'));

  const ui = fs.readFileSync('src/app/app/m/logbook/LogbookUI.tsx', 'utf8');
  check('LogbookUI: NO code path sets a local signed status',
    !/setRowStatus\([^)]*'signed'\)/.test(ui));
  check('LogbookUI: the old disabled "Sign" button is gone',
    !/>Sign<\/button>/.test(ui) && !ui.includes('Signing from this screen is disabled'));
  check('LogbookUI: "Request signature" button wired to the create route',
    ui.includes('Request signature') && ui.includes('/api/sign-request/create'));
  check('LogbookUI: fetches the derived signed state',
    ui.includes('/api/logbook/signed-tasks') && ui.includes('auditedSigned'));
  check('LogbookUI: pending requests surface as "Awaiting signature" / "Resend request"',
    ui.includes('Awaiting signature') && ui.includes('Resend request'));
  check('LogbookUI: legacy seal preserved ("Local signature — not verified")',
    ui.includes('Local signature — not verified'));
  check('LogbookUI: audited signature image is NOT screen-only (it prints)',
    ui.includes('auditedSigSvg') &&
      ui.includes('src={`data:image/svg+xml;utf8,${encodeURIComponent(auditedSigSvg)}`}'));
  check('LogbookUI: audited rows lock Undo (revocation not available)',
    ui.includes('revocation is not available'));
}

/* ---- 5. DELTA FIX (reviews 05/08): send-failure guard + count honesty ---- */
console.log('delta — FIX 1: Resend failure is not invisible (05 MEDIUM-1):');
{
  const create = fs.readFileSync('src/app/api/sign-request/create/route.ts', 'utf8');
  check('create route: inspects the SDK result ({ data, error }, no throw on API error)',
    create.includes('const { error } = await resend.emails.send') &&
      create.includes('if (error) sendFailed = true'));
  check('create route: a THROWN send also fails (try/catch around the send)',
    /try \{\s*const \{ error \} = await resend\.emails\.send/.test(create) &&
      create.includes('} catch {'));
  check('create route: on failure the just-created request row is deleted',
    create.includes('prisma.taskSignatureRequest.delete') &&
      create.includes('where: { id: reqRecord.id }'));
  check('create route: on failure → 502 with a clear message',
    create.includes('status: 502') &&
      create.includes('Could not send the signature request email — please try again'));
  check('create route: the 502 return precedes the audit write (no SENT event on failure)',
    create.indexOf('status: 502') !== -1 &&
      create.indexOf('status: 502') < create.indexOf("action: 'TASK_SIGNATURE_REQUEST_SENT'"));
  check('create route: success path unchanged (ok:true still returned)',
    create.includes('return NextResponse.json({ ok: true })'));

  const legacyVerify = fs.readFileSync('src/app/api/signatory/[id]/send-verify/route.ts', 'utf8');
  check('legacy [id]/send-verify: inspects the SDK result + catches throws',
    legacyVerify.includes('const { error } = await resend.emails.send') &&
      legacyVerify.includes('if (error) sendFailed = true') &&
      /try \{\s*const \{ error \} = await resend\.emails\.send/.test(legacyVerify) &&
      legacyVerify.includes('} catch {'));
  check('legacy [id]/send-verify: on failure its verification row is deleted',
    legacyVerify.includes('prisma.signatoryVerificationRequest.delete') &&
      legacyVerify.includes('where: { id: verify.id }'));
  check('legacy [id]/send-verify: on failure → 502, before the audit write',
    legacyVerify.includes('status: 502') &&
      legacyVerify.includes('Could not send the verification email — please try again') &&
      legacyVerify.indexOf('status: 502') < legacyVerify.indexOf("action: 'SIGNATORY_VERIFY_SENT'"));
  check('legacy [id]/send-verify: success path unchanged (ok:true still returned)',
    legacyVerify.includes('return NextResponse.json({ ok: true })'));
}

console.log('delta — FIX 2: counts agree with display/print (08 LOW / 05 LOW-4):');
{
  const ui = fs.readFileSync('src/app/app/m/logbook/LogbookUI.tsx', 'utf8');
  const memoBlock = (name) =>
    ui.match(new RegExp(`const ${name} = useMemo\\([\\s\\S]*?\\);`))?.[0] ?? '';
  const applicableBlock = memoBlock('totalApplicable');
  const signedBlock = memoBlock('signedCount');
  const localBlock = memoBlock('localSignedCount');

  check('display premise: an audited-signed row reads "Signed" regardless of local status',
    ui.includes("if (auditedSigned.has(taskId)) return 'Signed';"));
  check('totalApplicable: audited-signed rows are applicable even when locally na',
    applicableBlock.includes("s !== 'na' || auditedSigned.has(TASK_IDS[i])"),
    `block: ${applicableBlock.slice(0, 120)}`);
  check('signedCount: audited-signed rows count signed with NO local-status condition',
    signedBlock.includes('auditedSigned.has(TASK_IDS[i])') && !signedBlock.includes("'na'"),
    `block: ${signedBlock.slice(0, 120)}`);
  check('localSignedCount: unchanged (local signed marks without an AuditEvent)',
    localBlock.includes("s === 'signed' && !auditedSigned.has(TASK_IDS[i])"));
  check('progress percent still derives from signedCount / totalApplicable',
    ui.includes('Math.round((signedCount / totalApplicable) * 100)'));
}

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll CRIT-3 sign-flow checks passed.');
