// Progressão por desempenho (tríade Training) — guarda de evidência:
// a regra do proprietário (6/dez/2026) vive UMA vez no motor partilhado
// dos cursos FAM e aplica-se só aos cursos de treinamento:
//  - src/lib/fam/progression.ts: a cadeia de destrave por lição, a
//    régua (o corte da casa, FAM_PASS_MARK, sobre o conjunto da lição)
//    e o registro `..._quickTests_v1` que alimenta lessonsDone;
//  - a página de aulas renderiza GatedLessonSections APENAS sob
//    isTrainingCourse — os cursos de familiarização não são tocados;
//  - o teste rápido consome a MESMA API da prova de módulo e filtra
//    por tcTopicCode (o conjunto da lição);
//  - as chaves qt* existem nas três línguas.
import { readFileSync, existsSync } from "node:fs";

let checks = 0, failures = 0;
function check(cond, label) {
  checks++;
  if (!cond) { failures++; console.error("FAIL:", label); }
}
const read = (p) => readFileSync(p, "utf8");

check(existsSync("src/lib/fam/progression.ts"), "progression.ts exists");
const prog = read("src/lib/fam/progression.ts");
check(/isTrainingCourse/.test(prog) && /isProgressionGated/.test(prog),
  "gating is keyed on isTrainingCourse (triad only)");
check(/FAM_PASS_MARK/.test(prog) && /quickTestPassed/.test(prog),
  "the quick-test pass uses the house cut (FAM_PASS_MARK)");
check(/_quickTests_v1/.test(prog), "quick-test record key ..._quickTests_v1");
check(/saveLessonsDone/.test(prog),
  "a pass writes into lessonsDone (the Final Test unlock rule is untouched)");
check(/mod\.num - 1/.test(prog) && /prevTopics\[prevTopics\.length - 1\]/.test(prog),
  "the chain crosses modules via the previous module's last lesson");

const page = read("src/app/app/fam/[course]/[module]/lessons/page.tsx");
check(/GatedLessonSections/.test(page), "lessons page renders GatedLessonSections");
check(/isTrainingCourse\(course\) \?/.test(page),
  "gated rendering is conditional on isTrainingCourse");
check(/readOnly=\{isTrainingCourse\(course\)\}/.test(page),
  "tracker is read-only for training courses");

const qt = read("src/components/fam/LessonQuickTest.tsx");
check(/tcTopicCode === topicCode/.test(qt),
  "quick test filters the module pool by tcTopicCode (the lesson's own set)");
check(/\/api\/fam\/\$\{courseSlug\}\/questions/.test(qt),
  "quick test uses the same questions API as the module test");
check(/recordQuickTestResult/.test(qt), "quick test records its result");

const i18n = read("src/lib/i18n.tsx");
for (const key of ["qtTitle", "qtIntro", "qtTake", "qtSubmit", "qtRetry",
  "qtPassedTitle", "qtFailedTitle", "qtFailedBody", "qtNextTopic",
  "qtLockedTitle", "qtLockedBody", "qtPassedBadge", "qtUnavailable",
  "qtMarkRead", "qtCorrect"]) {
  const n = (i18n.match(new RegExp(`${key}:`, "g")) || []).length;
  check(n === 3, `i18n key ${key} present in EN/PT/ES (found ${n})`);
}

console.log(`Lesson gating guard: ${checks - failures}/${checks} checks passed`);
if (failures) process.exit(1);
