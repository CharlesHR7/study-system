/* Costura curso↔folhas — F1 piloto AME/TC (dono, 23/dez/2026).
 *
 * Guardas do desenho (auditoria/costura-curso-folhas-2026-12-23.md §8)
 * com as decisões D1–D7 como aprovadas:
 *  G1 integridade dos mapas — todo o par lição↔folha aponta para
 *     lição/folha existente; toda a folha-alvo de P2 nos cursos do
 *     piloto tem ligação de módulo na casa da licença do curso ou a
 *     folha não tem ligações (régua da casa);
 *  G2 cobertura P1 — piso DURO do dono (D7 reformulada): ≥95% das
 *     questões de cada deck do piloto apontam pelo menos ao ASSUNTO
 *     (módulo). A precisão à lição é medida e reportada, sem piso.
 *     Deck E: a dívida das 118 questões de Práticas Padrão foi
 *     FECHADA pela ponte (dono, 23/dez/2026, "Construir a ponte no
 *     curso E"): os módulos 12–14 do tce1 ensinam os tópicos SPE de
 *     célula e sistemas de TP 14038 (verificado no guia oficial —
 *     todos os 9 conjuntos dentro do programa E) e a Rota 1.5 do
 *     gerador encaminha as 118 para as lições da ponte. A guarda
 *     exige: piso de assunto ≥95% também no E; conjunto sem ponteiro
 *     == registo de dívida (agora vazio — qualquer questão nova ao
 *     nível do curso faz falhar); e cada uma das 118 aponta
 *     exactamente para a lição fixada em costura-e-ponte.json.
 *     Cobertura medida após a ponte: 100% assunto · 90,7% lição;
 *  G3 fronteira de direitos (D3 reformulada) — nenhum par do piloto
 *     cruza a fronteira do passe: a lição-alvo de P1 pertence ao
 *     curso da própria licença do deck; as folhas de P2 abrem-se
 *     pela régua da casa para a licença do curso;
 *  G4 ausência de P1 durante a tentativa `test` — estrutural: o
 *     LessonPointerBlock só é usado no feedback da prática, no
 *     flashcard virado e na revisão pós-submissão
 *     (MissedQuestionsReview); a guarda conta os sítios no fonte;
 *  G5 fontes primárias — SHEET_SOURCES cobre todas as folhas menos
 *     as da dívida declarada (P05);
 *  G6 chaves i18n novas (stReviewInCourse, ddSub, ddLocked) nas 4
 *     línguas; "Deep dive" é o termo fixo (D1) no FamLessonFlow;
 *  G7 a rota sheet-teach verifica o passe (D2) — hasStudySheetAccess
 *     no fonte da rota.
 *
 * Correr da raiz: node scripts/test-costura-f1.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

let failures = 0;
let checks = 0;
function check(label, cond, extra = '') {
  checks += 1;
  if (cond) console.log(`  ok  ${label}`);
  else { failures += 1; console.log(`FAIL  ${label} ${extra}`); }
}
const read = (p) => fs.readFileSync(p, 'utf8');
function loadTs(rel, out, rewrites = {}) {
  let src = read(rel);
  for (const [from, to] of Object.entries(rewrites)) src = src.split(from).join(to);
  const js = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  fs.writeFileSync(out, js);
  return require(out);
}

loadTs('src/lib/moduleFlags.ts', '/tmp/h101-costura-module-flags.cjs');
loadTs('src/lib/easa.ts', '/tmp/h101-costura-easa.cjs', {
  './moduleFlags': '/tmp/h101-costura-module-flags.cjs',
});
const progress = loadTs('src/lib/progress.ts', '/tmp/h101-costura-progress.cjs', {
  '@/lib/easa': '/tmp/h101-costura-easa.cjs',
});
const compass = loadTs('src/lib/compassSheetsIndex.ts', '/tmp/h101-costura-compass.cjs');
loadTs('src/lib/stitching/easaModuleSheets.ts', '/tmp/h101-costura-easa-sheets.cjs');
const ms = loadTs('src/lib/studySheets/moduleSheets.ts', '/tmp/h101-costura-module-sheets.cjs', {
  '@/lib/compassSheetsIndex': '/tmp/h101-costura-compass.cjs',
  '@/lib/progress': '/tmp/h101-costura-progress.cjs',
  '@/lib/stitching/easaModuleSheets': '/tmp/h101-costura-easa-sheets.cjs',
});
const lsm = loadTs('src/lib/stitching/lessonSheetMap.ts', '/tmp/h101-costura-lsm.cjs');
const qlm = loadTs('src/lib/stitching/questionLessonMap.ts', '/tmp/h101-costura-qlm.cjs');
const ss = loadTs('src/lib/stitching/sheetSources.ts', '/tmp/h101-costura-sources.cjs');
const pilot = loadTs('src/lib/stitching/pilot.ts', '/tmp/h101-costura-pilot.cjs');

const { MODULE_SHEETS } = ms;
const { LESSON_SHEETS, SHEET_LESSONS, EASA_SUBJECT_SHEETS } = lsm;
const { QUESTION_LESSON, QUESTION_LESSON_STATS } = qlm;
const { SHEET_SOURCES, SHEET_SOURCE_DEBTS } = ss;

const sheets = JSON.parse(read('src/lib/studySheets/sheets.json'));
const sheetIds = new Set(sheets.map((s) => s.id));
const meta = (slug) => JSON.parse(read(`data/fam/${slug}/metadata.json`));
const lessonExists = (course, moduleId, topicCode) => {
  const m = meta(course).modules.find((mm) => String(mm.num).padStart(2, '0') === moduleId);
  if (m && m.lessons.some((l) => l.startsWith(`Lesson ${topicCode} `) || l.startsWith(`Lesson ${topicCode} —`))) return true;
  // dgr1: os títulos do metadata não trazem o prefixo "Lesson N.M" —
  // os topicCodes nascem dos cabeçalhos do lessons.md (ver gerador).
  try {
    const md = read(`data/fam/${course}/module-${moduleId}/lessons.md`);
    return new RegExp(`^## Lesson ${topicCode.replace('.', '\\.')}\\b`, 'm').test(md);
  } catch { return false; }
};

/* ---- G1: integridade dos mapas ---- */
console.log('G1 — integridade dos mapas:');
let pairCount = 0;
let badPair = 0;
for (const [key, ids] of Object.entries(LESSON_SHEETS)) {
  const [course, moduleId, topicCode] = key.split(':');
  pairCount += 1;
  if (!lessonExists(course, moduleId, topicCode)) { badPair += 1; console.log('   par sem lição:', key); }
  for (const id of ids) if (!sheetIds.has(id)) { badPair += 1; console.log('   par sem folha:', key, id); }
}
check(`LESSON_SHEETS: ${pairCount} pares, todos resolvem`, badPair === 0, `${badPair} maus`);
let badInverse = 0;
for (const [sid, refs] of Object.entries(SHEET_LESSONS)) {
  if (!sheetIds.has(sid)) badInverse += 1;
  for (const r of refs) {
    if (!(LESSON_SHEETS[`${r.course}:${r.moduleId}:${r.topicCode}`] ?? []).includes(sid)) badInverse += 1;
  }
}
check('SHEET_LESSONS é o inverso exacto de LESSON_SHEETS', badInverse === 0, `${badInverse}`);
check('EASA_SUBJECT_SHEETS existe e tem a montra 6:6.5 → C04',
  Array.isArray(EASA_SUBJECT_SHEETS['6:6.5']) && EASA_SUBJECT_SHEETS['6:6.5'].includes('C04'));
check('D6: R-FAA03 ligada à EASA (14:14.1(b))',
  (EASA_SUBJECT_SHEETS['14:14.1(b)'] ?? []).includes('R-FAA03'));

/* ---- G3: fronteira de direitos (D3) ---- */
console.log('G3 — mapas dentro da fronteira do passe:');
const COURSE_LICENCE = { tcm1: 'm', tce1: 'e', str1: 's', reg1: 'regs' };
const linkedLicencesOf = (sheetId) => {
  const out = new Set();
  for (const [key, links] of Object.entries(MODULE_SHEETS)) {
    if (links.some((l) => l.sheetId === sheetId)) out.add(key.split(':')[0]);
  }
  return out;
};
// Pares cruzados DECLARADOS (desenho §5.3): a folha existe e é o
// deep dive certo do tópico, mas não está ligada aos módulos daquela
// licença no banco — o bloco renderiza BLOQUEADO para esse passe
// (a cadeia mostra-se; o passe é que manda). reg1 12.1→C09 é o caso
// §5.3.3 do desenho; os de tce1/str1 nascem do mesmo facto medido:
// o banco E quase não liga folhas de tronco (os seus sheetIds são
// dos sets de aviónica) e o S não liga C11/V07. Qualquer par cruzado
// NOVO fora desta lista faz a guarda falhar.
const DECLARED_CROSS_PAIRS = new Set([
  'reg1:12:12.1>C09',
  'str1:04:4.4>C11',
  'str1:13:13.3>V07',
  'tce1:01:1.1>C01', 'tce1:01:1.2>C01', 'tce1:01:1.3>C01',
  'tce1:02:2.1>C10', 'tce1:02:2.2>C10', 'tce1:02:2.3>C10', 'tce1:02:2.4>C10',
  'tce1:05:5.4>C14', 'tce1:07:7.3>P07', 'tce1:11:11.3>C12',
]);
const crossFound = [];
for (const [key, ids] of Object.entries(LESSON_SHEETS)) {
  const [course] = key.split(':');
  const lic = COURSE_LICENCE[course];
  if (!lic) continue;
  for (const id of ids) {
    const linked = linkedLicencesOf(id);
    if (linked.size > 0 && !linked.has(lic)) crossFound.push(`${key}>${id}`);
  }
}
check('P2 do piloto: pares cruzados == lista declarada §5.3 (renderizam bloqueados)',
  JSON.stringify(crossFound.sort()) === JSON.stringify([...DECLARED_CROSS_PAIRS].sort()),
  `encontrados=${crossFound.length} declarados=${DECLARED_CROSS_PAIRS.size} ${crossFound.filter((c) => !DECLARED_CROSS_PAIRS.has(c)).join(' ')}`);
let crossQ = 0;
for (const [key, e] of Object.entries(QUESTION_LESSON)) {
  const lic = key.split(':')[0];
  const expected = { m: 'tcm1', e: 'tce1', s: 'str1', regs: 'reg1' }[lic];
  if (expected && e.course !== expected) crossQ += 1;
}
check('P1 do piloto: toda a questão aponta para o curso da sua licença', crossQ === 0, `${crossQ}`);

/* ---- G2: cobertura P1 (D7) ---- */
console.log('G2 — cobertura P1 por deck do piloto (piso duro: assunto ≥95%):');
for (const lic of ['m', 's', 'regs', 'e']) {
  const st = QUESTION_LESSON_STATS[lic];
  check(`${lic}: assunto ${st.subjectPct}% ≥ 95%`, st.subjectPct >= 95);
  console.log(`      ${lic}: lição ${st.lessonPct}% (métrica reportada, sem piso)`);
}
{
  // Ponte E (23/dez/2026): dívida fechada e encaminhamentos fixados.
  const unrouted = Object.entries(QUESTION_LESSON)
    .filter(([k, e]) => k.startsWith('e:') && e.level === 'course')
    .map(([k]) => k.slice(2))
    .sort();
  const declared = JSON.parse(read('scripts/costura-e-unrouted.json'));
  check('e: conjunto sem ponteiro == registo de dívida (vazio após a ponte)',
    JSON.stringify(unrouted) === JSON.stringify(declared),
    `sem ponteiro=${unrouted.length} declarados=${declared.length}`);
  const pin = JSON.parse(read('scripts/costura-e-ponte.json'));
  const pinIds = Object.keys(pin);
  let badPin = 0;
  for (const [qid, topicCode] of Object.entries(pin)) {
    const e = QUESTION_LESSON[`e:${qid}`];
    if (!e || e.level !== 'lesson' || e.course !== 'tce1' || e.topicCode !== topicCode) badPin += 1;
  }
  check(`e: as ${pinIds.length} questões da antiga dívida apontam para as lições da ponte fixadas`,
    pinIds.length === 118 && badPin === 0, `${badPin} desviadas`);
  const bridgeLessons = new Set(Object.values(pin));
  let missingLesson = 0;
  for (const code of bridgeLessons) {
    const [modId] = code.split('.');
    if (!lessonExists('tce1', modId.padStart(2, '0'), code)) missingLesson += 1;
  }
  check('e: todas as lições da ponte existem no tce1', missingLesson === 0, `${missingLesson}`);
}

/* ---- G5: fontes primárias ---- */
console.log('G5 — fontes primárias:');
check('SHEET_SOURCE_DEBTS == ["P05"]', JSON.stringify(SHEET_SOURCE_DEBTS) === JSON.stringify(['P05']));
const missingSources = [...sheetIds].filter((id) => !(SHEET_SOURCES[id]?.length > 0) && !SHEET_SOURCE_DEBTS.includes(id));
check('todas as folhas têm sources ou estão na dívida', missingSources.length === 0, missingSources.join(','));

/* ---- G6/G4/G7: fontes da UI e da rota ---- */
console.log('G6/G4/G7 — UI, i18n e rota sheet-teach:');
const i18n = read('src/lib/i18n.tsx');
for (const k of ['stReviewInCourse', 'ddSub', 'ddLocked']) {
  const n = (i18n.match(new RegExp(`${k}:`, 'g')) ?? []).length;
  check(`i18n ${k} nas 4 línguas`, n === 4, `got ${n}`);
}
const flow = read('src/components/fam/FamLessonFlow.tsx');
check('FamLessonFlow renderiza o termo fixo "Deep dive" (D1)', flow.includes('Deep dive') && flow.includes('ddSub'));
const engine = read('src/components/study/AdvancedEngine.tsx');
const pointerUses = (engine.match(/<LessonPointerBlock/g) ?? []).length;
check('LessonPointerBlock: exactamente 3 sítios (prática, flashcard, revisão)', pointerUses === 3, `got ${pointerUses}`);
check('LessonPointerBlock vive em MissedQuestionsReview (revisão pós-submissão)',
  engine.indexOf('<LessonPointerBlock') > engine.indexOf('function MissedQuestionsReview'));
const teach = read('src/app/api/study/sheet-teach/route.ts');
check('sheet-teach verifica o passe (D2)', teach.includes('hasStudySheetAccess'));
const deckRoute = read('src/app/api/study/deck/route.ts');
check('rota do deck anexa lessonRef no servidor', deckRoute.includes('attachLessonRefs'));
check('piloto: só tcm1/tce1/str1/reg1 e decks m/e/s/regs',
  ['tcm1', 'tce1', 'str1', 'reg1'].every((c) => pilot.STITCHING_PILOT_COURSES.has(c)) &&
  ['m', 'e', 's', 'regs'].every((l) => pilot.STITCHING_PILOT_DECK_LICENSES.has(l)));

console.log(`\n${checks} verificações, ${failures} falhas`);
process.exit(failures ? 1 : 0);
