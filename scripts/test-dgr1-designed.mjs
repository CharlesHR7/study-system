/* Curso Dangerous Goods One (dgr1) — guarda estrutural da página
   desenhada (21/dez/2026).
   O curso segue o molde do Human Factors One / Balões / REGS
   (páginas desenhadas): 8 módulos, 39 lições, 117 perguntas de curso
   (3 por lição), cada lição com "On the ramp" e "Key terms", ponte
   para a licença na última lição de cada módulo, glossário por
   módulo em TABELA (| Term | Meaning |) e media registada para
   TODAS as lições (fotografia de domínio público ou diagrama da
   casa, em src/lib/fam/dgr1Media.ts + dgr1MediaParts/partA–C).
   Run from the repo root:  node scripts/test-dgr1-designed.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else { failures += 1; console.log(`FAIL  ${label} ${extra}`); }
}

const base = 'data/fam/dgr1';
const meta = JSON.parse(fs.readFileSync(`${base}/metadata.json`, 'utf8'));
check('metadata: 8 módulos', meta.modules.length === 8, `=${meta.modules.length}`);
check('metadata: 39 lições', meta.lessonCount === 39, `=${meta.lessonCount}`);
check('metadata: 117 perguntas', meta.questionCount === 117, `=${meta.questionCount}`);
check('metadata: produto fam-dgr1', meta.product === 'fam-dgr1');
check('metadata: categoria training', meta.category === 'training');

// Contagem exacta de linhas de glossário convertidas por módulo
// (boletins originais antes da conversão para tabela, 21/dez/2026).
const GLOSS_ROWS = { '00': 6, '01': 16, '02': 8, '03': 10, '04': 8, '05': 8, '06': 8, '07': 8 };

const mediaTs = fs.readFileSync('src/lib/fam/dgr1Media.ts', 'utf8')
  + ['partA', 'partB', 'partC']
    .map((p) => fs.readFileSync(`src/lib/fam/dgr1MediaParts/${p}.ts`, 'utf8'))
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
  check(`M${mod.id}: títulos = metadata`, JSON.stringify(headings.map((h) => h.replace(/^Lesson \d+\.\d+ — /, ''))) === JSON.stringify(mod.lessons.slice(0, mod.lessonCount)));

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
  const rows = md.split('\n').filter((l) => l.startsWith('|') && !l.includes('---') && !l.startsWith('| Term')).length;
  check(`M${mod.id}: glossário = ${GLOSS_ROWS[mod.id]} linhas (boletins originais)`, rows === GLOSS_ROWS[mod.id], `=${rows}`);
  check(`M${mod.id}: glossário ≥ 5 linhas`, rows >= 5, `=${rows}`);

  const qs = JSON.parse(fs.readFileSync(`${dir}/questions.json`, 'utf8'));
  check(`M${mod.id}: nº de perguntas = metadata`, qs.length === mod.questionCount, `=${qs.length}/${mod.questionCount}`);
  const perLesson = {};
  for (const q of qs) {
    perLesson[q.tcTopicCode] = (perLesson[q.tcTopicCode] || 0) + 1;
    check(`${q.id}: examCode do curso`, q.examCode === 'FAM-DGR1');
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
check('media: 39 entradas (uma por lição)', mediaCodes.size === 39, `=${mediaCodes.size}`);

// Fotografias referenciadas têm de existir em public/figures/dgr1/
for (const m of mediaTs.matchAll(/src: '\/figures\/dgr1\/([^']+)'/g)) {
  check(`foto existe: ${m[1]}`, fs.existsSync(`public/figures/dgr1/${m[1]}`));
}

console.log(failures === 0 ? '\nDGR1 DESIGNED GUARD: ALL OK' : `\nDGR1 DESIGNED GUARD: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
