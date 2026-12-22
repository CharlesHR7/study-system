/* Curso de Balões (bal1) — guarda estrutural (21/dez/2026).
   O curso segue o molde do Human Factors One (páginas desenhadas):
   15 módulos, 62 lições, 186 perguntas de curso (3 por lição), cada
   lição com "On the ramp", "Key terms", ponte para a licença na última
   lição de cada módulo, glossário por módulo, e media registada para
   TODAS as lições (fotografia de domínio público ou diagrama da casa).
   O banco BREGS (exame TC) NÃO faz parte deste curso e não é tocado.
   Run from the repo root:  node scripts/test-bal1-course.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else { failures += 1; console.log(`FAIL  ${label} ${extra}`); }
}

const base = 'data/fam/bal1';
const meta = JSON.parse(fs.readFileSync(`${base}/metadata.json`, 'utf8'));
check('metadata: 15 módulos', meta.modules.length === 15, `=${meta.modules.length}`);
check('metadata: accessProducts [balloons] (paridade tcm1/tce1/str1/reg1)',
  JSON.stringify(meta.accessProducts) === JSON.stringify(['balloons']),
  `=${JSON.stringify(meta.accessProducts)}`);
check('metadata: contagens 15/62/186',
  meta.moduleCount === 15 && meta.lessonCount === 62 && meta.questionCount === 186,
  `=${meta.moduleCount}/${meta.lessonCount}/${meta.questionCount}`);

const mediaTs = fs.readFileSync('src/lib/fam/bal1Media.ts', 'utf8')
  + fs.readFileSync('src/lib/fam/bal1Diagrams.ts', 'utf8');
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
  check(`M${mod.id}: glossário ≥ 8 termos`, rows >= 8, `=${rows}`);

  const qs = JSON.parse(fs.readFileSync(`${dir}/questions.json`, 'utf8'));
  check(`M${mod.id}: nº de perguntas = metadata`, qs.length === mod.questionCount, `=${qs.length}/${mod.questionCount}`);
  const perLesson = {};
  for (const q of qs) {
    perLesson[q.tcTopicCode] = (perLesson[q.tcTopicCode] || 0) + 1;
    check(`${q.id}: examCode do curso (não BREGS)`, q.examCode === 'FAM-BAL1');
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

check('total: 62 lições', totalLessons === 62, `=${totalLessons}`);
check('total: 186 perguntas', totalQuestions === 186, `=${totalQuestions}`);

// Fotografias referenciadas têm de existir em public/figures/bal1/
for (const m of mediaTs.matchAll(/src: '\/figures\/bal1\/([^']+)'/g)) {
  check(`foto existe: ${m[1]}`, fs.existsSync(`public/figures/bal1/${m[1]}`));
}

// Âncora TC (auditoria 22/dez/2026): o módulo 14 e a lição 0.4 citam o
// TP 14038 (guia do exame BREGS); o defeito TP 12881 do str1/reg1 nunca
// existiu aqui e não pode entrar.
{
  const all = meta.modules.map((m) => fs.readFileSync(`${base}/module-${m.id}/lessons.md`, 'utf8')).join('\n');
  check('âncora: TP 14038 citado (módulo 14 + 0.4)', (all.match(/TP 14038/g) || []).length >= 3,
    `=${(all.match(/TP 14038/g) || []).length}`);
  check('âncora: TP 12881 ausente', !all.includes('TP 12881'));
  check('módulo 14: formato BREGS (25 questions / 70%)',
    fs.readFileSync(`${base}/module-14/lessons.md`, 'utf8').includes('25 multiple-choice questions')
    && fs.readFileSync(`${base}/module-14/lessons.md`, 'utf8').includes('70%'));
}

console.log(failures === 0 ? '\nBAL1 COURSE GUARD: ALL OK' : `\nBAL1 COURSE GUARD: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
