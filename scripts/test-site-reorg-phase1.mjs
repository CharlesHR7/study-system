/* Fase 1 da reorganização do site (decisões do proprietário,
   16/dez/2026). Guarda as 8 decisões no código:
   (1) Prateleira 3 = "Continuing Training"; (2) Prateleira 4 =
   "Career & Professional Tools"; (3) menu = "Community & Resources"
   com "The House" como título editorial da secção; (4) ordem das
   prateleiras 1·2·3·4·Casa na landing E no cabeçalho; (5) linha de
   posicionamento sob o herói SEM tocar no H1 nem na frase-padrão;
   (6) metadata + canonical nas 12 rotas públicas do sitemap, sem
   hreflang; (7) D6 antes da Fase 1 (a guarda do funil é a sua);
   (8) D2 fora desta construção (nenhuma página nova de produto).
   Run from the repo root:  node scripts/test-site-reorg-phase1.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}
const read = (p) => fs.readFileSync(p, 'utf8');

const i18n = read('src/lib/i18n.tsx');
const home = read('src/components/home/HomePage.tsx');
const chrome = read('src/components/layout/site-chrome.tsx');
const pricing = read('src/app/pricing/page.tsx');

/* (1)(2)(3) nomes aprovados, na língua de referência */
check("shTraining EN = 'Continuing Training'", i18n.includes("shTraining: 'Continuing Training'"));
check(
  "shCareer EN = 'Career & Professional Tools'",
  i18n.includes("shCareer: 'Career & Professional Tools'"),
);
check(
  "shHouse EN = 'Community & Resources'",
  i18n.includes("shHouse: 'Community & Resources'"),
);
check("shHouseTitle EN = 'The House'", i18n.includes("shHouseTitle: 'The House'"));

/* (4) ordem na landing NOVA (21/dez/2026, mock aprovado): a home
   deixou de ser distribuidora de prateleiras — a ordem é a do
   molde: demo < preços < FAQ. As prateleiras vivem no cabeçalho. */
const order = ['id="demo"', 'id="precos"', 'id="faq"'].map((s) =>
  home.indexOf(s),
);
check(
  'landing nova: demo < preços < FAQ (ordem do mock aprovado)',
  order.every((i) => i >= 0) && order.every((v, i, a) => i === 0 || v > a[i - 1]),
  JSON.stringify(order),
);
/* (4) ordem no cabeçalho: os blocos das prateleiras por esta ordem */
const navOrder = ["id: 'exams'", "id: 'fam'", "id: 'training'", "id: 'career'", "id: 'house'"].map(
  (s) => chrome.indexOf(s),
);
check(
  'cabeçalho: prateleiras presentes e na ordem aprovada',
  navOrder.every((i) => i >= 0) && navOrder.every((v, i, a) => i === 0 || v > a[i - 1]),
  JSON.stringify(navOrder),
);

/* (5) landing nova: a linha de posicionamento SAIU (mock aprovado:
   a promessa chega sozinha); H1 continua a tagline da casa */
check('linha de posicionamento fora da landing nova (mock aprovado 21/dez)', !home.includes("t('shPositioning')"));
check(
  'H1 é a tagline aprovada (dono, 20/dez/2026)',
  home.includes('A house for') && home.includes('mechanics.'),
);
check('parágrafo único da hero (dicionário local da landing nova)', home.includes('heroPara'));

/* contagens honestas computadas (nunca digitadas) */
check(
  'landing computa o total único (exame+FAM+Training)',
  home.includes('totalUniqueQuestions') &&
    home.includes('examQuestions + famQuestions + trainingQuestions'),
);
check(
  'landing NÃO traz números de questões digitados à mão',
  !/(^|[^0-9])10[.,]?814([^0-9]|$)/.test(home),
);

/* Training: a landing computa as contagens do registro e vende
   os 6 cursos na secção de preços (tabela final 21/dez/2026) */
check(
  'Training computado do registo + pacote na tabela final da landing',
  home.includes("c.category === 'training'") && home.includes('trainingBundle'),
);
/* §8 do levantamento completo (20/dez/2026, ordem do Charles):
   a lista de cursos FUTUROS do Training SAIU da home — a vitrine
   mostra o que existe; a vaga 2 vive na área Training. Substitui
   a regra da Fase 1 que a nomeava na landing. */
check('lista de cursos futuros do Training fora da home (§8)', !home.includes("t('shWave2T')") && !home.includes('Airside Safety'));

/* /pricing: painéis declaram a prateleira; Training chama-se
   Continuing Training */
check('pricing: painéis usam ShelfCaption', (pricing.match(/ShelfCaption/g) ?? []).length >= 6);
check(
  'pricing: painel Training usa o nome da prateleira',
  pricing.includes("{t('shTraining')}") && pricing.includes("t('shBuyTraining')"),
);

/* (6) metadata + canonical nas 12 rotas do sitemap; sem hreflang */
const pages = [
  ['src/app/page.tsx', '/'],
  ['src/app/pricing/layout.tsx', '/pricing'],
  ['src/app/instructions/page.tsx', '/instructions'],
  ['src/app/about/page.tsx', '/about'],
  ['src/app/help/layout.tsx', '/help'],
  ['src/app/become-ame/layout.tsx', '/become-ame'],
  ['src/app/sample-quiz/page.tsx', '/sample-quiz'],
  ['src/app/handbook/page.tsx', '/handbook'],
  ['src/app/become-ap/layout.tsx', '/become-ap'],
  ['src/app/become-mma/layout.tsx', '/become-mma'],
  ['src/app/terms/page.tsx', '/terms'],
  ['src/app/privacy/page.tsx', '/privacy'],
];
for (const [file, path] of pages) {
  const src = read(file);
  check(
    `metadata+canonical em ${path}`,
    src.includes('export const metadata') && src.includes(`canonical: '${path}'`),
  );
}
const allSeo = pages.map(([f]) => read(f)).join('\n');
check(
  'sem hreflang implementado em nenhuma metadata',
  !/hreflang\s*:/.test(allSeo) && !/languages\s*:\s*\{/.test(allSeo),
);

/* cabeçalho/rodapé partilhados na landing; sessões preservadas */
check('landing usa SiteHeader/SiteFooter', home.includes('<SiteHeader />') && home.includes('<SiteFooter />'));
check(
  'cabeçalho mantém o comportamento de sessão (prop + /api/auth/me)',
  chrome.includes('signedInProp') && chrome.includes('/api/auth/me'),
);
check('cabeçalho mantém a caixa de correspondência', chrome.includes('NotificationMailbox'));

/* (8) D2 fora: nenhuma rota nova de produto por regulador */
check(
  'nenhuma página nova tipo /products ou /ame-one',
  !fs.existsSync('src/app/products') && !fs.existsSync('src/app/ame-one'),
);

console.log(failures === 0 ? '\nALL PHASE-1 CHECKS PASSED' : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
