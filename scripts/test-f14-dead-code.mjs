/* Mission 4 · F14 (remaining) — dead code / dangerous helper cleanup.
   (a) src/lib/getUserEmailServer.ts resolved "the current user" from
       an UNSIGNED cookie (`ameone_email`) or the `x-ameone-email`
       header. It had ZERO callers in src/ (verified by grep before
       deletion); left in place it was a future identity-bypass trap.
       → deleted. This guard fails if it ever comes back or is imported.
   (b) ROUTES.regsCars / ROUTES.regsStandards had zero usages (the
       /app/regs/cars|standards pages are redirects to /app/regs since
       lote 2) → constants removed; the redirects themselves stay.
   (c) Credit models (CreditAccount, CreditLedger, Entitlement) are
       NOT removed here: dropping a model is a migration, deferred to
       the next planned schema migration (auditor's recommendation).
       This guard pins that they are still present — removal must come
       WITH that migration, never as a casual edit. (Note: Entitlement
       is still READ by /api/me/student; CreditAccount/CreditLedger
       have no application references at all.)
   Run from the repo root:  node scripts/test-f14-dead-code.mjs
*/
import fs from 'node:fs';
import path from 'node:path';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(ts|tsx)$/.test(e.name)) out.push(p);
  }
  return out;
}
const srcFiles = walk('src');

console.log('(a) dangerous helper deleted, with no callers anywhere in src/:');
check('src/lib/getUserEmailServer.ts does not exist', !fs.existsSync('src/lib/getUserEmailServer.ts'));
check(
  'no file in src/ references getUserEmailServer',
  !srcFiles.some((f) => fs.readFileSync(f, 'utf8').includes('getUserEmailServer')),
);
check(
  "no file in src/ reads the unsigned 'ameone_email' cookie / 'x-ameone-email' header",
  !srcFiles.some((f) => /ameone_email|x-ameone-email/.test(fs.readFileSync(f, 'utf8'))),
);

console.log('(b) dead REGS route constants removed; redirects intact:');
const routes = fs.readFileSync('src/lib/routes.ts', 'utf8');
check('regsCars constant gone', !/regsCars\s*:/.test(routes));
check('regsStandards constant gone', !/regsStandards\s*:/.test(routes));
check('ROUTES.regs itself still exists (the redirect target)', /regs: '\/app\/regs'/.test(routes));
for (const p of ['src/app/app/regs/cars/page.tsx', 'src/app/app/regs/standards/page.tsx']) {
  check(`${p} still redirects to /app/regs`, /redirect\(ROUTES\.regs\)/.test(fs.readFileSync(p, 'utf8')));
}
check(
  'no file in src/ uses ROUTES.regsCars/regsStandards',
  !srcFiles.some((f) => /ROUTES\.regs(Cars|Standards)/.test(fs.readFileSync(f, 'utf8'))),
);

console.log('(c) credit models retained pending the planned migration (decision, not oversight):');
const schema = fs.readFileSync('prisma/schema.prisma', 'utf8');
for (const model of ['CreditAccount', 'CreditLedger', 'Entitlement']) {
  check(`model ${model} still in schema`, new RegExp(`model ${model} \\{`).test(schema));
}
check(
  'CreditAccount/CreditLedger have no application references (schema relations only)',
  !srcFiles.some((f) => /creditAccount|creditLedger/.test(fs.readFileSync(f, 'utf8'))),
);
check(
  'Entitlement is still READ by /api/me/student (why it is not dead weight to drop casually)',
  /prisma\.entitlement\.findMany/.test(fs.readFileSync('src/app/api/me/student/route.ts', 'utf8')),
);

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll F14 checks passed.');
