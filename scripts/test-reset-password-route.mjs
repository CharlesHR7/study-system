/* Mission 4 · F2 regression guard: the reset-password route must NOT
   write `lastPasswordChangeAt` — the column does not exist in
   prisma/schema.prisma nor in the generated Prisma client, and writing
   it made Prisma throw a validation error at runtime (HTTP 500, the
   password never changed and the token was never consumed).
   Run from the repo root:  node scripts/test-reset-password-route.mjs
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

const route = fs.readFileSync('src/app/api/auth/reset-password/route.ts', 'utf8');
const schema = fs.readFileSync('prisma/schema.prisma', 'utf8');
const twin = fs.readFileSync('src/app/api/me/password/route.ts', 'utf8');

// The field must not be WRITTEN anywhere in the route's data payloads
// (mentions inside explanatory comments are fine and expected).
const writesField = /data:\s*\{[^}]*lastPasswordChangeAt/.test(route);
check('reset-password route does not write lastPasswordChangeAt', !writesField);

// Ground truth: the schema really has no such column (if someone adds
// the column later, this guard must be revisited deliberately).
check('schema.prisma has no lastPasswordChangeAt column', !/lastPasswordChangeAt/.test(schema));

// The route still performs the two writes that matter, in a transaction:
// the new password hash and consuming the token (usedAt).
check('route updates passwordHash', /prisma\.user\.update\([\s\S]*?passwordHash:\s*hashPassword\(p\)/.test(route));
check('route consumes the token (usedAt)', /passwordResetToken\.update\([\s\S]*?usedAt:\s*new Date\(\)/.test(route));
check('both writes stay inside one $transaction', /\$transaction\(\[/.test(route));

// Twin route (already fixed before Mission 4) stays aligned.
check('twin route me/password does not write the field either', !/data:\s*\{[^}]*lastPasswordChangeAt/.test(twin));

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll F2 checks passed.');
