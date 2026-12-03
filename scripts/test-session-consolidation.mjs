/* Mission 4 · F9 — gradual consolidation of session resolution.
   BEFORE: the sequence "signed cookie → Session row in DB → expiry →
   user" was implemented in 22 places: serverAuth.getSessionUser,
   hub getHubUser, 10 inline copies (checkout, contact, feedback,
   me/student, me/account, me/billing-portal, me/password, me/profile,
   entitlements/set-plan, auth/me), 7 byte-identical adminUser() copies
   in api/admin/*, upload-token's isAdminRequest, plus 2 legitimate
   variants (admins ownerUser, releases adminCheck).
   AFTER: one shared family in src/lib/serverAuth.ts —
   getSessionUser / getSessionUserId / getAdminUser — plus 3 documented
   variants (getHubUser profile shape, ownerUser owner-only gate,
   adminCheck tri-state). auth/logout keeps verifySignedSession for
   REVOCATION (F10), which is not identity resolution.
   This guard fails if a migrated file regains an inline copy, or if a
   variant disappears without the semantics being preserved elsewhere.
   Run from the repo root:  node scripts/test-session-consolidation.mjs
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
const read = (p) => fs.readFileSync(p, 'utf8');
const INLINE = /verifySignedSession/;

console.log('shared helpers exist in serverAuth.ts:');
const sa = read('src/lib/serverAuth.ts');
for (const fn of ['getSessionUser', 'getSessionUserId', 'getAdminUser']) {
  check(`export async function ${fn}`, new RegExp(`export async function ${fn}\\b`).test(sa));
}
check(
  'getSessionUserId resolves session + expiry and returns session.userId',
  /getSessionUserId[\s\S]*?prisma\.session\.findUnique[\s\S]*?expiresAt\.getTime\(\) < Date\.now\(\)[\s\S]*?return session\.userId/.test(sa),
);
check(
  'getAdminUser = getSessionUser + isSiteAdmin gate',
  /getAdminUser[\s\S]*?getSessionUser\(\)[\s\S]*?isSiteAdmin\(user\.email\)/.test(sa),
);

console.log('migrated routes use the shared helpers and carry NO inline copy:');
const migrated = {
  'src/app/api/checkout/route.ts': 'getSessionUserId',
  'src/app/api/contact/route.ts': 'getSessionUser',
  'src/app/api/feedback/route.ts': 'getSessionUser',
  'src/app/api/me/student/route.ts': 'getSessionUserId',
  'src/app/api/me/account/route.ts': 'getSessionUserId',
  'src/app/api/me/billing-portal/route.ts': 'getSessionUserId',
  'src/app/api/me/password/route.ts': 'getSessionUserId',
  'src/app/api/me/profile/route.ts': 'getSessionUserId',
  'src/app/api/entitlements/set-plan/route.ts': 'getSessionUserId',
  'src/app/api/auth/me/route.ts': 'getSessionUserId',
  'src/app/api/admin/history/route.ts': 'getAdminUser',
  'src/app/api/admin/hub-specialists/route.ts': 'getAdminUser',
  'src/app/api/admin/library/route.ts': 'getAdminUser',
  'src/app/api/admin/merit-grants/route.ts': 'getAdminUser',
  'src/app/api/admin/news/route.ts': 'getAdminUser',
  'src/app/api/admin/reviewer-grants/route.ts': 'getAdminUser',
  'src/app/api/admin/reviewer-grants/invite/route.ts': 'getAdminUser',
  'src/app/api/admin/library/upload-token/route.ts': 'getAdminUser',
};
for (const [file, helper] of Object.entries(migrated)) {
  const src = read(file);
  check(`${file} uses ${helper}`, src.includes(helper));
  check(`${file} has no inline verifySignedSession copy`, !INLINE.test(src));
}

console.log('documented variants stay, with their distinct semantics:');
const hub = read('src/lib/hub/server.ts');
check('getHubUser delegates the session step to getSessionUserId', /getHubUser[\s\S]*?getSessionUserId\(\)/.test(hub));
check('getHubUser still returns the Hub profile (username)', /username: user\.username/.test(hub));
check('getHubUser carries no inline verifySignedSession copy', !INLINE.test(hub));
const admins = read('src/app/api/admin/admins/route.ts');
check('admins ownerUser keeps the OWNER gate (isAdminEmail)', /ownerUser[\s\S]*?isAdminEmail\(user\.email\)/.test(admins));
const releases = read('src/app/api/admin/releases/route.ts');
check(
  'releases adminCheck keeps the tri-state (session vs forbidden)',
  /kind: 'session'/.test(releases) && /kind: 'forbidden'/.test(releases),
);
const logout = read('src/app/api/auth/logout/route.ts');
check('logout keeps verifySignedSession for REVOCATION (F10, not resolution)', INLINE.test(logout));

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll F9 checks passed.');
