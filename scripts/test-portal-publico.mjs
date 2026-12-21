/* Portal público History + Cases + revista na landing (19/dez/2026).
   Run: node scripts/test-portal-publico.mjs */
import fs from 'node:fs';
let failures = 0;
const check = (label, cond) => { console.log(`${cond ? '  ok ' : 'FAIL '} ${label}`); if (!cond) failures++; };
const read = (p) => fs.readFileSync(p, 'utf8');

const lib = read('src/lib/history-public.ts');
check('history slug sem migração', lib.includes('export function historySlug') && lib.includes('id.slice(-6)'));
check('history resolver + relacionados', lib.includes('findHistoryBySlug') && lib.includes('relatedHistory'));
check('history path /aviation-history', lib.includes('/aviation-history/'));

const hIndex = read('src/app/aviation-history/page.tsx');
check('history índice público sem login', !hIndex.includes('getHubUser') && !hIndex.includes('ROUTES.login'));
check('history índice canonical + timeline partilhada', hIndex.includes("canonical: 'https://hangar101.app/aviation-history'") && hIndex.includes('<HistoryTimeline'));
check('history CTA source=history', hIndex.includes('/auth/register?source=history'));

const hEntry = read('src/app/aviation-history/[slug]/page.tsx');
check('history entrada pública + Article LD + OG', !hEntry.includes('getHubUser') && hEntry.includes("'@type': 'Article'") && hEntry.includes("type: 'article'"));
check('history entrada From the manual + relacionados + 404', hEntry.includes('From the manual') && hEntry.includes('relatedHistory') && hEntry.includes('notFound()'));

const cIndex = read('src/app/investigation-cases/page.tsx');
check('cases índice público sem login', !cIndex.includes('getHubUser') && !cIndex.includes('ROUTES.login'));
check('cases índice canonical + explorer partilhado (agência/MRM)', cIndex.includes("canonical: 'https://hangar101.app/investigation-cases'") && cIndex.includes('<CasesExplorer'));
check('cases CTA source=investigation_cases', cIndex.includes('/auth/register?source=investigation_cases'));

const cPage = read('src/app/investigation-cases/[slug]/page.tsx');
check('caso público + Article LD + fonte + MRM', !cPage.includes('getHubUser') && cPage.includes("'@type': 'Article'") && cPage.includes('Source:') && cPage.includes('MRM lens'));
check('caso 404 slug desconhecido', cPage.includes('notFound()'));

const sitemap = read('src/app/sitemap.ts');
check('sitemap history + cases + entradas', sitemap.includes("'/aviation-history'") && sitemap.includes("'/investigation-cases'") && sitemap.includes('historyPath(e)') && sitemap.includes('/investigation-cases/${c.slug}'));

const chrome = read('src/components/layout/site-chrome.tsx');
check('nav pública: news/history/cases', chrome.includes('ROUTES.publicNews') && chrome.includes('ROUTES.publicHistory') && chrome.includes('ROUTES.publicCases'));

const home = read('src/components/home/HomePage.tsx');
check('landing nova sem revista (portal vive em /aviation)', !home.includes('id="magazine"') && !home.includes('headlines'));
check('landing herói = tagline aprovada', home.includes('A house for'));
check('landing nova: portas comerciais = demo HF1 + preços', home.includes('/demo/human-factors-one') && home.includes('ROUTES.pricing'));

const page = read('src/app/page.tsx');
check('wrapper da landing busca só as contagens das folhas', page.includes('STUDY_SHEET_META') && !page.includes('getLatestNews'));

const appHistory = read('src/app/app/history/page.tsx');
const appCases = read('src/app/app/cases/page.tsx');
check('/app/history e /app/cases mantêm login + link público',
  appHistory.includes('getHubUser') && appHistory.includes('/aviation-history') &&
  appCases.includes('getHubUser') && appCases.includes('/investigation-cases'));

const i18n = read('src/lib/i18n.tsx');
check('/instructions portal público x4', (i18n.match(/\/aviation-history e? ?\/? ?[a-z]* ?\/investigation-cases|\/aviation-history and \/investigation-cases|\/aviation-history et \/investigation-cases/g) || []).length >= 4);
check('chaves revista x4', (i18n.match(/mgEyebrow:/g) || []).length === 4 && (i18n.match(/hmDoorCasesSub:/g) || []).length === 4);

console.log(failures ? `\n${failures} FAIL` : '\nALL PASS');
process.exit(failures ? 1 : 0);
