/* Mission 4 · NF-01 — tests for the pure feedback-inbox logic
   (src/lib/feedbackAdmin.ts) used by /app/admin/feedback and by the
   PATCH /api/feedback status validation.
   Run from the repo root:  node scripts/test-feedback-admin.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const src = fs.readFileSync('src/lib/feedbackAdmin.ts', 'utf8');
const out = ts.transpileModule(src, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
fs.writeFileSync('/tmp/feedbackAdmin.cjs', out);
const lib = require('/tmp/feedbackAdmin.cjs');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`  FAIL ${label} ${extra}`);
  }
}

const items = [
  { id: '1', type: 'QUESTION_REPORT', status: 'NEW' },
  { id: '2', type: 'QUESTION_REPORT', status: 'DONE' },
  { id: '3', type: 'EXAM_REPORT', status: 'NEW' },
  { id: '4', type: 'GENERAL', status: 'DONE' },
  { id: '5', type: 'GENERAL', status: 'NEW' },
];
const ids = (arr) => arr.map((i) => i.id).join(',');

check('ALL/ALL keeps everything, order intact', ids(lib.filterFeedbackItems(items, 'ALL', 'ALL')) === '1,2,3,4,5');
check('type filter QUESTION_REPORT', ids(lib.filterFeedbackItems(items, 'QUESTION_REPORT', 'ALL')) === '1,2');
check('type filter EXAM_REPORT', ids(lib.filterFeedbackItems(items, 'EXAM_REPORT', 'ALL')) === '3');
check('status filter NEW (default inbox view)', ids(lib.filterFeedbackItems(items, 'ALL', 'NEW')) === '1,3,5');
check('status filter DONE', ids(lib.filterFeedbackItems(items, 'ALL', 'DONE')) === '2,4');
check('combined GENERAL + NEW', ids(lib.filterFeedbackItems(items, 'GENERAL', 'NEW')) === '5');
check('combined QUESTION_REPORT + DONE', ids(lib.filterFeedbackItems(items, 'QUESTION_REPORT', 'DONE')) === '2');
check('empty input', lib.filterFeedbackItems([], 'ALL', 'NEW').length === 0);

check('isFeedbackStatus NEW', lib.isFeedbackStatus('NEW') === true);
check('isFeedbackStatus DONE', lib.isFeedbackStatus('DONE') === true);
check('isFeedbackStatus rejects ARCHIVED', lib.isFeedbackStatus('ARCHIVED') === false);
check('isFeedbackStatus rejects empty/null', lib.isFeedbackStatus('') === false && lib.isFeedbackStatus(null) === false);
check('toggle NEW -> DONE', lib.toggledFeedbackStatus('NEW') === 'DONE');
check('toggle DONE -> NEW (reopen)', lib.toggledFeedbackStatus('DONE') === 'NEW');
check('labels cover all types', ['QUESTION_REPORT', 'EXAM_REPORT', 'GENERAL'].every((t) => typeof lib.FEEDBACK_TYPE_LABEL[t] === 'string'));

if (failures) {
  console.log(`\n${failures} failure(s)`);
  process.exit(1);
}
console.log('\nAll feedback-admin checks passed.');
