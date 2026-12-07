/* Rota canónica de treinamento — Human Factors One em /app/training/hf1
   (decisão do proprietário, 6/dez/2026): a casa canónica é
   /app/training/hf1; /app/fam/hf1 redireciona para lá (308 permanente,
   query preservada); os links internos usam a casa canónica; a porta de
   acesso (Alternativa F) é a mesma nas duas rotas; o insFamP do
   /instructions não nomeia URL nenhum (verificado, não editado).
   Run from the repo root:  node scripts/test-training-route.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}
const read = (p) => fs.readFileSync(p, 'utf8');
const exists = (p) => fs.existsSync(p);

// A rota nova existe (casa, curso, Prova Final, Mural, lições, prova).
console.log('training route tree:');
for (const p of [
  'src/app/app/training/layout.tsx',
  'src/app/app/training/hf1/layout.tsx',
  'src/app/app/training/hf1/page.tsx',
  'src/app/app/training/hf1/final/page.tsx',
  'src/app/app/training/hf1/mural/page.tsx',
  'src/app/app/training/hf1/[module]/lessons/page.tsx',
  'src/app/app/training/hf1/[module]/test/page.tsx',
]) check(`${p} exists`, exists(p));

// A rota nova delega para a implementação única em /app/fam/[course]
// (nada de segunda implementação do curso).
console.log('single implementation:');
check('hf1 page delegates to fam course page',
  /from '@\/app\/app\/fam\/\[course\]\/page'/.test(read('src/app/app/training/hf1/page.tsx')));
check('final delegates to fam final page',
  /from '@\/app\/app\/fam\/\[course\]\/final\/page'/.test(read('src/app/app/training/hf1/final/page.tsx')));
check('mural delegates to fam mural page',
  /from '@\/app\/app\/fam\/\[course\]\/mural\/page'/.test(read('src/app/app/training/hf1/mural/page.tsx')));
check('lessons delegates to fam lessons page',
  /from '@\/app\/app\/fam\/\[course\]\/\[module\]\/lessons\/page'/.test(read('src/app/app/training/hf1/[module]/lessons/page.tsx')));
check('lessons wrapper is force-dynamic (lesson text never static)',
  /force-dynamic/.test(read('src/app/app/training/hf1/[module]/lessons/page.tsx')));
check('test body is shared (FamTestContent, course+module by prop)',
  /courseSlug: string/.test(read('src/components/fam/FamTestContent.tsx')) &&
  /moduleParam: string/.test(read('src/components/fam/FamTestContent.tsx')));
check('fam test page is a thin shell over FamTestContent',
  /FamTestContent/.test(read('src/app/app/fam/[course]/[module]/test/page.tsx')));
check('training test page passes the course by prop (no [course] segment here)',
  /courseSlug="hf1"/.test(read('src/app/app/training/hf1/[module]/test/page.tsx')));

// A casa canónica resolve-se em routes.ts (avaliada, não adivinhada).
console.log('canonical home in routes.ts:');
const routesSrc = read('src/lib/routes.ts');
const routesJs = ts.transpileModule(routesSrc, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
fs.writeFileSync('/tmp/routes-training.cjs', routesJs);
const { ROUTES } = require('/tmp/routes-training.cjs');
check("famCourse('hf1') → /app/training/hf1", ROUTES.famCourse('hf1') === '/app/training/hf1');
check("famCourse('a220') stays /app/fam/a220", ROUTES.famCourse('a220') === '/app/fam/a220');
check("famCourseSub('hf1','final') → /app/training/hf1/final",
  ROUTES.famCourseSub('hf1', 'final') === '/app/training/hf1/final');
check("famCourseSub('hf1','0/lessons') → /app/training/hf1/0/lessons",
  ROUTES.famCourseSub('hf1', '0/lessons') === '/app/training/hf1/0/lessons');
check("famCourseSub('a220','final') stays /app/fam/a220/final",
  ROUTES.famCourseSub('a220', 'final') === '/app/fam/a220/final');
check('trainingHf1 constant exists', ROUTES.trainingHf1 === '/app/training/hf1');

// O redirect permanente vive no middleware, ANTES da porta de
// autenticação, com a query preservada.
console.log('middleware redirect:');
const mw = read('src/middleware.ts');
check('redirect block present for /app/fam/hf1',
  /pathname === '\/app\/fam\/hf1'/.test(mw) && /startsWith\('\/app\/fam\/hf1\/'\)/.test(mw));
check('redirect is 308 (permanent)',
  /NextResponse\.redirect\(url, 308\)/.test(mw));
check('query preserved (nextUrl.clone, search untouched)',
  /req\.nextUrl\.clone\(\)/.test(mw) && !/url\.search = ''/.test(mw.split('fam/hf1')[1].split('isPrivate')[0]));
check('redirect sits before the auth check',
  mw.indexOf('/app/fam/hf1') < mw.indexOf('isPrivate'));

// Nenhum link interno aponta para a rota antiga por literal.
console.log('no stale literals:');
const literalFam = (p) => /`\/app\/fam\/\$\{/.test(read(p));
for (const p of [
  'src/app/app/fam/[course]/CoursePageClient.tsx',
  'src/app/app/fam/[course]/[module]/lessons/page.tsx',
  'src/components/fam/FinalExamClient.tsx',
  'src/components/fam/FinalTestCard.tsx',
  'src/components/merit/CourseMedalsCard.tsx',
]) check(`${p} has no literal /app/fam/ link template`, !literalFam(p));

// A casca de treinamento é Training (nunca FAM) e a moldura exterior
// da rota nova é a da casa (HANGAR 101), não a FAM One.
console.log('shells:');
check('training layout renders the Training shell',
  /t\('trChip'\)/.test(read('src/app/app/training/layout.tsx')) &&
  /t\('trShellSubtitle'\)/.test(read('src/app/app/training/layout.tsx')) &&
  /t\('trNotCertShort'\)/.test(read('src/app/app/training/layout.tsx')));
check("app layout maps /app/training to the 'hangar' area",
  /startsWith\('\/app\/training'\)/.test(read('src/app/app/layout.tsx')));

// /instructions: insFamP não nomeia URL nenhum (verificado, não editado).
console.log('/instructions check:');
const i18n = read('src/lib/i18n.tsx');
const insFamP = [...i18n.matchAll(/insFamP: '((?:[^'\\]|\\.)*)'/g)].map((m) => m[1]);
check('insFamP present in 3 languages', insFamP.length === 3);
check('insFamP names no URL', insFamP.every((s) => !s.includes('/app/') && !s.includes('http')));

console.log(failures === 0 ? '\nALL PASS' : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
