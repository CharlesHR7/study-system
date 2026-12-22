/* Curso Fuel Tank Safety One (fts1) — guarda estrutural (21/dez/2026).
   O curso segue o molde do Human Factors One / Balões / REGS (páginas
   desenhadas): 8 módulos, 39 lições, 117 perguntas de curso
   (3 por lição), cada lição com "On the ramp", "Key terms", ponte
   para a licença na última lição de cada módulo, glossário por
   módulo em TABELA (parser desenhado lê | Term | Meaning |), e media
   registada para TODAS as lições (diagrama da casa desenhado a
   partir do texto da própria lição; 11 fotografias verificadas
   nas lições centrais desde 21/dez/2026).
   Run from the repo root:  node scripts/test-fts1-designed.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else { failures += 1; console.log(`FAIL  ${label} ${extra}`); }
}

const base = 'data/fam/fts1';
const meta = JSON.parse(fs.readFileSync(`${base}/metadata.json`, 'utf8'));
check('metadata: 8 módulos', meta.modules.length === 8, `=${meta.modules.length}`);
check('metadata: produto fam-fts1', meta.product === 'fam-fts1');
check('metadata: categoria training', meta.category === 'training');
check('metadata: 39 lições / 117 perguntas', meta.lessonCount === 39 && meta.questionCount === 117);

// Linhas de tabela esperadas por módulo = balas convertidas (contagem
// lossless da conversão de 21/dez/2026: 9 + 10×7 = 79).
const EXPECTED_GLOSSARY_ROWS = { '00': 9, '01': 10, '02': 10, '03': 10, '04': 10, '05': 10, '06': 10, '07': 10 };

const mediaTs = fs.readFileSync('src/lib/fam/fts1Media.ts', 'utf8')
  + ['partA', 'partB', 'partC', 'partD']
    .map((p) => fs.readFileSync(`src/lib/fam/fts1MediaParts/${p}.ts`, 'utf8'))
    .join('\n');
const mediaCodes = new Set([...mediaTs.matchAll(/^ {2}'(\d+\.\d+)':/gm)].map((m) => m[1]));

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
  const gloss = md.match(new RegExp(`^## Module ${mod.num} Glossary`, 'm'));
  check(`M${mod.id}: glossário presente`, !!gloss);
  const rows = md.split('\n').filter((l) => l.startsWith('|') && !l.includes('---')).length - 1;
  check(`M${mod.id}: glossário = ${EXPECTED_GLOSSARY_ROWS[mod.id]} termos convertidos`, rows === EXPECTED_GLOSSARY_ROWS[mod.id], `=${rows}`);
  check(`M${mod.id}: glossário ≥ 5 termos`, rows >= 5, `=${rows}`);
  totalGlossaryRows += rows;

  const qs = JSON.parse(fs.readFileSync(`${dir}/questions.json`, 'utf8'));
  check(`M${mod.id}: nº de perguntas = metadata`, qs.length === mod.questionCount, `=${qs.length}/${mod.questionCount}`);
  const perLesson = {};
  for (const q of qs) {
    perLesson[q.tcTopicCode] = (perLesson[q.tcTopicCode] || 0) + 1;
    check(`${q.id}: examCode do curso`, q.examCode === 'FAM-FTS1');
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
check('total: 79 termos de glossário', totalGlossaryRows === 79, `=${totalGlossaryRows}`);
check('media: 39 códigos registados', mediaCodes.size === 39, `=${mediaCodes.size}`);

// Fotografias referenciadas têm de existir em public/figures/fts1/
for (const m of mediaTs.matchAll(/src: '\/figures\/fts1\/([^']+)'/g)) {
  check(`foto existe: ${m[1]}`, fs.existsSync(`public/figures/fts1/${m[1]}`));
}

console.log(failures === 0 ? '\nFTS1 COURSE GUARD: ALL OK' : `\nFTS1 COURSE GUARD: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
