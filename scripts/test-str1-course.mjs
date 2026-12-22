/* Curso Structures (str1) — guarda estrutural (21/dez/2026;
   actualizada 22/dez/2026 na auditoria de paridade com tcm1/tce1).
   O curso segue o molde do Human Factors One / Balões / REGS
   (páginas desenhadas): 14 módulos, 56 lições, 168 perguntas de
   curso (3 por lição), cada lição com "On the ramp", "Key terms",
   ponte para a licença na última lição de cada módulo, glossário
   por módulo, e media registada para TODAS as lições (fotografia de
   domínio público ou diagrama da casa). A espinha cobre o TP 14038
   da S: SPS §§1–12 com o mesmo peso do ST §§13–20; o módulo 13
   (22/dez/2026) fecha os subtópicos SPS §4.5/§1.11/§1.8/§4.7/§12.5
   e o metadata declara accessProducts ['s']. O banco S (exame TC,
   313 questões) NÃO faz parte deste curso e não é tocado.
   Run from the repo root:  node scripts/test-str1-course.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else { failures += 1; console.log(`FAIL  ${label} ${extra}`); }
}

const base = 'data/fam/str1';
const meta = JSON.parse(fs.readFileSync(`${base}/metadata.json`, 'utf8'));
check('metadata: 14 módulos', meta.modules.length === 14, `=${meta.modules.length}`);
check('metadata: accessProducts [s] (paridade tcm1/tce1)', JSON.stringify(meta.accessProducts) === JSON.stringify(['s']), `=${JSON.stringify(meta.accessProducts)}`);
check('metadata: produto s (passe da licença)', meta.product === 's');
check('metadata: categoria licence', meta.category === 'licence');

const mediaTs = fs.readFileSync('src/lib/fam/str1Media.ts', 'utf8')
  + ['partA', 'partB', 'partC', 'partD', 'partE']
    .map((p) => fs.readFileSync(`src/lib/fam/str1MediaParts/${p}.ts`, 'utf8'))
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
    check(`${q.id}: examCode do curso (não o banco S)`, q.examCode === 'FAM-STR1');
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

check('total: 56 lições', totalLessons === 56, `=${totalLessons}`);
check('total: 168 perguntas', totalQuestions === 168, `=${totalQuestions}`);

// Fotografias referenciadas têm de existir em public/figures/str1/
for (const m of mediaTs.matchAll(/src: '\/figures\/str1\/([^']+)'/g)) {
  check(`foto existe: ${m[1]}`, fs.existsSync(`public/figures/str1/${m[1]}`));
}

console.log(failures === 0 ? '\nSTR1 COURSE GUARD: ALL OK' : `\nSTR1 COURSE GUARD: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
