/* Curso ANAC Grupo Motopropulsor (ancgmp1) — guarda estrutural
   (22/dez/2026). O curso segue o molde do ancbas1/anccel1 (páginas
   desenhadas): 11 módulos (boas-vindas + as 10 matérias da ementa
   oficial da habilitação GMP do MMA), 44 lições, 132 perguntas de
   curso (3 por lição), cada lição com "On the ramp", "Key terms"
   (rótulos em inglês = chaves do parser de hf1Designed.ts; corpo em
   PT-BR), Licence bridge na última lição de cada módulo, glossário
   por módulo, media registada para TODAS as lições (diagrama da
   casa) e — padrão novo da casa (Charles, 22/dez/2026) — bloco
   "Exam traps" CLASSIFICADO na última lição de CADA módulo. O
   banco ANAC GMP (exame ANAC, 500 questões) NÃO faz parte deste
   curso e não é tocado.
   Run from the repo root:  node scripts/test-ancgmp1-course.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else { failures += 1; console.log(`FAIL  ${label} ${extra}`); }
}

const base = 'data/fam/ancgmp1';
const meta = JSON.parse(fs.readFileSync(`${base}/metadata.json`, 'utf8'));
check('metadata: 11 módulos', meta.modules.length === 11, `=${meta.modules.length}`);
check('metadata: accessProducts = só o passe GMP (bundle concede anac-gmp)',
  JSON.stringify(meta.accessProducts) === JSON.stringify(['anac-gmp']),
  `=${JSON.stringify(meta.accessProducts)}`);
check('metadata: produto anac-gmp (passe do módulo)', meta.product === 'anac-gmp');
check('metadata: categoria licence', meta.category === 'licence');

const coursesTs = fs.readFileSync('src/lib/fam/courses.ts', 'utf8');
check('courses.ts: curso registado', coursesTs.includes("toCourse('ancgmp1', ancgmp1Meta)"));
const designedTs = fs.readFileSync('src/lib/fam/hf1Designed.ts', 'utf8');
check('hf1Designed.ts: ramo desenhado ancgmp1', designedTs.includes("courseSlug === 'ancgmp1'") && designedTs.includes('ANCGMP1_MEDIA'));
check('hf1Designed.ts: chave de parser Exam traps', designedTs.includes('/^exam traps$/i'));
const rendererTsx = fs.readFileSync('src/components/fam/Hf1DesignedLesson.tsx', 'utf8');
check('renderer: bloco traps desenhado', rendererTsx.includes("case 'traps':"));
const modulePg = fs.readFileSync('src/app/app/anac-gmp/gmp/page.tsx', 'utf8');
check('página do módulo GMP: courseSlot com Ancgmp1CourseCard', modulePg.includes('courseSlot={<Ancgmp1CourseCard licenceId="anac-gmp" bare />}'));
check('home do espaço anac-gmp: courseSlot com Ancgmp1CourseCard', fs.readFileSync('src/app/app/anac-gmp/page.tsx', 'utf8').includes('courseSlot={<Ancgmp1CourseCard licenceId="anac-gmp" />}'));
const mediaTs = fs.readFileSync('src/lib/fam/ancgmp1Media.ts', 'utf8')
  + ['partA', 'partB', 'partC', 'partD']
    .map((p) => fs.readFileSync(`src/lib/fam/ancgmp1MediaParts/${p}.ts`, 'utf8'))
    .join('\n');
const mediaCodes = new Set([...mediaTs.matchAll(/^ {2}'(\d+\.\d+)':/gm)].map((m) => m[1]));

const TRAP_TYPES = ['mixed unit', 'inverting word', 'neighbour number', 'right rule/wrong exception', 'swapped concept', 'extra/missing step'];

let totalLessons = 0;
let totalQuestions = 0;
let totalTraps = 0;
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
  // EXAM TRAPS (obrigatório em TODOS os módulos — padrão da casa 22/dez/2026)
  const lastLesson = parts[parts.length - 1];
  check(`M${mod.id}: última lição tem Exam traps`, lastLesson.includes('**Exam traps:**'));
  const trapsSeg = lastLesson.split('**Exam traps:**')[1] || '';
  const trapNames = [...trapsSeg.matchAll(/\*([^*]+)\*/g)].map((m) => m[1]);
  check(`M${mod.id}: ≥ 3 armadilhas nomeadas`, trapNames.length >= 3, `=${trapNames.length}`);
  check(`M${mod.id}: todas as armadilhas classificadas por tipo`,
    trapNames.every((n) => TRAP_TYPES.some((t) => n.includes(`(${t})`))),
    `=${JSON.stringify(trapNames)}`);
  totalTraps += trapNames.length;
  const gloss = md.match(new RegExp(`^## Module ${mod.num} Glossary`, 'm'));
  check(`M${mod.id}: glossário presente`, !!gloss);
  const rows = md.split('\n').filter((l) => l.startsWith('|') && !l.includes('---')).length - 1;
  check(`M${mod.id}: glossário ≥ 10 termos`, rows >= 10, `=${rows}`);

  const qs = JSON.parse(fs.readFileSync(`${dir}/questions.json`, 'utf8'));
  check(`M${mod.id}: nº de perguntas = metadata`, qs.length === mod.questionCount, `=${qs.length}/${mod.questionCount}`);
  const perLesson = {};
  for (const q of qs) {
    perLesson[q.tcTopicCode] = (perLesson[q.tcTopicCode] || 0) + 1;
    check(`${q.id}: examCode do curso (não o banco ANAC)`, q.examCode === 'FAM-ANCGMP');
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

check('total: 44 lições', totalLessons === 44, `=${totalLessons}`);
check('total: 132 perguntas', totalQuestions === 132, `=${totalQuestions}`);
check('total: traps em todos os 11 módulos (≥33)', totalTraps >= 33, `=${totalTraps}`);

// Sem stems duplicados dentro do curso nem contra o banco ANAC GMP.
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
for (const f of fs.readdirSync('data/anac-gmp')) {
  if (!f.endsWith('.json') || f === 'metadata.json') continue;
  const arr = JSON.parse(fs.readFileSync(`data/anac-gmp/${f}`, 'utf8'));
  if (Array.isArray(arr)) for (const q of arr) if (q && q.stem) bankStems.add(q.stem.trim().toLowerCase());
}
const clash = [...courseStems].filter((k) => bankStems.has(k));
check('sem stems do curso no banco ANAC GMP', clash.length === 0, `=${clash.length}`);
// Media: só diagramas da casa (nenhuma fotografia entra neste curso)
check('media: nenhuma fotografia (só diagramas da casa)', !mediaTs.includes("kind: 'photo'"));

console.log(failures === 0 ? '\nANCGMP1 COURSE GUARD: ALL OK' : `\nANCGMP1 COURSE GUARD: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
