/* Guia da rota brasileira MMA → AME (16/dez/2026, pedido do dono).
   O carrossel do Instagram (Post 19) manda o mecânico brasileiro
   para /handbook; esta guarda fixa a ponte que faltava:
   (1) a rota pública /become-ame-brazil existe, com metadata +
       canonical no layout, constante em routes.ts e lugar no
       sitemap;
   (2) a página /handbook aponta para ela (chaves hbBrazil);
   (3) a página do guia liga de volta aos produtos da casa
       (Manual AME em /handbook e o guia AME completo);
   (4) todas as chaves bb e hbBrazil existem nos QUATRO idiomas
       (a paridade global continua a ser do test-i18n-parity; aqui
       fixa-se o conteúdo regulamentar desta página);
   (5) invariantes de conteúdo: a secção do logbook nomeia a regra
       dos 70% do Apêndice B, a certificação por quem supervisionou
       (566.03(4)(e)(iv)), a honestidade dos becos sem saída (sem
       signatário substituto inventado) e o enquadramento gratuito
       honesto (a amostra é a demo; estudar é do passe); e NENHUM
       conselho de imigração para além da linha neutra de
       autorização de trabalho (bbWorkLine).
   Run from the repo root:  node scripts/test-become-ame-brazil.mjs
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
check('página existe', exists('src/app/become-ame-brazil/page.tsx'));
check('layout existe', exists('src/app/become-ame-brazil/layout.tsx'));
const layout = read('src/app/become-ame-brazil/layout.tsx');
check(
  'layout: metadata + canonical /become-ame-brazil',
  layout.includes('export const metadata') && layout.includes("canonical: '/become-ame-brazil'"),
);
const routes = read('src/lib/routes.ts');
check('routes.ts: becomeAmeBrazil', routes.includes("becomeAmeBrazil: '/become-ame-brazil'"));
check('sitemap inclui a rota', read('src/app/sitemap.ts').includes("'/become-ame-brazil'"));

const page = read('src/app/become-ame-brazil/page.tsx');
check('página usa SiteHeader/SiteFooter', page.includes('<SiteHeader />') && page.includes('<SiteFooter />'));
check('página é escrita da casa (sem texto regulamentar inline)', !/566\.03\(4\)/.test(page));

/* ---------- (2)+(3) as ligações nos dois sentidos ---------- */
const handbook = read('src/app/handbook/page.tsx');
check('/handbook aponta para o guia (ROUTES.becomeAmeBrazil)', handbook.includes('ROUTES.becomeAmeBrazil'));
check('/handbook usa as chaves hbBrazil', ['hbBrazilT', 'hbBrazilP', 'hbBrazilLink'].every((k) => handbook.includes(`"${k}"`) || handbook.includes(`'${k}'`) || handbook.includes(`k="${k}"`)));
check('guia liga ao Manual AME (/handbook)', page.includes('ROUTES.handbook'));
check('guia liga ao guia AME completo', page.includes('ROUTES.becomeAme'));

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
const newKeys = Object.keys(langs.en ?? {}).filter((k) => k.startsWith('bb') || k.startsWith('hbBrazil'));
check('há chaves novas bb/hbBrazil', newKeys.length >= 40, `${newKeys.length}`);
for (const k of newKeys) {
  check(
    `chave ${k} nos 4 idiomas, não vazia`,
    LANG_CODES.every((l) => typeof langs[l]?.[k] === 'string' && langs[l][k].length > 0),
  );
}

/* todas as chaves bb que a página pede existem no dicionário */
const usedKeys = [...page.matchAll(/t\('([A-Za-z0-9]+)'\)/g)].map((m) => m[1]);
for (const k of new Set(usedKeys.filter((k) => k.startsWith('bb')))) {
  check(`página: chave ${k} definida`, typeof langs.en?.[k] === 'string');
}

/* ---------- (5) invariantes de conteúdo (PT = língua de autoria) ---------- */
const pt = langs.pt ?? {};
check('logbook: regra dos 70% do Apêndice B (bbReqP2)', /70%/.test(pt.bbReqP2 ?? '') && (pt.bbReqP2 ?? '').includes('Apêndice B'));
check('logbook: tarefas do Brasil contam via Estado contratante (bbReqP3)', (pt.bbReqP3 ?? '').includes('566.03(4)(e)(ii)(A)') && (pt.bbReqP3 ?? '').includes('ANAC'));
check('logbook: reconstrução tarefa a tarefa (bbBuild3)', ['data', 'aeronave', 'matrícula'].every((w) => (pt.bbBuild3 ?? '').includes(w)));
check('logbook: provas de apoio nomeadas (bbBuild5)', (pt.bbBuild5 ?? '').includes('ordens de serviço') && (pt.bbBuild5 ?? '').includes('cartões de tarefa'));
check('certificação: quem supervisionou, 566.03(4)(e)(iv) (bbCertP1)', (pt.bbCertP1 ?? '').includes('566.03(4)(e)(iv)') && (pt.bbCertP1 ?? '').includes('supervisionou'));
check('certificação: as quatro capacidades (bbCertP2)', ['identificar o padrão', 'ferramentas', 'sem supervisão', 'documentação'].every((w) => (pt.bbCertP2 ?? '').includes(w)));
check('becos sem saída: sem signatário substituto inventado (bbStuckP1)', (pt.bbStuckP1 ?? '').includes('não prevê um signatário substituto'));
check('becos sem saída: perguntar à TC antes do pedido (bbStuckP2)', (pt.bbStuckP2 ?? '').includes('pergunte diretamente à Transport Canada'));
check('experiência 48/12/6 nomeada (bbStep3)', ['48 meses', '12 na especialidade', '6 em aviação civil'].every((w) => (pt.bbStep3 ?? '').includes(w)));
check('gratuito honesto: a amostra é a demo (bbNext2)', ['explora as casas', 'experimenta a demo', 'os passes abrem o estudo completo'].every((w) => (pt.bbNext2 ?? '').includes(w)));
check('logbook da casa: registar é gratuito (bbNext3)', (pt.bbNext3 ?? '').includes('Registar tarefas é gratuito'));

/* nenhum conselho de imigração fora da linha neutra */
const bbText = newKeys
  .filter((k) => k.startsWith('bb'))
  .map((k) => pt[k] ?? '')
  .join('\n');
check(
  'sem conteúdo de imigração nas chaves bb (só a linha neutra)',
  !/vist|imigra|residência permanente|green card/i.test(bbText.replace(pt.bbWorkLine ?? '', '')),
);
check('linha neutra de autorização de trabalho presente', (pt.bbWorkLine ?? '').includes('autorização de trabalho'));

/* (6) os cinco ratings + PDF embalado para download (19/dez/2026) */
check('ratings: título nomeia M1 M2 E S Balloons', ['M1', 'M2', 'E', 'S', 'Balloons'].every((w) => (pt.bbRatingsT ?? '').includes(w)));
check('rating E: 1.000h eletrônica, SPE/AV, 48/12/6', ['1.000 horas', 'SPE', 'AV', '48 meses'].every((w) => (pt.bbRatingE ?? '').includes(w)));
check('rating S: 550h, SPS/ST, 36/24/6', ['550 horas', 'SPS', 'ST', '36 meses', '24 na especialidade'].every((w) => (pt.bbRatingS ?? '').includes(w)));
check('rating Balloons: fabricante, 120h, sem exame técnico, BREGS 25', ['fabricante', '120 horas', 'Não há exame técnico', 'BREGS', '25 questões'].every((w) => (pt.bbRatingB ?? '').includes(w)));
check('passo 2: exames de todos os ratings', ['SPM', 'SPE', 'SPS', 'Balloons'].every((w) => (pt.bbStep2 ?? '').includes(w)));
check('passo 3: experiência Balloons 120 horas', (pt.bbStep3 ?? '').includes('120 horas para Balloons'));
check('página oferece o PDF embalado', page.includes('/guides/Guia-AME-Canada-Hangar101.pdf') && exists('public/guides/Guia-AME-Canada-Hangar101.pdf'));
/* o PDF contém a atualização Rev. 3 (cinco habilitações dentro do
   ficheiro, não só na página — pedido do dono 19/dez/2026); o Subject
   dos metadados nomeia os cinco ratings e é legível em claro */
const guiaPdf = fs.readFileSync('public/guides/Guia-AME-Canada-Hangar101.pdf', 'latin1');
check('PDF: metadados nomeiam os cinco ratings (Balloons)', guiaPdf.includes('S e Balloons'));
check('PDF: 12 páginas (capa + atualização Rev. 3 + checklist + contracapa)', guiaPdf.includes('/Count 12') && guiaPdf.length > 2_000_000);

console.log(failures === 0 ? '\nALL PASS' : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
