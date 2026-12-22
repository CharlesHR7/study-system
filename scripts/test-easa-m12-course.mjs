/* Curso EASA Module 12 (easa-m12) — guarda estrutural (21/dez/2026).
   Curso EASA escrito pela casa, no molde do Human Factors One /
   Balões / REGS / M10 / M9 / M7 / M6 / M11 (páginas desenhadas):
   19 módulos (Welcome + sub-módulos oficiais 12.1–12.19 do
   Appendix I ao Part-66, redacção do Regulamento (UE) 2023/989 —
   o Regulamento (UE) 2025/111 NÃO tocou no Módulo 12, e o 12.16
   é (Reserved), registado como tal no módulo do IMA), 76 lições,
   228 perguntas de curso (3 por lição), cada lição com
   "On the ramp", "Key terms", ponte para a licença na última
   lição de cada módulo, glossário por módulo, e media registada
   para TODAS as lições (fotografia de direitos limpos ou diagrama
   da casa). O banco EASA-M12 (exame Part-66) NÃO faz parte deste
   curso e não é tocado — as perguntas do curso têm examCode
   próprio (FAM-EASA-M12). Acesso: o curso não se vende avulso;
   abre com o premium dos passes das trilhas que TÊM Módulo 12
   (metadata.accessProducts = easa-a/b1 — o M12 NÃO existe nas
   trilhas B2 nem B3).
   Run from the repo root:  node scripts/test-easa-m12-course.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else { failures += 1; console.log(`FAIL  ${label} ${extra}`); }
}

const base = 'data/fam/easa-m12';
const meta = JSON.parse(fs.readFileSync(`${base}/metadata.json`, 'utf8'));
check('metadata: 19 módulos', meta.modules.length === 19, `=${meta.modules.length}`);
check('metadata: produto lógico easa-m12', meta.product === 'easa-m12');
check('metadata: categoria licence', meta.category === 'licence');
check(
  'metadata: accessProducts = trilhas com M12 (a/b1)',
  JSON.stringify(meta.accessProducts) === JSON.stringify(['easa-a', 'easa-b1']),
  `=${JSON.stringify(meta.accessProducts)}`,
);

// Registo e fiação (as lacunas da guarda do reg1, corrigidas aqui):
const coursesTs = fs.readFileSync('src/lib/fam/courses.ts', 'utf8');
check('courses.ts: curso registado', coursesTs.includes("toCourse('easa-m12', easaM12Meta)"));
check('courses.ts: helper courseAccessProducts', coursesTs.includes('export function courseAccessProducts'));
const designedTs = fs.readFileSync('src/lib/fam/hf1Designed.ts', 'utf8');
check(
  'hf1Designed.ts: ramo desenhado easa-m11',
  designedTs.includes("courseSlug === 'easa-m12'") && designedTs.includes('EASA_M12_MEDIA'),
);
const serverAuthTs = fs.readFileSync('src/lib/serverAuth.ts', 'utf8');
check(
  'serverAuth.ts: famTiers deriva por accessProducts (.some)',
  serverAuthTs.includes('courseAccessProducts(course).some'),
);

const mediaTs =
  fs.readFileSync('src/lib/fam/easaM12Media.ts', 'utf8') +
  fs.readFileSync('src/lib/fam/easaM12Photos.ts', 'utf8') +
  ['partA', 'partB', 'partC']
    .map((p) => fs.readFileSync(`src/lib/fam/easaM12MediaParts/${p}.ts`, 'utf8'))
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
    check(`${q.id}: examCode do curso (não EASA-M12)`, q.examCode === 'FAM-EASA-M12');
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

check('total: 76 lições', totalLessons === 76, `=${totalLessons}`);
check('total: 228 perguntas', totalQuestions === 228, `=${totalQuestions}`);
check('media: 76 lições cobertas', mediaCodes.size === 76, `=${mediaCodes.size}`);

// Fotografias referenciadas têm de existir em public/figures/easa-m11/
for (const m of mediaTs.matchAll(/src: '\/figures\/easa-m11\/([^']+)'/g)) {
  check(`foto existe: ${m[1]}`, fs.existsSync(`public/figures/easa-m12/${m[1]}`));
}
for (const m of mediaTs.matchAll(/"src": "\/figures\/easa-m12\/([^"]+)"/g)) {
  check(`foto existe: ${m[1]}`, fs.existsSync(`public/figures/easa-m12/${m[1]}`));
}

// O banco de exame EASA-M12 não é o curso: nenhum ficheiro do curso
// pode declarar o examCode do banco.
for (const mod of meta.modules) {
  const qs = JSON.parse(fs.readFileSync(`${base}/module-${mod.id}/questions.json`, 'utf8'));
  check(`M${mod.id}: nenhuma pergunta com examCode do banco`, qs.every((q) => q.examCode !== 'EASA-M12'));
}

console.log(failures === 0 ? '\nEASA-M12 COURSE GUARD: ALL OK' : `\nEASA-M12 COURSE GUARD: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
