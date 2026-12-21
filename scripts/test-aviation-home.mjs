/* Homepage editorial /aviation (19/dez/2026, maqueta aprovada).
   Run: node scripts/test-aviation-home.mjs */
import fs from 'node:fs';
let failures = 0;
const check = (label, cond) => { console.log(`${cond ? '  ok ' : 'FAIL '} ${label}`); if (!cond) failures++; };
const read = (p) => fs.readFileSync(p, 'utf8');

const page = read('src/app/aviation/page.tsx');
check('/aviation pública sem login', !page.includes('getHubUser') && !page.includes('ROUTES.login'));
check('herói da maqueta', page.includes('Understand aviation') && page.includes('beyond') && page.includes('the headlines.'));
check('canonical + OG', page.includes("canonical: 'https://hangar101.app/aviation'") && page.includes("type: 'website'"));
check('dados reais news/history/cases', page.includes('getPublishedNews()') && page.includes('getHistoryTimeline()') && page.includes('CASES'));
check('números honestos (sem 32K inventado)', page.includes('posts.length') && page.includes('history.length') && !page.includes('32K'));
check('três secções ligadas aos índices', page.includes('href="/aviation-news"') && page.includes('href="/aviation-history"') && page.includes('href="/investigation-cases"'));
check('CTA source=aviation_home', page.includes('/auth/register?source=aviation_home'));
check('crédito da foto de capa', page.includes('Jet Fabara'));

const routes = read('src/lib/routes.ts');
check('rota aviationHome', routes.includes("aviationHome: '/aviation'"));

const sitemap = read('src/app/sitemap.ts');
check('sitemap /aviation', sitemap.includes("'/aviation',"));

const chrome = read('src/components/layout/site-chrome.tsx');
check('nav pública liga revista', chrome.includes('ROUTES.aviationHome'));

const home = read('src/components/home/HomePage.tsx');
check('landing nova: porta da demo HF1 (revista abre pelo cabeçalho)', home.includes('/demo/human-factors-one'));

const i18n = read('src/lib/i18n.tsx');
check('mgOpen x4', (i18n.match(/mgOpen:/g) || []).length === 4);
check('/instructions capa revista x4', (i18n.match(/hangar101\.app\/aviation/g) || []).length >= 4);

console.log(failures ? `\n${failures} FAIL` : '\nALL PASS');
process.exit(failures ? 1 : 0);
