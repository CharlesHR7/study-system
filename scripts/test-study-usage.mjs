/* Mission 4 · F1 — tests for the pure per-plan usage rules
   (basic caps are 0/0/0 since 21/dez/2026 — owner decision "o cara
   testa só pelo modo demo": no pass, no practice; the only free
   sample is the demo mode)
   (src/lib/studyUsage.ts): planCaps windows, caps per plan/mode,
   remaining balances and start decisions. The atomic server-side
   consumption itself is a single SQL statement in
   lib/studyUsageServer.ts (INSERT ... ON CONFLICT ... WHERE
   count < cap) and is exercised here at the decision level.
   Run from the repo root:  node scripts/test-study-usage.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

function transpile(rel, outName, replacements = {}) {
  const src = fs.readFileSync(rel, 'utf8');
  let out = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  for (const [from, to] of Object.entries(replacements)) out = out.split(from).join(to);
  fs.writeFileSync(`/tmp/${outName}`, out);
  return `/tmp/${outName}`;
}

transpile('src/lib/planEntitlements.ts', 'planEntitlements.cjs');
const usagePath = transpile('src/lib/studyUsage.ts', 'studyUsage.cjs', {
  '@/lib/planEntitlements': '/tmp/planEntitlements.cjs',
});
const lib = require(usagePath);

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

/* ---- caps mirror planCaps (basic 0/0/0 desde 21/dez/2026 · standard ∞/∞/3 · premium ∞/∞/∞) ---- */
console.log('caps per plan/mode:');
check('basic flashcards = 0 (sem passe, sem prática)', lib.capForMode('basic', 'flashcards') === 0);
check('basic practice = 0 (sem passe, sem prática)', lib.capForMode('basic', 'practice') === 0);
check('basic test = 0 (sem passe, sem prática)', lib.capForMode('basic', 'test') === 0);
check('standard flashcards = ∞', lib.capForMode('standard', 'flashcards') === Infinity);
check('standard practice = ∞', lib.capForMode('standard', 'practice') === Infinity);
check('standard test = 3/week', lib.capForMode('standard', 'test') === 3);
check('premium all ∞', ['flashcards', 'practice', 'test'].every((m) => lib.capForMode('premium', m) === Infinity));

/* ---- windows (UTC; ISO week for test) ---- */
console.log('window keys:');
check('day key', lib.dayWindowKey(new Date(Date.UTC(2026, 11, 3, 23, 59))) === 'D:2026-12-03');
check('day key rolls at UTC midnight', lib.dayWindowKey(new Date(Date.UTC(2026, 11, 4, 0, 0))) === 'D:2026-12-04');
// 2026-12-03 is a Thursday of ISO week 49; Sunday 2026-12-06 is still W49; Monday 2026-12-07 opens W50.
check('ISO week Thu 2026-12-03 = W49', lib.weekWindowKey(new Date(Date.UTC(2026, 11, 3))) === 'W:2026-W49');
check('ISO week Sun 2026-12-06 = W49', lib.weekWindowKey(new Date(Date.UTC(2026, 11, 6))) === 'W:2026-W49');
check('ISO week Mon 2026-12-07 = W50', lib.weekWindowKey(new Date(Date.UTC(2026, 11, 7))) === 'W:2026-W50');
check('flashcards/practice use the day window', lib.windowKeyFor('practice', new Date(Date.UTC(2026, 11, 3))).startsWith('D:'));
check('test uses the week window', lib.windowKeyFor('test', new Date(Date.UTC(2026, 11, 3))).startsWith('W:'));

/* ---- remaining + decisions ---- */
console.log('remaining / canStart / anyUsageAvailable:');
const fresh = { flashcards: 0, practice: 0, test: 0 };
check('fresh basic remaining = 0/0/0', JSON.stringify(lib.remainingFor('basic', fresh)) === JSON.stringify({ flashcards: 0, practice: 0, test: 0 }));
check('premium remaining = null (unlimited)', JSON.stringify(lib.remainingFor('premium', fresh)) === JSON.stringify({ flashcards: null, practice: null, test: null }));
const spent = { flashcards: 20, practice: 2, test: 1 };
check('spent basic remaining clamps at 0', JSON.stringify(lib.remainingFor('basic', spent)) === JSON.stringify({ flashcards: 0, practice: 0, test: 0 }));
check('over-spent never goes negative', lib.remainingFor('basic', { flashcards: 99, practice: 0, test: 0 }).flashcards === 0);
check('basic at cap cannot start that mode', lib.canStart('basic', spent, 'practice') === false);
check('basic can never start (fresco ou gasto)', lib.canStart('basic', fresh, 'flashcards') === false && lib.canStart('basic', fresh, 'practice') === false && lib.canStart('basic', fresh, 'test') === false);
check('premium always can start', lib.canStart('premium', spent, 'test') === true);
check('standard test: 3rd ok, 4th blocked', lib.canStart('standard', { flashcards: 0, practice: 0, test: 2 }, 'test') === true && lib.canStart('standard', { flashcards: 0, practice: 0, test: 3 }, 'test') === false);
check('deck gate: fresh basic has NO usage available (só demo)', lib.anyUsageAvailable('basic', fresh) === false);
check('deck gate: fully spent basic has none', lib.anyUsageAvailable('basic', spent) === false);
check('deck gate: standard test com saldo mantém (∞ nos outros modos)', lib.anyUsageAvailable('standard', { flashcards: 0, practice: 0, test: 2 }) === true);
check('deck gate: standard always available (∞ modes)', lib.anyUsageAvailable('standard', spent) === true);

/* ---- HIGH-2 (7/dez/2026): counting scope is the LICENCE ----
   The published model is per licence; the server persistence must
   key rows by the licence-scope sentinel, never by the caller's
   module (per-module rows made the effective free tier N× the
   published caps). Source-level guard on studyUsageServer.ts. */
console.log('HIGH-2 licence-scope guard (source):');
const serverSrc = fs.readFileSync('src/lib/studyUsageServer.ts', 'utf8');
check('licence-scope sentinel defined', serverSrc.includes("export const LICENCE_SCOPE_MODULE_ID = '*';"));
check('reads key on the sentinel', serverSrc.includes('AND "moduleId" = ${LICENCE_SCOPE_MODULE_ID}'));
check('consumption writes the sentinel', serverSrc.includes('${LICENCE_SCOPE_MODULE_ID}, ${args.mode}, ${windowKey}, 1, ${now})'));
check('no caller-module keying remains', !serverSrc.includes('${args.moduleId}'));
check('cap 0 recusa antes de tocar na tabela (anti-furo do INSERT)', serverSrc.includes('if (args.cap <= 0)'));

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll F1 checks passed.');
