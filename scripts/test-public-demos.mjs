/* Demos públicas fechadas ao modelo autorizado — guarda permanente
   (22/dez/2026). Decisão do dono: "A demo era só do banco que criou
   e um curso, a saber o Human Factors. O resto tudo pago." Régua da
   casa desde 21/dez/2026: NADA grátis fora da demo Human Factors
   One; o Sample Quiz já corria no banco sacrificial próprio
   (SQ-001…SQ-030 — guarda test-sample-quiz-bank.mjs).

   Antes desta frente, a hero da homepage (HeroDemo) servia 3
   questões REAIS do banco FAA Powerplant (folha P05 · Ignição),
   escritas no componente nas 4 línguas, e o leque da hero
   (SheetFan) reproduzia legível o corpo inteiro das folhas P05 e
   M2.3. Na noite de 22/dez o dono trocou o leque por uma VITRINE
   DE PRINTS ("É só vitrine · Fazer isso como uma imagem · Sem
   link com o conteúdo · Não precisa tá amarrado"): o SheetFan
   saiu e a secção "Dentro do curso" mostra três imagens estáticas
   (PagePrints → /public/showcase/*.webp, prints de páginas reais
   desenhadas), sem link nas imagens e sem ligação a dados de
   folhas/cursos. Esta guarda prova:

   1. HeroDemo só fala com /api/sample-quiz (GET sorteia do banco da
      amostra; POST verifica no servidor) e NÃO contém texto de
      questão nenhuma — nem as antigas da P05, nem estrutura de
      perguntas com chave (correct:) embutida.
   2. As superfícies públicas de Math / Metrology / Study Sheets não
      servem conteúdo real a anónimos: as páginas públicas não montam
      os leitores jogáveis; as APIs de math/metrology exigem sessão
      (401); a lista de folhas grátis está vazia (isFreeSheet é
      sempre falso) e a porta pública da folha é o cadeado; o quiz
      público das folhas usa publicCanOpen (âmbito vazio em público).
   3. Nenhuma rota pública serve questão de banco real por id:
      /api/question-by-id e /api/study/deck exigem sessão.
   4. A demo autorizada continua de pé: /demo/human-factors-one
      existe, é anónima por desenho (sem getSessionUser) e a hero da
      homepage continua montada (a demo existe — só mudou a fonte).

   Run from the repo root:  node scripts/test-public-demos.mjs
*/
import fs from 'node:fs';
import path from 'node:path';

let failures = 0;
let checks = 0;
function check(label, cond, extra = '') {
  checks++;
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures++;
    console.log(`FAIL  ${label} ${extra}`);
  }
}
const read = (p) => fs.readFileSync(path.join(process.cwd(), p), 'utf8');
const exists = (p) => fs.existsSync(path.join(process.cwd(), p));

// ---------- 1. HeroDemo = banco de amostra, e só ele ----------
console.log('== HeroDemo: fonte é o banco de amostra ==');
const hero = read('src/components/home/HeroDemo.tsx');
check('HeroDemo busca as questões a /api/sample-quiz (GET)', hero.includes("fetch('/api/sample-quiz')"));
check('HeroDemo verifica respostas no servidor (POST /api/sample-quiz)', hero.includes("method: 'POST'") && hero.includes('questionId'));
check('HeroDemo não contém as questões reais antigas (P05/P-lead/Camas)', !/P05|P-lead|Camas|magneto/i.test(hero));
check('HeroDemo não tem banco embutido (sem chaves correct: no componente)', !/correct:\s*\d/.test(hero) && !hero.includes('questions: ['));
check('HeroDemo mantém a demo na hero (export default)', hero.includes('export default function HeroDemo'));
const home = read('src/components/home/HomePage.tsx');
check('homepage continua a montar <HeroDemo />', home.includes('<HeroDemo />'));
check('cópia da hero já não promete "questões reais"', !/três questões reais|three real questions|tres preguntas reales|trois vraies questions/.test(home));

// ---------- 2. Math / Metrology / Study Sheets: nada real em público ----------
console.log('== Math/Metrology/Sheets: anónimo não vê conteúdo real ==');
const mathPage = read('src/app/math-for-mechanics/page.tsx');
const metroPage = read('src/app/metrology-for-mechanics/page.tsx');
check('página pública de Math não monta o leitor jogável', !mathPage.includes('MathSheetPlayer'));
check('página pública de Metrology não monta o leitor jogável', !metroPage.includes('MetrologySheetPlayer'));
for (const api of [
  'src/app/api/math/items/route.ts',
  'src/app/api/math/sheet/route.ts',
  'src/app/api/math/check/route.ts',
  'src/app/api/math/hint/route.ts',
  'src/app/api/metrology/items/route.ts',
  'src/app/api/metrology/sheet/route.ts',
  'src/app/api/metrology/check/route.ts',
  'src/app/api/metrology/hint/route.ts',
]) {
  const src = read(api);
  check(`${api} exige sessão (401 sem utilizador)`, src.includes('getSessionUser') && src.includes('401'));
}
const sheetsData = read('src/lib/studySheets/data.ts');
const freeBlock = sheetsData.slice(
  sheetsData.indexOf('FREE_SHEETS_BY_LICENCE'),
  sheetsData.indexOf('FREE_SHEET_IDS'),
);
check('lista de folhas grátis vazia (nenhum id de folha)', !/'[A-Z]\d{2}'/.test(freeBlock), freeBlock.slice(0, 120));
const sheetDoor = read('src/app/study-sheets/[sheet]/page.tsx');
check('porta pública da folha é o cadeado (Lock, sem corpo da folha)', sheetDoor.includes('Lock') && !sheetDoor.includes('getStudySheet(') && !sheetDoor.includes('fixation'));
const pathServer = read('src/lib/studySheets/pathServer.ts');
check('quiz público das folhas usa publicCanOpen (âmbito = só grátis = vazio)', pathServer.includes('export const publicCanOpen') && pathServer.includes('=> free'));
const publicQuiz = read('src/app/study-sheets/casa/[licence]/quiz/page.tsx');
check('página do quiz público passa publicCanOpen', publicQuiz.includes('canOpen: publicCanOpen'));
check('SheetFan saiu (ficheiro removido)', !exists('src/components/home/SheetFan.tsx'));
check('homepage monta <PagePrints /> e já não referencia o SheetFan',
  home.includes('<PagePrints />') && !home.includes('SheetFan'));
const prints = read('src/components/home/PagePrints.tsx');
check('vitrine = 3 prints estáticos de /showcase (folha P05 · aula HF1 · folha C06)',
  prints.includes('PRINTS.map') && prints.includes('<Image') &&
  prints.includes("'/showcase/folha-p05.webp'") &&
  prints.includes("'/showcase/aula-hf1.webp'") &&
  prints.includes("'/showcase/folha-c06.webp'"));
check('assets da vitrine existem em public/showcase',
  exists('public/showcase/folha-p05.webp') && exists('public/showcase/aula-hf1.webp') && exists('public/showcase/folha-c06.webp'));
check('PagePrints não lê dados de folhas/cursos (vitrine desamarrada)',
  !/getStudySheet|studySheets|getFamCourse|loadLessonSections|hf1Designed/.test(prints));
check('PagePrints não serve corpo de ensino em HTML (P05/M2.3)',
  !/Master the spark path|E-gap|Camas|WPR10LA091|250 mL|Broken P-lead|queda no cheque/.test(prints));
check('imagens da vitrine sem link para conteúdo (âncoras só os CTA /pricing e /sample-quiz)',
  [...prints.matchAll(/href="([^"]+)"/g)].every((m) => m[1] === '/pricing' || m[1] === '/sample-quiz') &&
  prints.includes('href="/pricing"') && prints.includes('href="/sample-quiz"'));

// ---------- 3. Nenhuma questão real por rota pública ----------
console.log('== Bancos reais: nenhuma rota anónima ==');
const qid = read('src/app/api/question-by-id/route.ts');
check('/api/question-by-id exige sessão (401)', qid.includes('getSessionUser') && qid.includes('401'));
const deck = read('src/app/api/study/deck/route.ts');
check('/api/study/deck exige sessão (401)', deck.includes('getSessionUser') && deck.includes('401'));
const sampleServer = read('src/lib/sampleQuiz.server.ts');
check('servidor da amostra lê SÓ data/sample/sample-quiz.json', sampleServer.includes("path.join('data', 'sample', 'sample-quiz.json')"));

// ---------- 4. A demo autorizada continua aberta ----------
console.log('== Demo autorizada de pé: Human Factors One ==');
check('rota /demo/human-factors-one existe', exists('src/app/demo/human-factors-one/page.tsx'));
const hf = read('src/app/demo/human-factors-one/page.tsx');
check('HF One demo é anónima por desenho (sem getSessionUser)', !hf.includes('getSessionUser'));
check('HF One demo serve o curso hf1', hf.includes("getFamCourse('hf1')"));

console.log(`\n${checks - failures}/${checks} verificações OK`);
if (failures) {
  console.log(`${failures} FALHA(S)`);
  process.exit(1);
}
console.log('ALL OK');
