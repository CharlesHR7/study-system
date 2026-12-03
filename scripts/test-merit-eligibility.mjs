/* Mission 4 · F3 — tests for the pure merit-eligibility rules
   (src/lib/meritEligibility.ts) with FABRICATED sessions only.
   The rule: merit is recomputed by the server from the recorded
   StudySession — mode 'test', world/module match, recomputed score
   > 90, and session total == min(testQuestions, deckTotal) (the
   full-deck exam size). Client-declared score/fullDeck play no part.
   Run from the repo root:  node scripts/test-merit-eligibility.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const src = fs.readFileSync('src/lib/meritEligibility.ts', 'utf8');
const out = ts.transpileModule(src, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
fs.writeFileSync('/tmp/meritEligibility.cjs', out);
const lib = require('/tmp/meritEligibility.cjs');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

// Fabricated example in the AME shape: deck total 259, full-deck exam
// size 90 (TC format). BREGS shape: deck 40 < format 50 → the
// full-deck exam has 40 (min()).
const M = { world: 'm', examKey: 'airframe', testQuestions: 90, deckTotal: 259 };
const sess = (over = {}) => ({ world: 'm', moduleId: 'airframe', mode: 'test', total: 90, correct: 85, ...over });

console.log('legitimate flow:');
let v = lib.evaluateMeritSession({ session: sess(), ...M });
check('full-deck test 85/90 (94%) → merit, score recomputed = 94', v.ok === true && v.score === 94, JSON.stringify(v));
v = lib.evaluateMeritSession({ session: sess({ correct: 90 }), ...M });
check('perfect 90/90 → score 100', v.ok === true && v.score === 100);
v = lib.evaluateMeritSession({
  session: { world: 'balloons', moduleId: 'balloons', mode: 'test', total: 40, correct: 38 },
  world: 'balloons', examKey: 'balloons', testQuestions: 50, deckTotal: 40,
});
check('BREGS: deck smaller than exam format → total = deck total (40) qualifies', v.ok === true && v.score === 95, JSON.stringify(v));

console.log('fabrications and inconsistencies are rejected:');
check('no session (forged sessionKey) → session_not_found',
  lib.evaluateMeritSession({ session: null, ...M }).reason === 'session_not_found');
check('session of another module → session_mismatch',
  lib.evaluateMeritSession({ session: sess({ moduleId: 'powerplant' }), ...M }).reason === 'session_mismatch');
check('session of another world → session_mismatch',
  lib.evaluateMeritSession({ session: sess({ world: 'e' }), ...M }).reason === 'session_mismatch');
check('practice session → not_a_test',
  lib.evaluateMeritSession({ session: sess({ mode: 'practice' }), ...M }).reason === 'not_a_test');
check('exactly 90% is NOT above 90 → below_threshold',
  lib.evaluateMeritSession({ session: sess({ correct: 81 }), ...M }).reason === 'below_threshold');
check('partial-deck run (30 questions, 100%) → partial_deck',
  lib.evaluateMeritSession({ session: sess({ total: 30, correct: 30 }), ...M }).reason === 'partial_deck');
check('correct > total (corrupt) → session_mismatch',
  lib.evaluateMeritSession({ session: sess({ correct: 91 }), ...M }).reason === 'session_mismatch');
check('unknown deck total → deck_unknown (no proof, no medal)',
  lib.evaluateMeritSession({ session: sess(), ...M, deckTotal: null }).reason === 'deck_unknown');
check('expectedFullDeckTestTotal = min(format, deck)',
  lib.expectedFullDeckTestTotal(90, 259) === 90 && lib.expectedFullDeckTestTotal(50, 40) === 40);

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll F3 checks passed.');
