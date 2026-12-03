/* Mission 4 · F7 guard (partial closure): TypeScript validation is
   restored — next.config.ts must NOT suppress type errors again,
   and the real fixes that made `tsc --noEmit` clean stay in place:
   - no duplicate keys left in the i18n dictionaries (TS1117)
   - no phantom Prisma fields (HubModerator.createdAt,
     Signatory.signatureUpdatedAt — the F2 class of runtime 500)
   - page params follow the Next 15 Promise pattern
   ESLint debt (107 errors, mostly no-explicit-any) is documented in
   the Mission 4 register; eslint.ignoreDuringBuilds stays until that
   sweep happens — this script pins that the TS half never regresses.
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
check('getUserEmailServer awaits cookies()/headers() (Next 15)',
  /\(await cookies\(\)\)/.test(fs.readFileSync('src/lib/getUserEmailServer.ts', 'utf8')));
for (const p of ['src/app/question/[id]/page.tsx', 'src/app/sign/[token]/page.tsx', 'src/app/signatory/verify/[token]/page.tsx']) {
  check(`${p} uses Promise params`, /params: Promise<\{/.test(fs.readFileSync(p, 'utf8')));
}
for (const p of ['src/app/app/regs/cars/page.tsx', 'src/app/app/regs/standards/page.tsx']) {
  check(`${p} is a real module (redirect, not the TODO stub)`, /redirect\(ROUTES\.regs\)/.test(fs.readFileSync(p, 'utf8')));
}

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll F7 (TS half) checks passed.');
