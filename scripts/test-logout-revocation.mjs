/* Mission 4 · F10 regression guard: POST /api/auth/logout must revoke
   the session server-side (delete the Session row) when the cookie
   verifies, BEFORE clearing the cookie — and must stay fail-soft
   (no cookie / bad signature / DB error never breaks logout).
   Source-level guard (the route needs a live session + DB to run).
   Run from the repo root:  node scripts/test-logout-revocation.mjs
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

const route = fs.readFileSync('src/app/api/auth/logout/route.ts', 'utf8');

check('route reads the session cookie', /cookies\(\)\)\.get\('ameone_session'\)/.test(route));
check('route verifies the signed cookie before trusting it', /verifySignedSession\(raw\)/.test(route));
check('route deletes the Session row for the verified id', /prisma\.session\.deleteMany\(\{ where: \{ id: sessionId \} \}\)/.test(route));
check('revocation happens before the cookie is cleared', route.indexOf('prisma.session.deleteMany') < route.indexOf("res.cookies.set('ameone_session', ''"));
check('revocation is fail-soft (wrapped in try/catch)', /try \{[\s\S]*prisma\.session\.deleteMany[\s\S]*\} catch/.test(route));
check('cookie is still cleared with an expired date', /expires: new Date\(0\)/.test(route));
check('post-logout redirect still only allows internal paths', /startsWith\('\/'\) && !nextParam\.startsWith\('\/\/'\)/.test(route));

// Why deleting the row is sufficient: every API resolves the session
// through getSessionUser, which looks the row up in the DB.
const serverAuth = fs.readFileSync('src/lib/serverAuth.ts', 'utf8');
check('getSessionUser consults the Session row in the DB', /prisma\.session\.findUnique\(\{ where: \{ id: sessionId \} \}\)/.test(serverAuth));

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll F10 checks passed.');
