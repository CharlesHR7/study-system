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

console.log('HIGH-1 answer sheet recompute (scoreAnswerSheet / parseAnswerSheet):');
const keys = new Map([['Q1', 'A'], ['Q2', 'B'], ['Q3', 'C'], ['Q4', 'D']]);
let sc = lib.scoreAnswerSheet(keys, [
  { questionId: 'Q1', chosen: 'A' },
  { questionId: 'Q2', chosen: 'A' },
  { questionId: 'Q3', chosen: null },
  { questionId: 'Q4', chosen: 'D' },
]);
check('sheet recompute: 4 recognized, unanswered counts in total only → 4/2',
  sc !== null && sc.total === 4 && sc.correct === 2, JSON.stringify(sc));
sc = lib.scoreAnswerSheet(keys, [
  { questionId: 'Q1', chosen: 'B' },
  { questionId: 'Q1', chosen: 'A' },
]);
check('duplicate questionId: first entry wins → 1/0',
  sc !== null && sc.total === 1 && sc.correct === 0, JSON.stringify(sc));
sc = lib.scoreAnswerSheet(keys, [
  { questionId: 'FORGED-1', chosen: 'A' },
  { questionId: 'Q2', chosen: 'B' },
]);
check('ids outside the deck are ignored (no total inflation) → 1/1',
  sc !== null && sc.total === 1 && sc.correct === 1, JSON.stringify(sc));
check('empty sheet → null (no proof)',
  lib.scoreAnswerSheet(keys, []) === null);
check('sheet with zero recognized ids → null (no proof)',
  lib.scoreAnswerSheet(keys, [{ questionId: 'NOPE', chosen: 'A' }]) === null);
// The HIGH-1 attack, end to end at the pure level: a fabricated
// session claims 90/90, but the sheet only proves what it proves.
const forgedSheet = lib.scoreAnswerSheet(keys, [
  { questionId: 'Q1', chosen: 'A' },
  { questionId: 'Q2', chosen: 'B' },
]);
v = lib.evaluateMeritSession({
  session: { world: 'm', moduleId: 'airframe', mode: 'test', total: forgedSheet.total, correct: forgedSheet.correct },
  ...M,
});
check('fabricated 90/90 session + thin sheet → verdict on recomputed numbers (partial_deck)',
  v.ok === false && v.reason === 'partial_deck', JSON.stringify(v));
const parsed = lib.parseAnswerSheet([
  { questionId: 'Q1', chosen: 'A' },
  { questionId: '', chosen: 'A' },
  { questionId: 'Q2', chosen: 42 },
  'garbage',
]);
check('parseAnswerSheet: drops id-less/garbage, non-string chosen → null',
  Array.isArray(parsed) && parsed.length === 2 && parsed[0].chosen === 'A' && parsed[1].chosen === null,
  JSON.stringify(parsed));
check('parseAnswerSheet: non-array → undefined', lib.parseAnswerSheet('x') === undefined);
check('parseAnswerSheet: empty array → undefined', lib.parseAnswerSheet([]) === undefined);

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll F3 checks passed.');
