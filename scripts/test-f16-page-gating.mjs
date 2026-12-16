/* Mission 4 · F16 — sweep evidence: the Edge middleware checks only
   the cookie HMAC for /app and /admin (accepted pattern; do NOT move
   DB lookups into Edge without demonstrated need). The guarantee that
   makes it safe: every server-rendered page under /app and /admin
   that serves paid, account or community content resolves the session
   against the DB itself (getSessionUser / getHubUser, both of which
   verify the signature AND the Session row AND expiry), and every
   client page gets its data from APIs that do the same.
   This script pins the inventory so a future page cannot quietly
   break the guarantee.
   Run from the repo root:  node scripts/test-f16-page-gating.mjs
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
const dbGated = (p) => /getSessionUser\(\)|getHubUser\(\)/.test(read(p));

// Server pages that MUST resolve the session against the DB before
// rendering (paid content, account data, community content, admin).
const MUST_BE_DB_GATED = [
  'src/app/admin/modules/page.tsx', // + isSiteAdmin → notFound
  'src/app/app/page.tsx', // Lobby aggregations
  'src/app/app/admin/page.tsx',
  'src/app/app/admin/admins/page.tsx',
  'src/app/app/admin/hub/page.tsx',
  'src/app/app/admin/moderators/page.tsx',
  'src/app/app/fam/[course]/[module]/lessons/page.tsx', // paid FAM lesson text (+ canAccessFamModule)
  'src/app/app/forum/page.tsx',
  'src/app/app/forum/mine/page.tsx',
  'src/app/app/forum/topic/[id]/page.tsx',
  'src/app/app/history/page.tsx',
  'src/app/app/hub-one/page.tsx',
  'src/app/app/hub-one/[aircraft]/page.tsx',
  'src/app/app/hub-one/[aircraft]/[postId]/page.tsx',
  'src/app/app/hub-one/queue/page.tsx',
  'src/app/app/library/page.tsx',
  'src/app/app/news/page.tsx',
  'src/app/app/notifications/page.tsx',
  // Etapa 3 do redesign (16/dez/2026): os cinco Learning Spaces
  // (AME M + as quatro trilhas EASA) passaram a páginas de servidor
  // que renderizam acesso efectivo e progresso da conta — entram no
  // inventário DB-gated pelo mesmo motivo das restantes.
  'src/app/app/m/page.tsx',
  'src/app/app/easa-a/page.tsx',
  'src/app/app/easa-b1/page.tsx',
  'src/app/app/easa-b2/page.tsx',
  'src/app/app/easa-b3/page.tsx',
];
console.log('server pages serving paid/account/community content are DB-gated:');
for (const p of MUST_BE_DB_GATED) check(p, dbGated(p));

// Documented exceptions — server-rendered but with NO paid content:
// - Compass pages/sheets: the whole Compass is FREE for any logged-in
//   account by the owner's decision (src/lib/compass.ts access model,
//   2026-11-30); compass.ts content is also imported by client
//   components, so it ships to the browser by design.
// - fam/[course]: renders only the client-safe course registry
//   metadata; questions/lessons are gated elsewhere (checked above).
// - student: redirect only. regs/cars + regs/standards: TODO stubs
//   (F14, another lot — no content served).
console.log('documented exceptions serve no paid content:');
check('compass sheet page loads only Compass sheets (free tier)', /loadCompassSheet/.test(read('src/app/app/compass/sheets/[sheet]/page.tsx')));
check('compass access model: free for any logged-in account', /GRÁTIS pra qualquer conta logada/.test(read('src/lib/compass.ts')));
check('fam course page renders only registry metadata + client shell',
  /getFamCourse/.test(read('src/app/app/fam/[course]/page.tsx')) && !/prisma|loadLesson/.test(read('src/app/app/fam/[course]/page.tsx')));
check('student page is a redirect only', /redirect\(ROUTES\.plans\)/.test(read('src/app/app/student/page.tsx')));

// The two DB resolvers really consult the Session row. (F9: getHubUser
// now DELEGATES the session step to getSessionUserId in serverAuth —
// the Session-row consultation happens there; either shape satisfies
// the invariant this guard protects.)
check('getSessionUser consults the Session row', /prisma\.session\.findUnique/.test(read('src/lib/serverAuth.ts')));
check('getHubUser consults the Session row (directly or via getSessionUserId)',
  /prisma\.session\.findUnique/.test(read('src/lib/hub/server.ts')) ||
  (/getSessionUserId\(\)/.test(read('src/lib/hub/server.ts')) &&
    /getSessionUserId[\s\S]*?prisma\.session\.findUnique/.test(read('src/lib/serverAuth.ts'))));

// The middleware itself must stay Edge-only (no prisma import) —
// F16 is accepted risk, not a mandate to move DB checks to Edge.
check('middleware does not import prisma (Edge stays DB-free)', !/prisma/.test(read('src/middleware.ts')));

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll F16 sweep checks passed — no paid content served without a DB session check.');
