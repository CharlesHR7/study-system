/* Guia da rota EASA Part-66 (16/dez/2026, nota do dono).
   A fileira de Recursos da Student Home tinha os guias AME, A&P e
   MMA — esta guarda fixa o quarto guia:
   (1) a rota pública /become-easa existe, com metadata + canonical
       no layout, constante em routes.ts e lugar no sitemap;
   (2) a fileira de Recursos da Student Home (src/app/app/page.tsx)
       mostra a quarta pílula, ao lado das outras três;
   (3) a página do guia liga aos produtos da casa (Manual Part-66
       em /handbook e a área EASA One);
   (4) todas as chaves be e a chave pgHowToBecomeEasa existem nos
       QUATRO idiomas (a paridade global continua a ser do
       test-i18n-parity; aqui fixa-se o conteúdo desta página);
   (5) invariantes de conteúdo (EN = língua de autoria deste guia):
       corte de 75%, redações só no Módulo 7, repetições 90/30 dias
       e máximo de 3 tentativas em 12 meses (Apêndice II na redacção
       do Reg. (UE) 2023/989), experiência por categoria sem
       achatamento (3/2/1 e 5/3/2, categoria C com os 12/6 meses),
       Formulário 19, 18 anos, validade de 5 anos; enquadramento
       comercial honesto (prateleira EASA paga + limites gratuitos
       nomeados + a casa NÃO é Part-147); e NENHUM conselho de
       imigração ou emprego.
   Run from the repo root:  node scripts/test-become-easa.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(new URL('../package.json', import.meta.url));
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

/* ---------- (1) a rota e o seu registo ---------- */
check('página existe', exists('src/app/become-easa/page.tsx'));
check('layout existe', exists('src/app/become-easa/layout.tsx'));
const layout = read('src/app/become-easa/layout.tsx');
check(
  'layout: metadata + canonical /become-easa',
  layout.includes('export const metadata') && layout.includes("canonical: '/become-easa'"),
);
const routes = read('src/lib/routes.ts');
check('routes.ts: becomeEasa', routes.includes("becomeEasa: '/become-easa'"));
check('sitemap inclui a rota', read('src/app/sitemap.ts').includes("'/become-easa'"));

const page = read('src/app/become-easa/page.tsx');
check('página usa SiteHeader/SiteFooter', page.includes('<SiteHeader />') && page.includes('<SiteFooter />'));
const pageNoComments = page.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
check('página é escrita da casa (sem texto regulamentar inline)', !/66\.A\./.test(pageNoComments));

/* ---------- (2) a pílula na fileira de Recursos ---------- */
const studentHome = read('src/app/app/page.tsx');
check('Student Home: pílula EASA (ROUTES.becomeEasa)', studentHome.includes('ROUTES.becomeEasa'));
check('Student Home: rótulo pgHowToBecomeEasa', studentHome.includes('pgHowToBecomeEasa'));
check(
  'Student Home: as outras três pílulas continuam',
  ['ROUTES.becomeAme', 'ROUTES.becomeAp', 'ROUTES.becomeMma'].every((r) => studentHome.includes(r)),
);

/* ---------- (3) ligações aos produtos da casa ---------- */
check('guia liga ao Manual Part-66 (/handbook)', page.includes('ROUTES.handbook'));
check('guia liga à EASA One', page.includes('ROUTES.easa'));

/* ---------- (4) dicionário: extrair os 4 idiomas por AST ---------- */
const ast = ts.createSourceFile('i18n.tsx', read('src/lib/i18n.tsx'), ts.ScriptTarget.Latest, true);
let dictNode = null;
function unwrap(node) {
  let n = node;
  while (n && (ts.isAsExpression(n) || ts.isParenthesizedExpression(n))) n = n.expression;
  return n;
}
function findDict(node) {
  if (dictNode) return;
  if (ts.isVariableDeclaration(node) && node.name.getText() === 'dict' && node.initializer) {
    const init = unwrap(node.initializer);
    if (init && ts.isObjectLiteralExpression(init)) {
      dictNode = init;
      return;
    }
  }
  node.forEachChild(findDict);
}
findDict(ast);
check('dicionário encontrado', !!dictNode);
const langs = {};
if (dictNode) {
  for (const prop of dictNode.properties) {
    const lang = prop.name.text;
    langs[lang] = {};
    for (const entry of prop.initializer.properties) {
      if (ts.isPropertyAssignment(entry) && ts.isStringLiteral(entry.initializer)) {
        langs[lang][entry.name.text] = entry.initializer.text;
      }
    }
  }
}
const LANG_CODES = ['en', 'pt', 'es', 'fr'];
const newKeys = Object.keys(langs.en ?? {}).filter((k) => k.startsWith('be'));
check('há chaves novas be', newKeys.length >= 50, `${newKeys.length}`);
for (const k of newKeys) {
  check(
    `chave ${k} nos 4 idiomas, não vazia`,
    LANG_CODES.every((l) => typeof langs[l]?.[k] === 'string' && langs[l][k].length > 0),
  );
}
check(
  'pgHowToBecomeEasa nos 4 idiomas, não vazia',
  LANG_CODES.every((l) => typeof langs[l]?.pgHowToBecomeEasa === 'string' && langs[l].pgHowToBecomeEasa.length > 0),
);

/* todas as chaves be que a página pede existem no dicionário */
const usedKeys = [...page.matchAll(/t\('([A-Za-z0-9]+)'\)/g)].map((m) => m[1]);
for (const k of new Set(usedKeys.filter((k) => k.startsWith('be')))) {
  check(`página: chave ${k} definida`, typeof langs.en?.[k] === 'string');
}

/* ---------- (5) invariantes de conteúdo (EN = língua de autoria) ---------- */
const en = langs.en ?? {};
check('categorias: as cinco nomeadas (beCatD)', (en.beCatD ?? '').includes('Five categories'));
check('categorias: B3 com o tecto de 2,000 kg (beCatB3)', (en.beCatB3 ?? '').includes('2,000 kg'));
check('conhecimento: 17 módulos (beKnowP1)', (en.beKnowP1 ?? '').includes('17 modules') && (en.beKnowP1 ?? '').includes('Appendix I'));
check('exames: corte de 75% (beExam2)', (en.beExam2 ?? '').includes('75%'));
check('exames: redações só no Módulo 7 (beExam3)', (en.beExam3 ?? '').includes('only Module 7') && (en.beExam3 ?? '').includes('two'));
check('exames: repetições 90/30 dias (beExam4)', (en.beExam4 ?? '').includes('90 days') && (en.beExam4 ?? '').includes('30 days'));
check('exames: máximo de 3 tentativas em 12 meses (beExam4)', (en.beExam4 ?? '').includes('three in a 12-month period'));
check('experiência A/B1.2/B1.4/B3: 3/2/1 (beExp1)', ['3 years', '2 years', '1 year'].every((w) => (en.beExp1 ?? '').includes(w)));
check('experiência B2/B1.1/B1.3: 5/3/2 (beExp2)', ['5 years', '3 years', '2 years'].every((w) => (en.beExp2 ?? '').includes(w)));
check('experiência C (complexas): 12 meses de base (beExp3)', (en.beExp3 ?? '').includes('12 months'));
check('experiência C (não complexas): 6 meses de base (beExp4)', (en.beExp4 ?? '').includes('6 months'));
check('experiência: janela de 10 anos + 1 ano recente (beExp5)', (en.beExp5 ?? '').includes('10 years') && (en.beExp5 ?? '').includes('1 year'));
check('pedido: Formulário 19 e 18 anos (beApp1)', (en.beApp1 ?? '').includes('Form 19') && (en.beApp1 ?? '').includes('18 years'));
check('validade: 5 anos (beApp2)', (en.beApp2 ?? '').includes('5 years'));
check('próximos passos: prateleira paga declarada (beNext2)', (en.beNext2 ?? '').includes('paid shelf'));
check('gratuito honesto: a amostra é a demo (beNext2)', ['explores the tracks', 'tries the demo', 'passes open the full study'].every((w) => (en.beNext2 ?? '').includes(w)));
check('honestidade: a casa não é Part-147 (beNext4)', (en.beNext4 ?? '').includes('not a Part-147 organisation'));
check('prontidão dentro do passe: exames por módulo contra os 75% reais, sem diagnóstico grátis (beNext3)', (en.beNext3 ?? '').includes('75%') && (en.beNext3 ?? '').includes('timed module exams') && !(en.beNext3 ?? '').includes('Readiness Check'));

/* nenhum conselho de imigração ou emprego nas chaves be */
const beText = newKeys.map((k) => en[k] ?? '').join('\n');
check(
  'sem conteúdo de imigração/emprego nas chaves be',
  !/visa|immigrat|work permit|residence permit|right to work/i.test(beText),
);

console.log(failures === 0 ? '\nALL PASS' : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
