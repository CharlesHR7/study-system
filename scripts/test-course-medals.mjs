/* K-17 Fase 1 — tests for the pure course-medal rules
   (src/lib/courseMedals.ts + src/lib/courseFinal.ts). The design
   (owner-approved 6 Dec 2026): metal tiers in 10-point bands FROM
   each course's own pass mark; medals ACCUMULATE (a higher tier
   grants all lower ones); the Final Test is a stratified draw,
   server-recomputed; retakes after 24 h with attempts shown.
   Run from the repo root:  node scripts/test-course-medals.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

function load(rel, out) {
  const src = fs.readFileSync(rel, 'utf8');
  const js = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  fs.writeFileSync(out, js);
  return require(out);
}

// courseFinal.ts imports ./courseMedals — transpile both into /tmp
// with the import rewritten to the sibling file.
const medSrc = fs.readFileSync('src/lib/courseMedals.ts', 'utf8');
fs.writeFileSync(
  '/tmp/courseMedals.cjs',
  ts.transpileModule(medSrc, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText,
);
const finSrc = fs
  .readFileSync('src/lib/courseFinal.ts', 'utf8')
  .replace("from './courseMedals'", "from '/tmp/courseMedals.cjs'");
fs.writeFileSync(
  '/tmp/courseFinal.cjs',
  ts.transpileModule(finSrc, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText,
);
const M = require('/tmp/courseMedals.cjs');
const F = require('/tmp/courseFinal.cjs');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

console.log('tiers from the course pass mark (70):');
check('69 → no medal', M.tierForScore(69, 70) === null);
check('70 → Latão', M.tierForScore(70, 70) === 'latao');
check('79 → Latão', M.tierForScore(79, 70) === 'latao');
check('80 → Bronze', M.tierForScore(80, 70) === 'bronze');
check('89 → Bronze', M.tierForScore(89, 70) === 'bronze');
check('90 → Prata', M.tierForScore(90, 70) === 'prata');
check('99 → Prata', M.tierForScore(99, 70) === 'prata');
check('100 → Ouro', M.tierForScore(100, 70) === 'ouro');

console.log('tiers from a 75 pass mark (EASA principle):');
check('74 → no medal', M.tierForScore(74, 75) === null);
check('75 → Latão', M.tierForScore(75, 75) === 'latao');
check('84 → Latão', M.tierForScore(84, 75) === 'latao');
check('85 → Bronze', M.tierForScore(85, 75) === 'bronze');
check('94 → Bronze', M.tierForScore(94, 75) === 'bronze');
check('95 → Prata', M.tierForScore(95, 75) === 'prata');
check('100 → Ouro', M.tierForScore(100, 75) === 'ouro');

console.log('accumulation — a higher tier grants every lower one:');
check('Ouro grants all four', JSON.stringify(M.tiersAtOrBelow('ouro')) === '["latao","bronze","prata","ouro"]');
check('Prata grants latão+bronze+prata', JSON.stringify(M.tiersAtOrBelow('prata')) === '["latao","bronze","prata"]');
check('Latão grants only latão', JSON.stringify(M.tiersAtOrBelow('latao')) === '["latao"]');

console.log('stratified draw:');
// Deterministic RNG (LCG) so the test is stable.
function lcg(seed) {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
}
const pools = Array.from({ length: 8 }, (_, m) => ({
  moduleId: `0${m}`,
  questionIds: Array.from({ length: m === 0 ? 12 : 15 }, (_, i) => `M${m}Q${i}`),
}));
const drawn = F.stratifiedDraw(pools, 5, lcg(42));
check('draw has exactly 40 questions', drawn.length === 40, `got ${drawn.length}`);
check('draw has no duplicates', new Set(drawn).size === drawn.length);
for (let m = 0; m < 8; m++) {
  const n = drawn.filter((id) => id.startsWith(`M${m}Q`)).length;
  check(`module ${m} contributes exactly 5`, n === 5, `got ${n}`);
}
const small = F.stratifiedDraw([{ moduleId: 'x', questionIds: ['a', 'b'] }], 5, lcg(7));
check('pool smaller than perModule → pool size, no repeats', small.length === 2 && new Set(small).size === 2);
const drawn2 = F.stratifiedDraw(pools, 5, lcg(99));
check('a different seed draws a different set', JSON.stringify(drawn2) !== JSON.stringify(drawn));

console.log('score recomputation (server-side truth):');
const bank = new Map(drawn.map((id, i) => [id, i % 2 === 0 ? 'A' : 'B']));
const allRight = drawn.map((id) => ({ questionId: id, optionId: bank.get(id) }));
let sc = F.scoreFinalAnswers({ drawnIds: drawn, correctById: bank, answers: allRight });
check('all right → 40/40 = 100%', sc.correct === 40 && sc.pct === 100);
const half = drawn.map((id, i) => ({ questionId: id, optionId: i < 20 ? bank.get(id) : 'ZZZ' }));
sc = F.scoreFinalAnswers({ drawnIds: drawn, correctById: bank, answers: half });
check('20 right → 50%', sc.correct === 20 && sc.pct === 50);
sc = F.scoreFinalAnswers({
  drawnIds: drawn,
  correctById: bank,
  answers: [...allRight, { questionId: 'FORGED-1', optionId: 'A' }],
});
check('answers outside the draw are ignored', sc.correct === 40 && sc.total === 40);
sc = F.scoreFinalAnswers({
  drawnIds: drawn,
  correctById: bank,
  answers: [allRight[0], { questionId: drawn[0], optionId: 'ZZZ' }, ...allRight.slice(1)],
});
check('a duplicated question counts once (first answer)', sc.correct === 40);
sc = F.scoreFinalAnswers({ drawnIds: drawn, correctById: bank, answers: [] });
check('no answers → 0%', sc.correct === 0 && sc.pct === 0);
// 37/40 = 92.5 → round = 93 (Prata at a 70 cut); 36/40 = 90 → Prata too
// under tiers (the old >90 medal rule is now the Prata band edge).
const a37 = drawn.map((id, i) => ({ questionId: id, optionId: i < 37 ? bank.get(id) : 'ZZZ' }));
sc = F.scoreFinalAnswers({ drawnIds: drawn, correctById: bank, answers: a37 });
check('37/40 → 93% → Prata', sc.pct === 93 && M.tierForScore(sc.pct, 70) === 'prata');
const a28 = drawn.map((id, i) => ({ questionId: id, optionId: i < 28 ? bank.get(id) : 'ZZZ' }));
sc = F.scoreFinalAnswers({ drawnIds: drawn, correctById: bank, answers: a28 });
check('28/40 → 70% → Latão (pass = entry)', sc.pct === 70 && M.tierForScore(sc.pct, 70) === 'latao');
const a27 = drawn.map((id, i) => ({ questionId: id, optionId: i < 27 ? bank.get(id) : 'ZZZ' }));
sc = F.scoreFinalAnswers({ drawnIds: drawn, correctById: bank, answers: a27 });
check('27/40 → 68% → no medal', sc.pct === 68 && M.tierForScore(sc.pct, 70) === null);

console.log('standing updates:');
const t0 = new Date('2026-12-06T12:00:00Z');
let r = F.applyAttempt(F.EMPTY_STANDING, 65, 70, t0);
check('fail: attempt counted, no tier, no board best', r.standing.totalAttempts === 1 && r.tier === null && r.standing.bestTier === null);
const t1 = new Date('2026-12-07T12:00:00Z');
r = F.applyAttempt(r.standing, 75, 70, t1);
check('pass 75 on attempt 2 → Latão, attemptsToBest=2', r.tier === 'latao' && r.standing.bestTier === 'latao' && r.standing.attemptsToBest === 2 && r.standing.bestPct === 75);
const t2 = new Date('2026-12-08T12:00:00Z');
r = F.applyAttempt(r.standing, 72, 70, t2);
check('lower score never lowers the best', r.standing.bestPct === 75 && r.standing.attemptsToBest === 2 && r.standing.totalAttempts === 3);
const t3 = new Date('2026-12-09T12:00:00Z');
r = F.applyAttempt(r.standing, 100, 70, t3);
check('100 on attempt 4 → Ouro, attemptsToBest=4', r.standing.bestTier === 'ouro' && r.standing.attemptsToBest === 4);
r = F.applyAttempt(r.standing, 100, 70, new Date('2026-12-10T12:00:00Z'));
check('tied best keeps the first attemptsToBest', r.standing.attemptsToBest === 4 && r.standing.totalAttempts === 5);

console.log('retry interval (24 h):');
check('no previous attempt → allowed', F.retryAllowed(null, t0) === true);
check('1 h after submit → blocked', F.retryAllowed(t0, new Date(t0.getTime() + 3600e3)) === false);
check('24 h after submit → allowed', F.retryAllowed(t0, new Date(t0.getTime() + F.FINAL_RETRY_INTERVAL_MS)) === true);
check('nextRetryAt = submit + 24 h', F.nextRetryAt(t0, t0)?.getTime() === t0.getTime() + F.FINAL_RETRY_INTERVAL_MS);

console.log('mural ordering (tier → score → attempts → date):');
const row = (bestTier, bestPct, attemptsToBest, day) => ({
  bestTier,
  bestPct,
  attemptsToBest,
  bestAt: `2026-12-${day}T12:00:00Z`,
});
check('Ouro 95 above Prata 99', M.compareStandings(row('ouro', 95, 3, '07'), row('prata', 99, 1, '06')) < 0);
check('same tier: 91 above 90', M.compareStandings(row('prata', 91, 2, '07'), row('prata', 90, 1, '06')) < 0);
check('same score: fewer attempts above', M.compareStandings(row('prata', 91, 1, '08'), row('prata', 91, 3, '06')) < 0);
check('same score+attempts: earlier date above', M.compareStandings(row('prata', 91, 1, '06'), row('prata', 91, 1, '07')) < 0);
check('registry: hf1 present with the house final (40 q, 5/module, cut 70)',
  (() => { const c = M.courseMedalCourse('hf1'); return !!c && c.finalSize === 40 && c.perModule === 5 && c.passMark === 70; })());
check('registry: dgr1 present with the house final (40 q, 5/module, cut 70)',
  (() => { const c = M.courseMedalCourse('dgr1'); return !!c && c.finalSize === 40 && c.perModule === 5 && c.passMark === 70; })());
check('registry: cs1 present with the house final (40 q, 5/module, cut 70, own boundary)',
  (() => { const c = M.courseMedalCourse('cs1'); return !!c && c.finalSize === 40 && c.perModule === 5 && c.passMark === 70 && c.boundaryKey === 'cmBoundaryTrainingCs1'; })());
check('registry: insp1 present with the house final (40 q, 5/module, cut 70, own boundary)',
  (() => { const c = M.courseMedalCourse('insp1'); return !!c && c.finalSize === 40 && c.perModule === 5 && c.passMark === 70 && c.boundaryKey === 'cmBoundaryTrainingInsp1'; })());
check('registry: unknown course → null', M.courseMedalCourse('a220') === null);

console.log(failures === 0 ? '\nALL PASS' : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
