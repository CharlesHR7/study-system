/* Curso Chemical Safety One (cs1) — guarda estrutural das páginas
   desenhadas (21/dez/2026).
   O curso segue o molde do Human Factors One (páginas desenhadas):
   8 módulos, 39 lições, 117 perguntas de curso (3 por lição), cada
   lição com "On the ramp" e "Key terms", ponte para a licença na
   última lição de cada módulo, glossário por módulo em TABELA
   (o parser hf1Designed.ts só lê o glossário de uma tabela
   "| Term | Meaning |"), e media registada para TODAS as lições
   (diagrama da casa desenhado dos termos-chave da própria lição —
   este curso não usa fotografias no registo; as imagens embutidas
   na prosa das lições não são tocadas).
   Run from the repo root:  node scripts/test-cs1-designed.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else { failures += 1; console.log(`FAIL  ${label} ${extra}`); }
}

const base = 'data/fam/cs1';
const meta = JSON.parse(fs.readFileSync(`${base}/metadata.json`, 'utf8'));
check('metadata: 8 módulos', meta.modules.length === 8, `=${meta.modules.length}`);
check('metadata: 39 lições', meta.lessonCount === 39, `=${meta.lessonCount}`);
check('metadata: 117 perguntas', meta.questionCount === 117, `=${meta.questionCount}`);
check('metadata: produto fam-cs1', meta.product === 'fam-cs1');
check('metadata: categoria training', meta.category === 'training');

const mediaTs = fs.readFileSync('src/lib/fam/cs1Media.ts', 'utf8');
const mediaCodes = new Set([...mediaTs.matchAll(/^ {2}'(\d+\.\d+)':/gm)].map((m) => m[1]));

// Linhas de glossário convertidas (balas -> tabela), por módulo:
// contagens exactas medidas na conversão de 21/dez/2026 (60 no total).
const EXPECTED_GLOSSARY_ROWS = { '00': 6, '01': 10, '02': 6, '03': 5, '04': 9, '05': 8, '06': 10, '07': 6 };

let totalLessons = 0;
let totalQuestions = 0;
let totalGlossaryRows = 0;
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
  check(`M${mod.id}: exactamente uma Licence bridge no módulo`,
    (md.match(/\*\*Licence bridge:\*\*/g) || []).length === 1);

  const gloss = md.match(new RegExp(`^## Module ${mod.num} Glossary`, 'm'));
  check(`M${mod.id}: glossário presente`, !!gloss);
  const glossBody = gloss ? md.slice(md.indexOf(gloss[0])) : '';
  const rows = glossBody.split('\n')
    .filter((l) => l.startsWith('|') && !l.includes('---') && !/^\| Term \|/.test(l)).length;
  check(`M${mod.id}: glossário em tabela = ${EXPECTED_GLOSSARY_ROWS[mod.id]} termos`,
    rows === EXPECTED_GLOSSARY_ROWS[mod.id], `=${rows}`);
  check(`M${mod.id}: glossário ≥ 5 termos`, rows >= 5, `=${rows}`);
  check(`M${mod.id}: glossário sem balas por converter`,
    !/^- \*\*/m.test(glossBody));
  totalGlossaryRows += rows;

  const qs = JSON.parse(fs.readFileSync(`${dir}/questions.json`, 'utf8'));
  check(`M${mod.id}: nº de perguntas = metadata`, qs.length === mod.questionCount, `=${qs.length}/${mod.questionCount}`);
  const perLesson = {};
  for (const q of qs) {
    perLesson[q.tcTopicCode] = (perLesson[q.tcTopicCode] || 0) + 1;
    check(`${q.id}: examCode do curso`, q.examCode === 'FAM-CS1');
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

check('total: 39 lições', totalLessons === 39, `=${totalLessons}`);
check('total: 117 perguntas', totalQuestions === 117, `=${totalQuestions}`);
check('total: 60 termos de glossário convertidos', totalGlossaryRows === 60, `=${totalGlossaryRows}`);
check('media: 39 entradas (uma por lição)', mediaCodes.size === 39, `=${mediaCodes.size}`);

// Fotografias referenciadas no registo têm de existir em public/figures/cs1/
for (const m of mediaTs.matchAll(/src: '\/figures\/cs1\/([^']+)'/g)) {
  check(`foto existe: ${m[1]}`, fs.existsSync(`public/figures/cs1/${m[1]}`));
}

console.log(failures === 0 ? '\nCS1 DESIGNED GUARD: ALL OK' : `\nCS1 DESIGNED GUARD: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
