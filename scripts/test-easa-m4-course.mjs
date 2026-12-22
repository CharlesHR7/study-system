/* Curso EASA Module 4 (easa-m4) — guarda estrutural (21/dez/2026).
   O nono curso EASA escrito pela casa, no molde do Human
   Factors One / Balões / REGS / M10 / M9 / M7 / M6 / M11 / M1 / M2 / M3
   (páginas desenhadas): 10 módulos (Welcome + sub-módulos
   oficiais 4.1.1(a)/(b), 4.1.2(a)/(b), 4.1.3(a)/(b), 4.2 e
   4.3(a)/(b) do Appendix I ao Part-66, redacção do
   Regulamento (UE) 2023/989 — o Regulamento (UE) 2025/111 não
   tocou no Módulo 4), 40 lições, 120 perguntas de curso (3 por
   lição), cada lição com "On the ramp", "Key terms", ponte para a
   licença na última lição de cada módulo, glossário por módulo, e
   media registada para TODAS as lições (fotografia de direitos
   limpos verificada na Wikimedia Commons ou diagrama da casa).
   O banco EASA-M4 (exame Part-66) NÃO faz parte deste curso e
   não é tocado — as perguntas do curso têm examCode próprio
   (FAM-EASA-M4). Acesso: o curso não se vende avulso; abre com o
   premium dos passes das trilhas B1/B2/B3
   (metadata.accessProducts = easa-b1/b2/b3) — o Módulo 4 NÃO
   existe na trilha A.
   Run from the repo root:  node scripts/test-easa-m4-course.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else { failures += 1; console.log(`FAIL  ${label} ${extra}`); }
}

const base = 'data/fam/easa-m4';
const meta = JSON.parse(fs.readFileSync(`${base}/metadata.json`, 'utf8'));
check('metadata: 10 módulos', meta.modules.length === 10, `=${meta.modules.length}`);
check('metadata: produto lógico easa-m4', meta.product === 'easa-m4');
check('metadata: categoria licence', meta.category === 'licence');
check(
  'metadata: accessProducts = trilhas B1/B2/B3 (sem A — o M4 não existe na trilha A)',
  JSON.stringify(meta.accessProducts) === JSON.stringify(['easa-b1', 'easa-b2', 'easa-b3']),
  `=${JSON.stringify(meta.accessProducts)}`,
);

// Registo e fiação (as lacunas da guarda do reg1, corrigidas aqui):
const coursesTs = fs.readFileSync('src/lib/fam/courses.ts', 'utf8');
check('courses.ts: curso registado', coursesTs.includes("toCourse('easa-m4', easaM4Meta)"));
check('courses.ts: helper courseAccessProducts', coursesTs.includes('export function courseAccessProducts'));
const designedTs = fs.readFileSync('src/lib/fam/hf1Designed.ts', 'utf8');
check(
  'hf1Designed.ts: ramo desenhado easa-m4',
  designedTs.includes("courseSlug === 'easa-m4'") && designedTs.includes('EASA_M4_MEDIA'),
);
const serverAuthTs = fs.readFileSync('src/lib/serverAuth.ts', 'utf8');
check(
  'serverAuth.ts: famTiers deriva por accessProducts (.some)',
  serverAuthTs.includes('courseAccessProducts(course).some'),
);

const mediaTs =
  fs.readFileSync('src/lib/fam/easaM4Media.ts', 'utf8') +
  fs.readFileSync('src/lib/fam/easaM4Photos.ts', 'utf8') +
  '' +
  ['partA', 'partB']
    .map((p) => fs.readFileSync(`src/lib/fam/easaM4MediaParts/${p}.ts`, 'utf8'))
    .join('\n');
const mediaCodes = new Set([...mediaTs.matchAll(/^ {2}'(\d+\.\d+)':/gm)].map((m) => m[1]));

let totalLessons = 0;
let totalQuestions = 0;
const allIds = new Set();

for (const mod of meta.modules) {
  const dir = `${base}/module-${mod.id}`;
  const md = fs.readFileSync(`${dir}/lessons.md`, 'utf8');
  const headings = [...md.matchAll(/^## Lesson (\d+)\.(\d+) — (.+)$/gm)].map(
    (m) => `Lesson ${m[1]}.${m[2]} — ${m[3]}`,
  );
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
    check(`${q.id}: examCode do curso (não EASA-M4)`, q.examCode === 'FAM-EASA-M4');
    check(`${q.id}: 4 opções`, q.options.length === 4);
    const wrong = q.options.map((o) => o.id).filter((id) => id !== q.correctOptionId);
    check(
      `${q.id}: whyOthersAreWrong cobre as 3 erradas`,
      JSON.stringify(Object.keys(q.explanation.whyOthersAreWrong).sort()) === JSON.stringify(wrong.sort()),
    );
    check(`${q.id}: id único`, !allIds.has(q.id));
    allIds.add(q.id);
  }
  check(
    `M${mod.id}: 3 perguntas por lição`,
    Object.values(perLesson).every((v) => v === 3) && Object.keys(perLesson).length === mod.lessonCount,
    JSON.stringify(perLesson),
  );
  totalLessons += headings.length;
  totalQuestions += qs.length;
}

check('total: 40 lições', totalLessons === 40, `=${totalLessons}`);
check('total: 120 perguntas', totalQuestions === 120, `=${totalQuestions}`);
check('media: 40 lições cobertas', mediaCodes.size === 40, `=${mediaCodes.size}`);

// Fotografias referenciadas têm de existir em public/figures/easa-m4/
for (const m of mediaTs.matchAll(/src: '\/figures\/easa-m4\/([^']+)'/g)) {
  check(`foto existe: ${m[1]}`, fs.existsSync(`public/figures/easa-m4/${m[1]}`));
}
for (const m of mediaTs.matchAll(/"src": "\/figures\/easa-m4\/([^"]+)"/g)) {
  check(`foto existe: ${m[1]}`, fs.existsSync(`public/figures/easa-m4/${m[1]}`));
}

// O banco de exame EASA-M4 não é o curso: nenhum ficheiro do curso
// pode declarar o examCode do banco.
for (const mod of meta.modules) {
  const qs = JSON.parse(fs.readFileSync(`${base}/module-${mod.id}/questions.json`, 'utf8'));
  check(`M${mod.id}: nenhuma pergunta com examCode do banco`, qs.every((q) => q.examCode !== 'EASA-M4'));
}

console.log(failures === 0 ? '\nEASA-M4 COURSE GUARD: ALL OK' : `\nEASA-M4 COURSE GUARD: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
