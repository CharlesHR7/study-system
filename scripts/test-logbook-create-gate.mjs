/* Mission 4 · F5 regression guard: POST /api/logbook/create must gate
   logbook CREATION on the server-side logbook entitlement (the house
   pattern: getUserAccess + canAccessModule(access, '<lic>.logbook')),
   returning 403 without it — while preserving the session check and
   the "existing logbook is returned" ownership behaviour.
   Source-level guard (the route needs a live session + DB to run).
   Run from the repo root:  node scripts/test-logbook-create-gate.mjs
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

const route = fs.readFileSync('src/app/api/logbook/create/route.ts', 'utf8');
const serverAuth = fs.readFileSync('src/lib/serverAuth.ts', 'utf8');

check('route still requires a session first (401)', /getSessionUser\(\)/.test(route) && /status: 401/.test(route));
check('route resolves server access via getUserAccess', /getUserAccess\(user\)/.test(route));
check("per-licence gate uses canAccessModule '<licenceKey>.logbook'", /canAccessModule\(access, `\$\{licenceKey\}\.logbook`\)/.test(route));
check('gate failure returns 403', /status: 403/.test(route));
check('no-licence path requires logbook on ANY licence', /Object\.values\(access\.licenseEntitlements\)\.some\(\(e\) => e\.logbook\)/.test(route));
check('existing logbook is still returned before the gate (ownership preserved)', route.indexOf('prisma.logbook.findFirst') < route.indexOf('canAccessModule(access'));
check('creation still binds the logbook to the session user', /data: \{ userId: user\.id, licenceKey \}/.test(route));

// The reused pattern itself: canAccessModule maps '<lic>.logbook' to
// the entitlement's logbook flag (and nothing else grants it here).
check(
  "serverAuth.canAccessModule: moduleId 'logbook' → exp.logbook",
  /if \(moduleId === 'logbook'\) return !!exp\.logbook;/.test(serverAuth),
);

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll F5 checks passed.');
