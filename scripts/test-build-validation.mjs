/* Mission 4 · F7 guard (partial closure): TypeScript validation is
   restored — next.config.ts must NOT suppress type errors again,
   and the real fixes that made `tsc --noEmit` clean stay in place:
   - no duplicate keys left in the i18n dictionaries (TS1117)
   - no phantom Prisma fields (HubModerator.createdAt,
     Signatory.signatureUpdatedAt — the F2 class of runtime 500)
   - page params follow the Next 15 Promise pattern
   ESLint debt (98 errors after lote 12: 94× no-explicit-any + 4×
   no-assign-module-variable) is documented in the Mission 4
   register; eslint.ignoreDuringBuilds stays until that sweep
   happens — this script pins that the TS half never regresses and
   that the lote-12 safe lint subset (unused-vars, unescaped
   entities) stays fixed without eslint-disable suppressions.
   Run from the repo root:  node scripts/test-build-validation.mjs
   (the full proof is `npx tsc --noEmit` exiting 0 — run it too.)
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

const cfg = fs.readFileSync('next.config.ts', 'utf8').replace(/\/\/[^\n]*/g, '');
check('typescript.ignoreBuildErrors is GONE from next.config.ts', !/ignoreBuildErrors/.test(cfg));
check('F8 headers() still present', /async headers\(\)/.test(cfg));

const i18n = fs.readFileSync('src/lib/i18n.tsx', 'utf8');
for (const key of ['hbQueueTitle', 'hbQueueEmpty', 'hbQueueDismiss']) {
  const n = (i18n.match(new RegExp(`^    ${key}:`, 'gm')) || []).length;
  check(`i18n key '${key}' appears exactly once per language (3)`, n === 3, `got ${n}`);
}
check("i18n gained the missing 'fmQueueReplyBadge' key (×3 languages)",
  (i18n.match(/fmQueueReplyBadge:/g) || []).length === 3);

check('moderators page orders HubModerator by appointedAt (schema field)',
  /orderBy: \{ appointedAt: 'desc' \}/.test(fs.readFileSync('src/app/app/admin/moderators/page.tsx', 'utf8')));
check('signatory verify no longer writes phantom signatureUpdatedAt',
  !/signatureUpdatedAt/.test(fs.readFileSync('src/app/api/signatory/verify/route.ts', 'utf8')));
check('getUserEmailServer stays DELETED (F14 — unsigned-cookie identity helper, no callers)',
  !fs.existsSync('src/lib/getUserEmailServer.ts'));
for (const p of ['src/app/question/[id]/page.tsx', 'src/app/sign/[token]/page.tsx', 'src/app/signatory/verify/[token]/page.tsx']) {
  check(`${p} uses Promise params`, /params: Promise<\{/.test(fs.readFileSync(p, 'utf8')));
}
for (const p of ['src/app/app/regs/cars/page.tsx', 'src/app/app/regs/standards/page.tsx']) {
  check(`${p} is a real module (redirect, not the TODO stub)`, /redirect\(ROUTES\.regs\)/.test(fs.readFileSync(p, 'utf8')));
}

// F7-lint safe subset (lote 12): real fixes, no suppressions.
check('forgot-password uses optional catch binding (no unused `e`)',
  /} catch \{/.test(fs.readFileSync('src/app/api/auth/forgot-password/route.ts', 'utf8')));
check('entitlementsClient dead emptyState helper stays removed',
  !/emptyState/.test(fs.readFileSync('src/lib/entitlementsClient.ts', 'utf8')));
check('forum search strips its score without the flagged omit-pattern',
  !/_s/.test(fs.readFileSync('src/lib/forum/server.ts', 'utf8')));
for (const p of ['src/app/app/e/page.tsx', 'src/app/app/m/page.tsx', 'src/app/app/s/page.tsx']) {
  check(`${p} no longer imports unused ClipboardList`, !/ClipboardList/.test(fs.readFileSync(p, 'utf8')));
}
check('hub-one new page no longer declares unused isNeutral',
  !/isNeutral/.test(fs.readFileSync('src/app/app/hub-one/[aircraft]/new/page.tsx', 'utf8')));
check('admin news escapes the reader apostrophe (&rsquo;)',
  fs.readFileSync('src/app/app/admin/news/page.tsx', 'utf8').includes('reader&rsquo;s'));

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll F7 (TS half) checks passed.');
