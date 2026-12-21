/* Curso Aircraft Inspection One (insp1) — guarda estrutural (21/dez/2026).
   O curso segue o molde do Human Factors One / Balões / REGS (páginas
   desenhadas): 8 módulos, 60 lições, 180 perguntas de curso
   (3 por lição), cada lição com "On the ramp", "Key terms", ponte
   para a licença na última lição de cada módulo, glossário por módulo
   em TABELA (convertido das balas originais, sem perda — contagens
   exactas por módulo fixadas abaixo), e media registada para TODAS
   as lições (fotografia de domínio público ou diagrama da casa).
   Run from the repo root:  node scripts/test-insp1-designed.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else { failures += 1; console.log(`FAIL  ${label} ${extra}`); }
}

const base = 'data/fam/insp1';
const meta = JSON.parse(fs.readFileSync(`${base}/metadata.json`, 'utf8'));
check('metadata: 8 módulos', meta.moduleCount === 8 && meta.modules.length === 8, `=${meta.modules.length}`);
check('metadata: 60 lições', meta.lessonCount === 60, `=${meta.lessonCount}`);
check('metadata: 180 perguntas', meta.questionCount === 180, `=${meta.questionCount}`);
check('metadata: produto fam-insp1', meta.product === 'fam-insp1');
check('metadata: categoria training', meta.category === 'training');

// Linhas de glossário convertidas (balas -> tabela), por módulo —
// contagem exacta das balas originais de 21/dez/2026 (total 106).
const GLOSSARY_ROWS = { 0: 9, 1: 12, 2: 17, 3: 14, 4: 15, 5: 15, 6: 14, 7: 10 };

const mediaTs = fs.readFileSync('src/lib/fam/insp1Media.ts', 'utf8')
  + ['partA', 'partB', 'partC', 'partD']
    .map((p) => fs.readFileSync(`src/lib/fam/insp1MediaParts/${p}.ts`, 'utf8'))
    .join('\n');
const mediaCodes = new Set([...mediaTs.matchAll(/^ {2}'(\d+\.\d+)':/gm)].map((m) => m[1]));
check('media: 60 entradas registadas', mediaCodes.size === 60, `=${mediaCodes.size}`);

let totalLessons = 0;
let totalQuestions = 0;
const allIds = new Set();

for (const mod of meta.modules) {
  const dir = `${base}/module-${mod.id}`;
  const md = fs.readFileSync(`${dir}/lessons.md`, 'utf8');
  const headings = [...md.matchAll(/^## Lesson (\d+)\.(\d+) — (.+)$/gm)]
    .map((m) => `Lesson ${m[1]}.${m[2]} — ${m[3]}`);
  check(`M${mod.num}: nº de lições = metadata`, headings.length === mod.lessonCount, `=${headings.length}/${mod.lessonCount}`);
  check(`M${mod.num}: títulos = metadata`, JSON.stringify(headings) === JSON.stringify(mod.lessons.slice(0, mod.lessonCount)));

  const parts = md.split(/^## /m).filter((p) => p.startsWith('Lesson '));
  for (const p of parts) {
    const code = p.match(/^Lesson (\d+\.\d+)/)[1];
    check(`M${mod.num} L${code}: On the ramp`, p.includes('**On the ramp:**'));
    check(`M${mod.num} L${code}: Key terms`, p.includes('**Key terms:**'));
    check(`M${mod.num} L${code}: media registada`, mediaCodes.has(code));
  }
  check(`M${mod.num}: última lição tem Licence bridge`, parts[parts.length - 1].includes('**Licence bridge:**'));
  check(`M${mod.num}: exactamente 1 Licence bridge no módulo`, (md.match(/\*\*Licence bridge:\*\*/g) || []).length === 1);
  const gloss = md.match(new RegExp(`^## Module ${mod.num} Glossary`, 'm'));
  check(`M${mod.num}: glossário presente`, !!gloss);
  const glossSection = md.split(/^## Module \d+ Glossary/m)[1] || '';
  const rows = glossSection.split('\n').filter((l) => l.startsWith('|') && !l.includes('---')).length - 1;
  check(`M${mod.num}: glossário = ${GLOSSARY_ROWS[mod.num]} termos (exactos)`, rows === GLOSSARY_ROWS[mod.num], `=${rows}`);
  check(`M${mod.num}: glossário ≥ 5 termos`, rows >= 5, `=${rows}`);
  check(`M${mod.num}: sem balas de glossário por converter`, !/^- \*\*.+?\*\* — /m.test(glossSection));

  const qs = JSON.parse(fs.readFileSync(`${dir}/questions.json`, 'utf8'));
  check(`M${mod.num}: nº de perguntas = metadata`, qs.length === mod.questionCount, `=${qs.length}/${mod.questionCount}`);
  const perLesson = {};
  for (const q of qs) {
    perLesson[q.tcTopicCode] = (perLesson[q.tcTopicCode] || 0) + 1;
    check(`${q.id}: examCode do curso (FAM-INSP1)`, q.examCode === 'FAM-INSP1');
    check(`${q.id}: 4 opções`, q.options.length === 4);
    const wrong = q.options.map((o) => o.id).filter((id) => id !== q.correctOptionId);
    check(`${q.id}: whyOthersAreWrong cobre as 3 erradas`,
      JSON.stringify(Object.keys(q.explanation.whyOthersAreWrong).sort()) === JSON.stringify(wrong.sort()));
    check(`${q.id}: id único`, !allIds.has(q.id));
    allIds.add(q.id);
  }
  check(`M${mod.num}: 3 perguntas por lição`, Object.values(perLesson).every((v) => v === 3)
    && Object.keys(perLesson).length === mod.lessonCount, JSON.stringify(perLesson));
  totalLessons += headings.length;
  totalQuestions += qs.length;
}

check('total: 60 lições', totalLessons === 60, `=${totalLessons}`);
check('total: 180 perguntas', totalQuestions === 180, `=${totalQuestions}`);

// Fotografias referenciadas têm de existir em public/figures/insp1/
for (const m of mediaTs.matchAll(/src: '\/figures\/insp1\/([^']+)'/g)) {
  check(`foto existe: ${m[1]}`, fs.existsSync(`public/figures/insp1/${m[1]}`));
}

console.log(failures === 0 ? '\nINSP1 DESIGNED GUARD: ALL OK' : `\nINSP1 DESIGNED GUARD: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
