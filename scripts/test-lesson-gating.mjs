/* Progressão por lição com teste rápido — cursos Training (regra da
   tríade, proprietário 2026-12-06 ~22:46, refinada ~22:47): cada lição
   termina no seu teste rápido (as perguntas da própria lição); ≥70%
   (FAM_PASS_MARK) destrava a lição seguinte; tentativas ilimitadas.
   Motor partilhado (FamLessonFlow + FamLessonQuickTest + completion.ts),
   montado SÓ nos cursos com category 'training' — os cursos FAM de
   aeronaves não ganham cadeia nenhuma.
   Run from the repo root:  node scripts/test-lesson-gating.mjs
*/
import fs from 'node:fs';

let failures = 0;
let checks = 0;
function check(label, cond, extra = '') {
  checks += 1;
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}
const read = (p) => fs.readFileSync(p, 'utf8');

const completion = read('src/lib/fam/completion.ts');
console.log('completion store:');
check('lessonTests key pattern exists', /_lessonTests_v1/.test(completion));
check('recordLessonTest exported', /export function recordLessonTest/.test(completion));
check('hasPassedLessonTest exported', /export function hasPassedLessonTest/.test(completion));
check('pass uses the house cut (FAM_PASS_MARK)', /percentage >= FAM_PASS_MARK/.test(completion));
check('attempts accumulate, best is kept',
  /attempts: prev\.attempts \+ 1/.test(completion) && /best: Math\.max\(prev\.best/.test(completion));

const flow = read('src/components/fam/FamLessonFlow.tsx');
const quick = read('src/components/fam/FamLessonQuickTest.tsx');
console.log('flow + quick test:');
check('flow gates on the previous lesson pass',
  /passedMap\[lessons\[idx - 1\]\.topicCode!\]/.test(flow));
check('flow gates the first lesson on the previous module last lesson',
  /hasPassedLessonTest\(courseSlug, prevRef\.moduleId, prevRef\.topicCode\)/.test(flow));
check('locked lesson renders no body html', !/dangerouslySetInnerHTML/.test(flow.split('!unlocked')[1]?.split('return')[0] ?? '') || /ltLockedBody/.test(flow));
check('quick test filters the pool by the lesson topic code',
  /q\.tcTopicCode === topicCode/.test(quick));
check('quick test scores by percentage against FAM_PASS_MARK',
  /lastScore >= FAM_PASS_MARK/.test(quick) && /100 \* correct/.test(quick));
check('quick test records every attempt', /recordLessonTest\(courseSlug, moduleId, topicCode, pct\)/.test(quick));
check('quick test shows explanations after an attempt', /whyOthersAreWrong/.test(quick));
check('quick test next-topic CTA present', /ltGoNextTopic/.test(quick));

const page = read('src/app/app/fam/[course]/[module]/lessons/page.tsx');
console.log('lessons page wiring:');
check('flow mounts for lesson-flow courses (training + bal1, 21/dez/2026)',
  /usesLessonFlow\(course\) \? \([\s\S]{0,200}<FamLessonFlow/.test(page));
check('topic code parsed from the lesson title',
  /\^Lesson\\s\+\(\\d\+\)\\\.\(\\d\+\)/.test(page));
check('non-training rendering preserved', /displaySections\.map\(\(s\) => \(/.test(page));

const testBody = read('src/components/fam/FamTestContent.tsx');
check('module test is NOT lesson-gated (unchanged layer)', !/lessonTests|FamLessonQuickTest/.test(testBody));

console.log('anti-cheat blur (owner 2026-12-06 ~23:09):');
check('quick test reports its active phase to the flow',
  /onActiveChange\?\.\(phase === 'active'\)/.test(quick) && /onActiveChange\?: \(active: boolean\) => void/.test(quick));
check('quick test clears the active flag on unmount',
  /return \(\) => onActiveChange\?\.\(false\)/.test(quick));
check('flow blurs the lesson body while its quick test is active',
  /testing\s*\?/.test(flow) && /blur-md/.test(flow) && /pointer-events-none/.test(flow) && /select-none/.test(flow));
check('blurred body is hidden from assistive tech and inert',
  /aria-hidden=\{testing \|\| undefined\}/.test(flow) && /inert=\{testing \|\| undefined\}/.test(flow));
check('blur is driven by the active topic of the shared flow',
  /activeTopic === s\.topicCode/.test(flow) && /setActiveTopic\(a \? s\.topicCode : null\)/.test(flow));

console.log('i18n (EN/PT/ES/FR):');
const i18n = read('src/lib/i18n.tsx');
for (const k of ['ltQuickTest', 'ltQuickTestIntro', 'ltTakeQuickTest', 'ltCheckAnswers', 'ltPassed', 'ltGoNextTopic', 'ltNotYet', 'ltTryAgain', 'ltLocked', 'ltLockedBody', 'ltYourBest', 'ltNoQuickTest', 'ltCorrect', 'ltWrong']) {
  const n = (i18n.match(new RegExp(`^\\s+${k}:`, 'gm')) ?? []).length;
  check(`${k} present in all 4 languages`, n === 4, `(got ${n})`);
}

console.log('data: every triad lesson has a quick-test set:');
for (const slug of ['dgr1', 'hf1']) {
  for (let mi = 0; mi < 8; mi++) {
    const dir = `data/fam/${slug}/module-${String(mi).padStart(2, '0')}`;
    const md = read(`${dir}/lessons.md`);
    const topics = [...md.matchAll(/^## Lesson (\d+)\.(\d+)/gm)].map((m) => `${Number(m[1])}.${Number(m[2])}`);
    const qs = JSON.parse(read(`${dir}/questions.json`));
    const counts = {};
    for (const q of qs) counts[q.tcTopicCode] = (counts[q.tcTopicCode] ?? 0) + 1;
    check(`${slug} M${mi}: ${topics.length} lessons all have questions`,
      topics.every((tc) => (counts[tc] ?? 0) >= 1),
      JSON.stringify(counts));
  }
}

console.log(failures === 0 ? `\nALL PASS (${checks} checks)` : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
