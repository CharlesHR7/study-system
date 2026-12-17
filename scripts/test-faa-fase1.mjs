/* Fase 1 do enquadramento FAA (decisão do proprietário, 16/dez/2026
   20:53 CST) — testes das regras puras de conclusão no servidor
   (src/lib/fam/completionRules.ts), do registo de conformidade
   (src/lib/fam/courseCompliance.ts) e das guardas estáticas da
   camada de prova (schema, SQL de produção, certificado sem
   alegações públicas).
   Run from the repo root:  node scripts/test-faa-fase1.mjs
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

const R = load('src/lib/fam/completionRules.ts', '/tmp/completionRules.cjs');
const C = load('src/lib/fam/courseCompliance.ts', '/tmp/courseCompliance.cjs');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

// ── Curso sintético de 2 módulos ───────────────────────────────────
const course = {
  slug: 'tst1',
  modules: [
    { id: '00', lessonCount: 4 },
    { id: '01', lessonCount: 5 },
  ],
};
const fullSnap = (moduleId, total) => ({
  moduleId,
  lessonsTotal: total,
  lessonsDone: Array.from({ length: total }, (_, i) => `s${i}`),
  lessonTests: {},
  moduleTestBest: 85,
});
const full = [fullSnap('00', 4), fullSnap('01', 5)];

console.log('completion rules');
let ev = R.evaluateCourseCompletion({
  course, snapshots: full, finalRequired: true, finalPassMark: 70, finalBestPct: 87,
});
check('all modules + final passed = complete', ev.complete === true);
check('modulesComplete counts 2/2', ev.modulesComplete === 2 && ev.modulesTotal === 2);

ev = R.evaluateCourseCompletion({
  course, snapshots: full, finalRequired: true, finalPassMark: 70, finalBestPct: 69,
});
check('final below pass mark = NOT complete', ev.complete === false && ev.finalPassed === false);

ev = R.evaluateCourseCompletion({
  course, snapshots: full, finalRequired: true, finalPassMark: 70, finalBestPct: null,
});
check('final required but never sat = NOT complete', ev.complete === false);

ev = R.evaluateCourseCompletion({
  course, snapshots: full, finalRequired: false, finalPassMark: 70, finalBestPct: null,
});
check('no-final course completes on modules alone', ev.complete === true && ev.finalPassed === null);

const oneLessonShort = [
  { ...fullSnap('00', 4), lessonsDone: ['s0', 's1', 's2'] },
  fullSnap('01', 5),
];
ev = R.evaluateCourseCompletion({
  course, snapshots: oneLessonShort, finalRequired: false, finalPassMark: 70, finalBestPct: null,
});
check('one lesson short = NOT complete', ev.complete === false && ev.modulesComplete === 1);

const moduleTestFailed = [
  { ...fullSnap('00', 4), moduleTestBest: 69 },
  fullSnap('01', 5),
];
ev = R.evaluateCourseCompletion({
  course, snapshots: moduleTestFailed, finalRequired: false, finalPassMark: 70, finalBestPct: null,
});
check('module test at 69% = NOT complete', ev.complete === false);

const zeroTotal = [
  { moduleId: '00', lessonsTotal: 0, lessonsDone: [], lessonTests: {}, moduleTestBest: 100 },
  fullSnap('01', 5),
];
ev = R.evaluateCourseCompletion({
  course, snapshots: zeroTotal, finalRequired: false, finalPassMark: 70, finalBestPct: null,
});
check('module with total 0 never counts as complete', ev.complete === false);

console.log('merge + sanitize');
const merged = R.mergeModuleSnapshots(
  { moduleId: '00', lessonsTotal: 4, lessonsDone: ['a', 'b'], lessonTests: { '0.1': { best: 60, attempts: 1, passed: false } }, moduleTestBest: 72 },
  { moduleId: '00', lessonsTotal: 4, lessonsDone: ['b', 'c'], lessonTests: { '0.1': { best: 90, attempts: 1, passed: true } }, moduleTestBest: 65 },
);
check('merge unions lessons', merged.lessonsDone.length === 3);
check('merge keeps best lesson test + passed', merged.lessonTests['0.1'].best === 90 && merged.lessonTests['0.1'].passed === true);
check('merge keeps best module test (never lowers)', merged.moduleTestBest === 72);

const dirty = R.sanitizeModuleSnapshot({
  moduleId: '00', lessonsTotal: 9999, lessonsDone: ['x'.repeat(500), 'ok', 'ok'],
  lessonTests: {}, moduleTestBest: 250,
});
check('sanitize caps total', dirty.lessonsTotal === R.MAX_LESSONS_TOTAL);
check('sanitize dedupes + truncates ids', dirty.lessonsDone.length === 2 && dirty.lessonsDone[0].length === R.MAX_LESSON_ID_LEN);
check('sanitize clamps pct to 100', dirty.moduleTestBest === 100);
check('sanitize rejects bad moduleId', R.sanitizeModuleSnapshot({ moduleId: 'xx' }) === null);
check('sanitize rejects non-object', R.sanitizeModuleSnapshot(42) === null);

console.log('compliance registry');
const expectedHours = { hf1: 4.9, dgr1: 5.5, cs1: 5.6, insp1: 8.1 };
const expectedVersion = { hf1: 1, dgr1: 1, cs1: 1, insp1: 2 };
for (const [slug, hours] of Object.entries(expectedHours)) {
  const entry = C.courseCompliance(slug);
  check(`${slug} declared hours = ${hours} (parecer, not inflated)`, entry?.declaredHours === hours);
  check(`${slug} course id follows H101-<SLUG>-v${expectedVersion[slug]}`, entry?.courseIdNumber === `H101-${slug.toUpperCase()}-v${expectedVersion[slug]}`);
  check(`${slug} has a syllabus summary`, typeof entry?.syllabusSummary === 'string' && entry.syllabusSummary.length > 60);
  check(`${slug} location is Online`, entry?.location === 'Online');
}
check('unmeasured course has NO compliance entry (no invented hours)', C.courseCompliance('a220') === null);
check('instructor of record is the owner', C.INSTRUCTOR_OF_RECORD.name === 'Charles Harrison Rocha');

console.log('static guards');
const schema = fs.readFileSync('prisma/schema.prisma', 'utf8');
check('schema declares CourseModuleProgress', schema.includes('model CourseModuleProgress'));
check('schema declares CourseCompletion', schema.includes('model CourseCompletion'));
// HOTFIX 16/dez/2026 (incidente /app): enquanto o faa-fase1-prod.sql
// NÃO tiver corrido em produção, o schema NÃO pode declarar as
// colunas novas de User — o cliente gerado incluí-las-ia em todos os
// SELECT por omissão e a BD sem as colunas responde P2022, derrubando
// as páginas autenticadas. Quando o SQL correr, inverter esta guarda.
check('schema does NOT declare User.fullName before the prod SQL runs (hotfix guard)', !/model User \{[\s\S]*?fullName\s+String\?/.test(schema));

const sql = fs.readFileSync('../faa-fase1-prod.sql', 'utf8');
check('prod SQL creates CourseModuleProgress', sql.includes('CREATE TABLE IF NOT EXISTS "CourseModuleProgress"'));
check('prod SQL creates CourseCompletion', sql.includes('CREATE TABLE IF NOT EXISTS "CourseCompletion"'));
check('prod SQL adds fullName column', sql.includes('ADD COLUMN IF NOT EXISTS "fullName"'));

const server = fs.readFileSync('src/lib/fam/completionServer.ts', 'utf8');
check('server reads the final score from CourseFinalStanding', server.includes('"CourseFinalStanding"'));
check('server lib is fail-soft (catch present)', server.includes('catch'));

const certPage = fs.readFileSync('src/app/app/fam/[course]/certificate/page.tsx', 'utf8');
for (const field of [
  'Certificate of Completion',
  'Course identification No.',
  'Certificate No.',
  'Instruction hours',
  'Date of completion',
  'Location',
  'Expiration date',
  'Description of content',
]) {
  check(`certificate prints field: ${field}`, certPage.includes(field));
}
check(
  'certificate prints the instructor of record from config',
  certPage.includes('INSTRUCTOR_OF_RECORD.name') &&
    fs.readFileSync('src/lib/fam/courseCompliance.ts', 'utf8').includes("'Charles Harrison Rocha'"),
);
check('certificate carries the not-a-certification boundary', certPage.includes('not a licence,'));
check('certificate makes NO FAAST claim', !certPage.includes('FAAST'));
check('certificate makes NO Form 8610 claim', !certPage.includes('8610'));
check('certificate keeps the K-17 boundary (no medal confusion in doc)', !certPage.includes('Latão'));

console.log('profile extension (owner: "os dois", 16/dez/2026 21:13 CST)');
for (const col of ['country', 'licenceType', 'licenceNumber', 'employer']) {
  check(`schema does NOT declare User.${col} before the prod SQL runs (hotfix guard)`, !new RegExp(`model User \\{[\\s\\S]*?${col}\\s+String\\?`).test(schema));
  check(`prod SQL adds "${col}" column`, sql.includes(`ADD COLUMN IF NOT EXISTS "${col}"`));
}

const nameServer = fs.readFileSync('src/lib/userNameServer.ts', 'utf8');
check('profile details accessors exist (fail-soft raw SQL)', nameServer.includes('getUserProfileDetails') && nameServer.includes('setUserProfileDetails') && nameServer.includes('catch'));
check('profile details are sanitized with caps', nameServer.includes('sanitizeProfileDetails'));

const registerRoute = fs.readFileSync('src/app/api/auth/register/route.ts', 'utf8');
check('register API requires the full name', registerRoute.includes("'Full name is required.'"));
check('register API stores it via the fail-soft setter', registerRoute.includes('setUserFullName(user.id, cleanFullName)'));

const registerPage = fs.readFileSync('src/app/auth/register/page.tsx', 'utf8');
check('register form has the Full name field', registerPage.includes("t('auFullName')") && registerPage.includes('fullName: cleanFullName'));
check('register form validates the full name', registerPage.includes("t('auErrFullName')"));

const profileRoute = fs.readFileSync('src/app/api/me/profile/route.ts', 'utf8');
check('profile API reads + writes the certificate details', profileRoute.includes('getUserProfileDetails') && profileRoute.includes('setUserProfileDetails'));

check('certificate prints the declared licence line', certPage.includes('Licence (declared by the student)') && certPage.includes('getUserProfileDetails'));
check('certificate licence line makes NO verification claim', !certPage.includes('verified licence'));

const accountPage = fs.readFileSync('src/app/app/account/page.tsx', 'utf8');
check('account renders the certificate profile form', accountPage.includes('CertificateProfileFields'));
check('account shows the dismissible name prompt only without a name', accountPage.includes("t('profilePromptName')") && accountPage.includes('h101_profile_name_prompt_dismissed') && accountPage.includes('!data.user.fullName'));

const i18n = fs.readFileSync('src/lib/i18n.tsx', 'utf8');
for (const key of ['auFullName', 'auErrFullName', 'certCountry', 'certLicenceType', 'certLicenceNumber', 'certEmployer', 'certDetailsHint', 'profilePromptName', 'profilePromptBody', 'profilePromptDismiss']) {
  const n = (i18n.match(new RegExp(`^    ${key}:`, 'gm')) ?? []).length;
  check(`i18n key ${key} exists in all 4 languages`, n === 4, `(found ${n})`);
}

console.log(failures === 0 ? '\nALL OK' : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
