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
check('manchete mais recente sob o herói, antes de Exams',
  home.includes('data-funnel-target="headline-top"') &&
  home.indexOf('headline-top') < home.indexOf('id="exams"'));
check('link All Aviation News no topo da landing',
  home.includes('data-funnel-target="news-top"'));
check('herói de vendas intacto', home.includes("t('hmH1a')") && home.includes('ROUTES.register'));
check('secção revista completa mantida', home.includes('id="magazine"') && home.includes('headlines.map'));

const i18n = read('src/lib/i18n.tsx');
check('chaves faixa x4 idiomas',
  (i18n.match(/mgLatest:/g) || []).length === 4 &&
  (i18n.match(/mgReadFree:/g) || []).length === 4);
check('/instructions já diz news público (sem drift)',
  (i18n.match(/hangar101\.app\/aviation-news/g) || []).length >= 4);

console.log(failures ? `\n${failures} FAIL` : '\nALL PASS');
process.exit(failures ? 1 : 0);
