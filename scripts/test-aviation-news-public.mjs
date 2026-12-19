/* Aviation News pública fase 1 (19/dez/2026). Run: node scripts/test-aviation-news-public.mjs */
import fs from 'node:fs';
let failures = 0;
const check = (label, cond) => { console.log(`${cond ? '  ok ' : 'FAIL '} ${label}`); if (!cond) failures++; };
const read = (p) => fs.readFileSync(p, 'utf8');

const lib = read('src/lib/news-public.ts');
check('slug derivado sem migração', lib.includes('export function newsSlug') && lib.includes('id.slice(-6)'));
check('resolver por sufixo do id', lib.includes('findNewsBySlug'));
check('categoria derivada', lib.includes('newsCategory') && lib.includes('Regulation & Airworthiness'));
check('fontes extraídas do corpo', lib.includes('newsSources'));
check('relacionados', lib.includes('relatedNews'));

const index = read('src/app/aviation-news/page.tsx');
check('índice público sem login', !index.includes('getHubUser') && !index.includes('ROUTES.login'));
check('índice: canonical + RSS alternate', index.includes("canonical: 'https://hangar101.app/aviation-news'") && index.includes('application/rss+xml'));
check('CTA com source=aviation_news', index.includes('/auth/register?source=aviation_news'));
check('liga editorial policy', index.includes('/editorial-policy'));

const article = read('src/app/aviation-news/[slug]/page.tsx');
check('artigo público sem login', !article.includes('getHubUser'));
check('NewsArticle structured data', article.includes("'@type': 'NewsArticle'"));
check('Open Graph article', article.includes("type: 'article'"));
check('autor/data visíveis', article.includes('By the Hangar 101 team') && article.includes('formatEditorialDate'));
check('fontes + relacionados + CTA', article.includes('Sources:') && article.includes('Related stories') && article.includes('<EditorialCta section="aviation_news"'));
check('404 slug desconhecido', article.includes('notFound()'));

const rss = read('src/app/aviation-news/rss.xml/route.ts');
check('RSS 2.0 com items', rss.includes('<rss version="2.0"') && rss.includes('<item>'));

const policy = read('src/app/editorial-policy/page.tsx');
for (const h of ['Sources and attribution', 'Corrections', 'Independence', 'Disclaimer', 'Contact'])
  check(`policy: ${h}`, policy.includes(h));
check('policy sem email inventado', !policy.includes('contato@hangar101.app'));

const sitemap = read('src/app/sitemap.ts');
check('sitemap: índice + policy + artigos', sitemap.includes("'/aviation-news'") && sitemap.includes("'/editorial-policy'") && sitemap.includes('newsPath(p)'));

const appNews = read('src/app/app/news/page.tsx');
check('/app/news mantém login + corpo partilhado + link público',
  appNews.includes('getHubUser') && appNews.includes('<NewsArticleBody') && appNews.includes('newsPath(p)'));

const i18n = read('src/lib/i18n.tsx');
check('/instructions menciona notícias públicas x4', (i18n.match(/hangar101\.app\/aviation-news/g) || []).length === 8);

const schema = read('prisma/schema.prisma');
check('zero SQL: sem campo slug/category em NewsPost', !/model NewsPost \{[^}]*\b(slug|category)\b/.test(schema));

console.log(failures ? `\n${failures} FAIL` : '\nALL PASS');
process.exit(failures ? 1 : 0);

// Imagens nos cartões (Charles, 19/dez/2026)
check('newsImage: mapa por tipo + imageUrl manda', lib.includes('export function newsImage') && lib.includes('news-a350-900.jpg'));
for (const f of ['news-a350-900','news-a220','news-citation-mustang','news-boeing-757','news-gp7200','news-a330','news-boeing-787','news-embraer-e2','news-h160','news-cfm56','news-a320neo','news-light-sport'])
  check(`imagem editorial ${f}`, fs.existsSync(`public/editorial/${f}.jpg`));
check('índice mostra imagem do cartão', index.includes('newsImage(p)'));
check('artigo mostra imagem+legenda', read('src/components/news/NewsArticleBody.tsx').includes('newsImage(post)'));
