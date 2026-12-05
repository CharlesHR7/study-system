/* One-time stock scrub for stored signature SVGs (CRIT-4 full fix,
   P0 Block 2, owner-approved 4 Dec 2026) — standalone runner for the
   REAL lib functions (src/lib/signature-scrub.ts +
   src/lib/signature-svg.ts, transpiled with the typescript package,
   house style).

   It runs against whatever DATABASE_URL points at, and that URL
   MUST be a Postgres URL — the Prisma schema's provider is
   postgresql, so a SQLite `file:` URL (e.g. a stale local .env
   pointing at a dev.db) fails at client startup; there is no local
   dev.db default in the current house state. PRODUCTION execution
   is EXCLUSIVELY through the admin vehicle
   (POST /api/admin/signature-svg-scrub, page
   /app/admin/signature-scrub); do NOT point this script at the
   production database directly.

   Default = inventory (dry-run): prints the classification report,
   writes NOTHING. `--apply` applies the scrub: canonicalizable rows
   are rewritten to their canonical form, invalid rows are cleared
   (VERIFIED → DRAFT), each change writes an AuditEvent. Idempotent.

   Run from the repo root:
     node scripts/scrub-signature-svgs.mjs           # inventory only
     node scripts/scrub-signature-svgs.mjs --apply   # apply
*/
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');
const { PrismaClient } = require('@prisma/client');

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sigscrub-'));
for (const name of ['signature-svg', 'signature-scrub']) {
  const src = fs.readFileSync(`src/lib/${name}.ts`, 'utf8');
  const out = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  fs.writeFileSync(path.join(tmpDir, `${name}.js`), out);
}
const scrub = require(path.join(tmpDir, 'signature-scrub.js'));

const apply = process.argv.includes('--apply');

// The whole run is guarded: an unreachable or mismatched DATABASE_URL
// (e.g. a stale SQLite `file:` URL against the postgresql schema)
// makes PrismaClient throw PrismaClientInitializationError — report
// it as one clean line and exit 1, never as a stack dump.
let prisma;
try {
  prisma = new PrismaClient();
  const report = apply
    ? await scrub.applySignatureScrub(prisma)
    : await scrub.inventorySignatureStock(prisma);

  console.log(apply ? 'Signature SVG scrub — APPLY' : 'Signature SVG scrub — INVENTORY (dry-run, no writes)');
  console.log(
    `total=${report.counts.total} already-canonical=${report.counts.alreadyCanonical} ` +
      `canonicalizable=${report.counts.canonicalizable} invalid=${report.counts.invalid}`,
  );
  for (const r of report.rows) {
    console.log(
      `  slot ${r.slotNumber} [${r.status}] ${r.name || '(no name)'} len=${r.length} ` +
        `verdict=${r.verdict} canonicalLength=${r.canonicalLength ?? '—'} id=${r.id} logbook=${r.logbookId}`,
    );
  }
  if (report.applied) {
    console.log(
      `applied: canonicalized=${report.applied.canonicalized} invalidated=${report.applied.invalidated}`,
    );
  }
} catch (err) {
  const firstLine = String(err?.message ?? err).split('\n').find((l) => l.trim()) ?? 'unknown error';
  console.error(
    `Signature SVG scrub failed: ${firstLine.trim()} — check DATABASE_URL (a reachable Postgres URL is required).`,
  );
  process.exitCode = 1;
} finally {
  if (prisma) await prisma.$disconnect().catch(() => {});
}
