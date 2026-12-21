/* Aviation News fácil de encontrar (Charles, 19/dez/2026).
   Run: node scripts/test-news-findable.mjs */
import fs from 'node:fs';
let failures = 0;
const check = (label, cond) => { console.log(`${cond ? '  ok ' : 'FAIL '} ${label}`); if (!cond) failures++; };
const read = (p) => fs.readFileSync(p, 'utf8');

const chrome = read('src/components/layout/site-chrome.tsx');
check('faixa news sempre visível no cabeçalho público',
  chrome.includes('data-funnel-target="news-strip"') && chrome.includes('href={ROUTES.publicNews}'));
check('faixa liga history + cases + revista',
  chrome.includes('data-funnel-target="history-strip"') &&
  chrome.includes('data-funnel-target="cases-strip"') &&
  chrome.includes('data-funnel-target="magazine-strip"'));
check('faixa fora do painel mobile (não depende do hamburger)',
  chrome.indexOf('news-strip') < chrome.indexOf('mobileOpen &&'));
check('rodapé continua com news (prateleira house)',
  chrome.includes("{ label: 'Aviation News', href: ROUTES.publicNews, target: 'news' }"));

const home = read('src/components/home/HomePage.tsx');
// Reorganização 20/dez/2026 (estudo organização site/produto,
// aprovado pelo Charles): a revista DESCE para a zona A Casa —
// a faixa de manchete sob o herói sai e a secção da revista
// passa para depois da faixa da Casa. O News continua a 1
// clique (faixa do cabeçalho, rodapé e secção completa).
check('sem faixa de manchete no topo da landing',
  !home.includes('data-funnel-target="headline-top"') && !home.includes('data-funnel-target="news-top"'));
check('landing nova sem secção de revista (revista vive em /aviation e no chrome)',
  !home.includes('id="magazine"') && chrome.includes('ROUTES.aviationHome'));
check('herói de vendas = landing nova (tagline + ação única demo HF1)', home.includes('A house for') && home.includes('/demo/human-factors-one'));
check('portas da revista no chrome mantidas (landing limpa)', chrome.includes('ROUTES.publicHistory') && chrome.includes('ROUTES.publicCases'));

const i18n = read('src/lib/i18n.tsx');
check('chaves faixa x4 idiomas',
  (i18n.match(/mgLatest:/g) || []).length === 4 &&
  (i18n.match(/mgReadFree:/g) || []).length === 4);
check('/instructions já diz news público (sem drift)',
  (i18n.match(/hangar101\.app\/aviation-news/g) || []).length >= 4);

console.log(failures ? `\n${failures} FAIL` : '\nALL PASS');
process.exit(failures ? 1 : 0);
