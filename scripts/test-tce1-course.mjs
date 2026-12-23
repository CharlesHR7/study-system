/* Curso Licence E (tce1) — guarda estrutural (22/dez/2026;
   ponte de Práticas Padrão 23/dez/2026).
   O curso segue o molde do Human Factors One / Balões / REGS
   (páginas desenhadas): 15 módulos, 60 lições, 180 perguntas de
   curso (3 por lição), cada lição com "On the ramp", "Key terms",
   ponte para a licença na última lição de cada módulo, glossário
   por módulo, e media registada para TODAS as lições (diagrama da
   casa; na ponte — partE — também figuras oficiais da FAA em
   domínio público com crédito). Os módulos 12–14 são a ponte que
   ensina os tópicos SPE de célula e sistemas (TP 14038 secções 8,
   9, 13, 14, 16, 17, 19, 20, 22) que o banco E testa. O banco E
   (exame TC, 996 questões) NÃO faz parte deste curso e não é
   tocado.
   Run from the repo root:  node scripts/test-tce1-course.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else { failures += 1; console.log(`FAIL  ${label} ${extra}`); }
}

const base = 'data/fam/tce1';
const meta = JSON.parse(fs.readFileSync(`${base}/metadata.json`, 'utf8'));
check('metadata: 15 módulos', meta.modules.length === 15, `=${meta.modules.length}`);
check('metadata: accessProducts = passe M', JSON.stringify(meta.accessProducts) === JSON.stringify(['e']), `=${JSON.stringify(meta.accessProducts)}`);
check('metadata: produto m (passe da licença)', meta.product === 'e');
check('metadata: categoria licence', meta.category === 'licence');

const coursesTs = fs.readFileSync('src/lib/fam/courses.ts', 'utf8');
check('courses.ts: curso registado', coursesTs.includes("toCourse('tce1', tce1Meta)"));
const designedTs = fs.readFileSync('src/lib/fam/hf1Designed.ts', 'utf8');
check('hf1Designed.ts: ramo desenhado tce1', designedTs.includes("courseSlug === 'tce1'") && designedTs.includes('TCE1_MEDIA'));
for (const pg of ['standard-practices', 'rating-avionics']) {
  const pgTs = fs.readFileSync(`src/app/app/e/${pg}/page.tsx`, 'utf8');
  check(`página M ${pg}: courseSlot com Tce1CourseCard`, pgTs.includes('courseSlot={<Tce1CourseCard licenceId="e" bare />}'));
}
check('home E: cartão na home E', fs.readFileSync('src/app/app/e/page.tsx', 'utf8').includes("titleKey: 'tce1CourseT'"));
const mediaTs = fs.readFileSync('src/lib/fam/tce1Media.ts', 'utf8')
  + ['partA', 'partB', 'partC', 'partD', 'partE']
    .map((p) => fs.readFileSync(`src/lib/fam/tce1MediaParts/${p}.ts`, 'utf8'))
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
  check(`M${mod.id}: última lição tem Licence bridge`, parts[parts.length - 1].includes('**Licence bridge:**'));
  const gloss = md.match(new RegExp(`^## Module ${mod.num} Glossary`, 'm'));
  check(`M${mod.id}: glossário presente`, !!gloss);
  const rows = md.split('\n').filter((l) => l.startsWith('|') && !l.includes('---')).length - 1;
  check(`M${mod.id}: glossário ≥ 10 termos`, rows >= 10, `=${rows}`);

  const qs = JSON.parse(fs.readFileSync(`${dir}/questions.json`, 'utf8'));
  check(`M${mod.id}: nº de perguntas = metadata`, qs.length === mod.questionCount, `=${qs.length}/${mod.questionCount}`);
  const perLesson = {};
  for (const q of qs) {
    perLesson[q.tcTopicCode] = (perLesson[q.tcTopicCode] || 0) + 1;
    check(`${q.id}: examCode do curso (não o banco S)`, q.examCode === 'FAM-TCE1');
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

check('total: 60 lições', totalLessons === 60, `=${totalLessons}`);
check('total: 180 perguntas', totalQuestions === 180, `=${totalQuestions}`);

// Sem stems duplicados dentro do curso nem contra o banco de exame M.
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
for (const sub of ['standardpractices', 'e-rating']) {
  const dir = `data/e/${sub}`;
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.json') || f === 'metadata.json') continue;
    const arr = JSON.parse(fs.readFileSync(`${dir}/${f}`, 'utf8'));
    if (Array.isArray(arr)) for (const q of arr) if (q && q.stem) bankStems.add(q.stem.trim().toLowerCase());
  }
}
const clash = [...courseStems].filter((k) => bankStems.has(k));
check('sem stems do curso no banco E', clash.length === 0, `=${clash.length}`);
// Media: diagramas da casa nas parts A–D; na ponte (partE) entram
// apenas figuras oficiais da FAA em domínio público, com crédito e
// página oficial registados (decisão do dono, 23/dez/2026: ilustração
// de procedimento só de fonte oficial/domínio público).
const mediaPartsAD = ['partA', 'partB', 'partC', 'partD']
  .map((p) => fs.readFileSync(`src/lib/fam/tce1MediaParts/${p}.ts`, 'utf8')).join('\n');
check('media A–D: nenhuma fotografia (só diagramas da casa)', !mediaPartsAD.includes("kind: 'photo'"));
const partE = fs.readFileSync('src/lib/fam/tce1MediaParts/partE.ts', 'utf8');
check('media ponte: exatamente 3 figuras oficiais', (partE.match(/kind: 'photo'/g) ?? []).length === 3);
check('media ponte: 3 licenças Public domain', (partE.match(/license: 'Public domain'/g) ?? []).length === 3);
check('media ponte: 3 créditos FAA', (partE.match(/credit: 'FAA — /g) ?? []).length === 3);
check('media ponte: 3 páginas oficiais faa.gov', (partE.match(/page: 'https:\/\/www\.faa\.gov\//g) ?? []).length === 3);

console.log(failures === 0 ? '\nTCE1 COURSE GUARD: ALL OK' : `\nTCE1 COURSE GUARD: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
