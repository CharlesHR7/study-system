/* Preview de leitura do DONO na cadeia de lições (proprietário,
   21/dez/2026 17:00–17:01, aprovado com a condição "só se não
   atrapalhar nada"): a conta DELE (isOwnerEmail, verificado no
   servidor) abre qualquer lição dos cursos com cadeia (Training +
   bal1/reg1) para NAVEGAÇÃO/LEITURA, sem o desbloqueio por 70% —
   a cadeia impedia-o de rever o próprio produto. Este teste fixa:
   1. a matriz pura lessonChainUnlocked (completionRules.ts):
      (a) o dono abre uma lição trancada; (b) uma conta normal
      continua trancada; a régua do aluno não muda em nada;
   2. a pureza da decisão: completionRules.ts não escreve progresso
      (sem localStorage, sem save/record) — abrir não alimenta
      mastery, percentagens nem contadores;
   3. a ligação: a página de aulas deriva ownerPreview de
      isOwnerEmail(sessionUser) NO SERVIDOR (nunca de isSiteAdmin —
      admins concedidos não ganham o preview — e nunca do cliente);
   4. o anti-escrita do fluxo: a única escrita de aulas concluídas
      no FamLessonFlow continua a ser handlePassed (aprovação real),
      e nas lições abertas só pelo preview o teste rápido recebe
      suppressEmptyAutoPass (o caso "sem perguntas" não marca nada);
      recordLessonTest continua a existir num só sítio: o submit.
   Run from the repo root:  node scripts/test-owner-lesson-preview.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

let failures = 0;
let checks = 0;
function check(label, cond, extra = '') {
  checks += 1;
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}
const read = (p) => fs.readFileSync(p, 'utf8');

/* ---- 1. matriz pura ---- */
console.log('lessonChainUnlocked matrix:');
{
  const src = read('src/lib/fam/completionRules.ts');
  const out = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  fs.writeFileSync('/tmp/completionRules-owner-preview.cjs', out);
  const lib = require('/tmp/completionRules-owner-preview.cjs');
  const f = lib.lessonChainUnlocked;
  check('função exportada', typeof f === 'function');

  // (a) o dono abre lições trancadas — leitura apenas
  check('(a) dono abre a 3.ª lição sem a 2.ª aprovada',
    f({ isLesson: true, index: 2, prevModulePassed: true, prevLessonPassed: false, ownerPreview: true }) === true);
  check('(a) dono abre a 1.ª lição de um módulo sem o anterior aprovado',
    f({ isLesson: true, index: 0, prevModulePassed: false, prevLessonPassed: false, ownerPreview: true }) === true);

  // (b) conta normal continua trancada, régua intacta
  check('(b) aluno: 3.ª lição trancada sem a 2.ª aprovada',
    f({ isLesson: true, index: 2, prevModulePassed: true, prevLessonPassed: false, ownerPreview: false }) === false);
  check('(b) aluno: 1.ª lição trancada sem o módulo anterior aprovado',
    f({ isLesson: true, index: 0, prevModulePassed: false, prevLessonPassed: false, ownerPreview: false }) === false);
  check('aluno: 1.ª lição abre com o módulo anterior aprovado',
    f({ isLesson: true, index: 0, prevModulePassed: true, prevLessonPassed: false, ownerPreview: false }) === true);
  check('aluno: lição seguinte abre com a anterior aprovada',
    f({ isLesson: true, index: 1, prevModulePassed: false, prevLessonPassed: true, ownerPreview: false }) === true);
  check('secção que não é lição nunca tranca (ambos)',
    f({ isLesson: false, index: -1, prevModulePassed: false, prevLessonPassed: false, ownerPreview: false }) === true &&
    f({ isLesson: false, index: -1, prevModulePassed: false, prevLessonPassed: false, ownerPreview: true }) === true);

  /* ---- 2. pureza: a decisão não escreve progresso ---- */
  console.log('purity of the decision module:');
  check('(c) completionRules sem localStorage nem escritas de progresso',
    !/localStorage\.(getItem|setItem|removeItem)/.test(src) && !/saveLessonsDone\(/.test(src) && !/recordLessonTest\(/.test(src) && !/saveLessonTests\(/.test(src));
  check('(c) a decisão é determinística (mesma entrada, mesma saída)',
    f({ isLesson: true, index: 2, prevModulePassed: true, prevLessonPassed: false, ownerPreview: true }) ===
    f({ isLesson: true, index: 2, prevModulePassed: true, prevLessonPassed: false, ownerPreview: true }));
}

/* ---- 3. ligação no servidor ---- */
console.log('server wiring (lessons page):');
{
  const page = read('src/app/app/fam/[course]/[module]/lessons/page.tsx');
  check('ownerPreview derivado de isOwnerEmail(sessionUser) no servidor',
    /const ownerPreview = isOwnerEmail\(sessionUser\?\.email\)/.test(page));
  check('ownerPreview NÃO vem de isSiteAdmin (admin concedido não ganha preview)',
    !/ownerPreview\s*=\s*[^;\n]*isSiteAdmin/.test(page));
  check('ownerPreview passado ao FamLessonFlow',
    /<FamLessonFlow[\s\S]{0,200}ownerPreview=\{ownerPreview\}/.test(page));
  const siteAdmin = read('src/lib/siteAdmin.ts');
  const ownerFn = siteAdmin.slice(siteAdmin.indexOf('export function isOwnerEmail'), siteAdmin.indexOf('export async function hasActiveAdminGrant'));
  check('isOwnerEmail = isAdminEmail (env), sem AdminGrant',
    /isAdminEmail\(email\)/.test(ownerFn) && !/hasActiveAdminGrant/.test(ownerFn));
}

/* ---- 4. anti-escrita no fluxo e no teste rápido ---- */
console.log('no progress writes on the preview path:');
{
  const flow = read('src/components/fam/FamLessonFlow.tsx');
  check('fluxo decide com lessonChainUnlocked + ownerPreview',
    /lessonChainUnlocked\(\{[\s\S]{0,300}ownerPreview,?\s*\}\)/.test(flow) || /ownerPreview\n\s*\}\);/.test(flow));
  check('fluxo calcula a cadeia sem preview (para o suppress)',
    /ownerPreview: false/.test(flow));
  check('teste rápido recebe suppressEmptyAutoPass={!chainUnlocked}',
    /suppressEmptyAutoPass=\{!chainUnlocked\}/.test(flow));
  check('(c) saveLessonsDone aparece UMA vez no fluxo (handlePassed)',
    (flow.match(/saveLessonsDone\(/g) ?? []).length === 1);
  check('(c) fluxo não chama recordLessonTest (só o submit do teste rápido)',
    !/recordLessonTest\(/.test(flow));

  const quick = read('src/components/fam/FamLessonQuickTest.tsx');
  check('teste rápido aceita suppressEmptyAutoPass',
    /suppressEmptyAutoPass = false/.test(quick) && /suppressEmptyAutoPass\?: boolean/.test(quick));
  check('auto-passe "sem perguntas" suprimido no preview',
    /set_\.length === 0 && !suppressEmptyAutoPass\) onPassed\?\.\(\)/.test(quick));
  const submitBody = quick.slice(quick.indexOf('function submit()'), quick.indexOf('if (loadError)'));
  check('(c) recordLessonTest só dentro do submit (tentativa real)',
    (quick.match(/recordLessonTest\(/g) ?? []).length === 1 && /recordLessonTest\(/.test(submitBody));
}

console.log(failures === 0 ? `\nALL PASS (${checks} checks)` : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
