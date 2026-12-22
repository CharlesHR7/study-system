/* Curso FAA Powerplant (faap1) — guarda estrutural (22/dez/2026).
   O curso segue o molde do FAA General (faag1) / Human Factors One
   (páginas desenhadas): 13 módulos, 52 lições, 156 perguntas de
   curso (3 por lição), cada lição com "On the ramp", "Key terms",
   ponte para o certificado na última lição de cada módulo,
   glossário por módulo, e media registada para TODAS as lições
   (diagrama da casa). A espinha cobre as 12 áreas AMP do ACS
   (FAA-S-ACS-1) + módulo de boas-vindas. O banco FAA Powerplant
   (exame AMP, 500 questões) NÃO faz parte deste curso e não é
   tocado.
   Run from the repo root:  node scripts/test-faap1-course.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else { failures += 1; console.log(`FAIL  ${label} ${extra}`); }
}

const base = 'data/fam/faap1';
const meta = JSON.parse(fs.readFileSync(`${base}/metadata.json`, 'utf8'));
check('metadata: 13 módulos', meta.modules.length === 13, `=${meta.modules.length}`);
check('metadata: accessProducts = passe faa-powerplant', JSON.stringify(meta.accessProducts) === JSON.stringify(['faa-powerplant']), `=${JSON.stringify(meta.accessProducts)}`);
check('metadata: produto faa-powerplant (passe da prova)', meta.product === 'faa-powerplant');
check('metadata: categoria licence', meta.category === 'licence');

const coursesTs = fs.readFileSync('src/lib/fam/courses.ts', 'utf8');
check('courses.ts: curso registado', coursesTs.includes("toCourse('faap1', faap1Meta)"));
const designedTs = fs.readFileSync('src/lib/fam/hf1Designed.ts', 'utf8');
check('hf1Designed.ts: ramo desenhado faap1', designedTs.includes("courseSlug === 'faap1'") && designedTs.includes('FAAP1_MEDIA'));
const modulePg = fs.readFileSync('src/app/app/faa-powerplant/powerplant/page.tsx', 'utf8');
check('página do módulo Powerplant: courseSlot com Faap1CourseCard', modulePg.includes('courseSlot={<Faap1CourseCard licenceId="faa-powerplant" bare />}'));
check('home do espaço faa-powerplant: courseSlot com Faap1CourseCard', fs.readFileSync('src/app/app/faa-powerplant/page.tsx', 'utf8').includes('courseSlot={<Faap1CourseCard licenceId="faa-powerplant" />}'));
const mediaTs = fs.readFileSync('src/lib/fam/faap1Media.ts', 'utf8')
  + ['partA', 'partB', 'partC', 'partD']
    .map((p) => fs.readFileSync(`src/lib/fam/faap1MediaParts/${p}.ts`, 'utf8'))
    .join('\n');
const mediaCodes = new Set([...mediaTs.matchAll(/^ {2}'(\d+\.\d+)':/gm)].map((m) => m[1]));

let totalLessons = 0;
let totalQuestions = 0;
const allIds = new Set();

for (const mod of meta.modules) {
  const dir = `${base}/module-${mod.id}`;
  const md = fs.readFileSync(`${dir}/lessons.md`, 'utf8');
  const headings = [...md.matchAll(/^## Lesson (\d+)\.(\d+) — (.+)$/gm)]
    .map((m) => `Lesson ${m[1]}.${m[2]} — ${m[3]}`);
  check(`M${mod.id}: nº de lições = metadata`, headings.length === mod.lessonCount, `=${headings.length}/${mod.lessonCount}`);
  check(`M${mod.id}: títulos = metadata`, JSON.stringify(headings) === JSON.stringify(mod.lessons.slice(0, mod.lessonCount)));

  const parts = md.split(/^## /m).filter((p) => p.startsWith('Lesson '));
  for (const p of parts) {
    const code = p.match(/^Lesson (\d+\.\d+)/)[1];
    check(`M${mod.id} L${code}: On the ramp`, p.includes('**On the ramp:**'));
    check(`M${mod.id} L${code}: Key terms`, p.includes('**Key terms:**'));
    check(`M${mod.id} L${code}: media registada`, mediaCodes.has(code));
  }
  check(`M${mod.id}: última lição tem Certificate bridge`, parts[parts.length - 1].includes('**Certificate bridge:**'));
  const gloss = md.match(new RegExp(`^## Module ${mod.num} Glossary`, 'm'));
  check(`M${mod.id}: glossário presente`, !!gloss);
  const rows = md.split('\n').filter((l) => l.startsWith('|') && !l.includes('---')).length - 1;
  check(`M${mod.id}: glossário ≥ 10 termos`, rows >= 10, `=${rows}`);

  const qs = JSON.parse(fs.readFileSync(`${dir}/questions.json`, 'utf8'));
  check(`M${mod.id}: nº de perguntas = metadata`, qs.length === mod.questionCount, `=${qs.length}/${mod.questionCount}`);
  const perLesson = {};
  for (const q of qs) {
    perLesson[q.tcTopicCode] = (perLesson[q.tcTopicCode] || 0) + 1;
    check(`${q.id}: examCode do curso (não o banco AMP)`, q.examCode === 'FAM-FAAP1');
    check(`${q.id}: 4 opções`, q.options.length === 4);
    const wrong = q.options.map((o) => o.id).filter((id) => id !== q.correctOptionId);
    check(`${q.id}: whyOthersAreWrong cobre as 3 erradas`,
      JSON.stringify(Object.keys(q.explanation.whyOthersAreWrong).sort()) === JSON.stringify(wrong.sort()));
    check(`${q.id}: id único`, !allIds.has(q.id));
    allIds.add(q.id);
  }
  check(`M${mod.id}: 3 perguntas por lição`, Object.values(perLesson).every((v) => v === 3)
    && Object.keys(perLesson).length === mod.lessonCount, JSON.stringify(perLesson));
  totalLessons += headings.length;
  totalQuestions += qs.length;
}

check('total: 52 lições', totalLessons === 52, `=${totalLessons}`);
check('total: 156 perguntas', totalQuestions === 156, `=${totalQuestions}`);

// Sem stems duplicados dentro do curso nem contra o banco de exame AMP.
const courseStems = new Set();
let dupInCourse = 0;
for (const mod of meta.modules) {
  const qs = JSON.parse(fs.readFileSync(`${base}/module-${mod.id}/questions.json`, 'utf8'));
  for (const q of qs) {
    const k = q.stem.trim().toLowerCase();
    if (courseStems.has(k)) dupInCourse += 1;
    courseStems.add(k);
  }
}
check('sem stems duplicados dentro do curso', dupInCourse === 0, `=${dupInCourse}`);
const bankStems = new Set();
for (const f of fs.readdirSync('data/faa-powerplant')) {
  if (!f.endsWith('.json') || f === 'metadata.json') continue;
  const arr = JSON.parse(fs.readFileSync(`data/faa-powerplant/${f}`, 'utf8'));
  if (Array.isArray(arr)) for (const q of arr) if (q && q.stem) bankStems.add(q.stem.trim().toLowerCase());
}
const clash = [...courseStems].filter((k) => bankStems.has(k));
check('sem stems do curso no banco FAA Powerplant', clash.length === 0, `=${clash.length}`);
// Media: só diagramas da casa (nenhuma fotografia entra neste curso)
check('media: nenhuma fotografia (só diagramas da casa)', !mediaTs.includes("kind: 'photo'"));

console.log(failures === 0 ? '\nFAAP1 COURSE GUARD: ALL OK' : `\nFAAP1 COURSE GUARD: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
