/* Release-note destination validation (owner-approved widening,
   Dec 4 2026) — tests for isValidReleaseTarget /
   PUBLIC_RELEASE_TARGETS / notificationTarget /
   parseNotificationParams in src/lib/notifications.ts, with
   FABRICATED data only (no database, no network).
   notifications.ts imports 'server-only' and '@/lib/prisma'; both
   requires are rewritten to inert /tmp stubs so the pure functions
   can load without a real DB.
   Run from the repo root:  node scripts/test-release-target.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

fs.writeFileSync('/tmp/stub-server-only.cjs', 'module.exports = {};\n');
fs.writeFileSync(
  '/tmp/stub-prisma.cjs',
  'module.exports = { prisma: {} };\n',
);
{
  const src = fs.readFileSync('src/lib/notifications.ts', 'utf8');
  const out = ts
    .transpileModule(src, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
    })
    .outputText.replace('require("server-only")', 'require("/tmp/stub-server-only.cjs")')
    .replace('require("@/lib/prisma")', 'require("/tmp/stub-prisma.cjs")');
  fs.writeFileSync('/tmp/notifications.cjs', out);
}
const lib = require('/tmp/notifications.cjs');

let failures = 0;
let total = 0;
function check(label, cond, extra = '') {
  total += 1;
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}
const valid = (v) => lib.isValidReleaseTarget(v) === true;
const invalid = (v) => lib.isValidReleaseTarget(v) === false;
const show = (v) => (typeof v === 'string' ? JSON.stringify(v) : String(v));

/* ---- the whitelist constant itself ---- */
console.log('PUBLIC_RELEASE_TARGETS:');
const EXPECTED = [
  '/',
  '/pricing',
  '/instructions',
  '/help',
  '/about',
  '/terms',
  '/privacy',
  '/feedback',
  '/become-ame',
  '/become-ap',
  '/become-mma',
];
check('exported as an array of exactly 11 entries', Array.isArray(lib.PUBLIC_RELEASE_TARGETS) && lib.PUBLIC_RELEASE_TARGETS.length === 11);
check(
  'contents match the approved list exactly, in order',
  JSON.stringify(lib.PUBLIC_RELEASE_TARGETS) === JSON.stringify(EXPECTED),
  `got ${JSON.stringify(lib.PUBLIC_RELEASE_TARGETS)}`,
);
check(
  'list is frozen at runtime (Object.isFrozen)',
  Object.isFrozen(lib.PUBLIC_RELEASE_TARGETS) === true,
);
{
  // In strict mode (transpiled CJS runs sloppy unless the module opts
  // in, and .mjs test code is strict) push on a frozen array throws;
  // either way the membership must not change.
  let threw = false;
  try {
    lib.PUBLIC_RELEASE_TARGETS.push('/evil-pushed');
  } catch {
    threw = true;
  }
  check(
    'push attempt does not change membership',
    lib.PUBLIC_RELEASE_TARGETS.length === 11 &&
      !lib.PUBLIC_RELEASE_TARGETS.includes('/evil-pushed'),
    `threw=${threw} length=${lib.PUBLIC_RELEASE_TARGETS.length}`,
  );
  check(
    "'/evil-pushed' is still an invalid target after the push attempt",
    invalid('/evil-pushed'),
  );
}

/* ---- whitelist paths accepted ---- */
console.log('whitelist paths accepted:');
for (const p of EXPECTED) check(`valid: ${show(p)}`, valid(p));

/* ---- /app rule unchanged ---- */
console.log('/app paths still accepted:');
for (const p of ['/app', '/app/', '/app/logbook', '/app/history', '/app/hub-one/queue'])
  check(`valid: ${show(p)}`, valid(p));

/* ---- hostile / invalid inputs rejected ---- */
console.log('hostile/invalid inputs rejected:');
const REJECTED = [
  'https://evil.com',
  'http://evil.com',
  '//evil.com',
  '///pricing',
  '/\\evil',
  '\\/pricing',
  '/pricing/',
  '/pricing//',
  '/pricing?x=1',
  '/pricing#frag',
  '/pricing%2f..',
  '/%2e%2e/admin',
  '/app/../pricing',
  '/app//x',
  '/app/x?y=1',
  '/PRICING',
  '/Pricing',
  ' /pricing',
  '/pricing ',
  '/pricing\n',
  '',
  null,
  undefined,
  42,
  {},
  '/become-ame/',
  '/become-ame/extra',
  '/unknown',
  '/appx',
  '/appx/y',
];
for (const v of REJECTED) check(`rejected: ${show(v)}`, invalid(v), `got ${lib.isValidReleaseTarget(v)}`);

/* ---- notificationTarget fallback (fabricated rows, DB-free) ---- */
console.log('notificationTarget fallback:');
const row = (target) => ({
  kind: 'release',
  postId: null,
  aircraft: null,
  params: target === undefined ? { tpl: 'release' } : { tpl: 'release', target },
});
check(
  "release → whitelisted '/pricing' passes through",
  lib.notificationTarget(row('/pricing')) === '/pricing',
);
check(
  "release → whitelisted '/' passes through",
  lib.notificationTarget(row('/')) === '/',
);
check(
  "release → '/app/logbook' passes through",
  lib.notificationTarget(row('/app/logbook')) === '/app/logbook',
);
check(
  'release → hostile target falls back to /app/hub-one',
  lib.notificationTarget(row('https://evil.com')) === '/app/hub-one',
);
check(
  "release → '/pricing/' (trailing slash) falls back to /app/hub-one",
  lib.notificationTarget(row('/pricing/')) === '/app/hub-one',
);
check(
  'release → no stored target falls back to /app/hub-one',
  lib.notificationTarget(row(undefined)) === '/app/hub-one',
);

/* ---- parseNotificationParams keeps/discards by the same rule ---- */
console.log('parseNotificationParams:');
const parsedOk = lib.parseNotificationParams(JSON.stringify({ tpl: 'release', target: '/instructions' }));
check("params keep whitelisted '/instructions'", parsedOk?.target === '/instructions');
const parsedBad = lib.parseNotificationParams(JSON.stringify({ tpl: 'release', target: '/instructions/' }));
check("params discard '/instructions/' (target undefined)", parsedBad?.target === undefined);
const parsedExt = lib.parseNotificationParams(JSON.stringify({ tpl: 'release', target: '//evil.com' }));
check("params discard '//evil.com' (target undefined)", parsedExt?.target === undefined);

console.log(`\n${total - failures}/${total} checks passed.`);
if (failures > 0) {
  console.log(`${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('All release-target checks passed.');
