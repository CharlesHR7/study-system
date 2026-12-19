/* Protótipo Deep dive nas notícias (19/dez/2026, aprovado pelo
   Charles para avaliar+prototipar; branch news-deep-dive-prototipo,
   SEM merge/deploy). Campo opcional NewsPost.deepDive, renderizado
   recolhível (<details>) sob a história em /app/news; linhas "## "
   viram subtítulos. Guardas estáticas: schema, leitura editorial,
   API admin (POST+PATCH, vazio→null, teto 40000), formulário admin
   e renderização condicional (sem deepDive, nada aparece).
   ATENÇÃO produção: a coluna exige SQL ANTES do merge/deploy
   (~/workspace/hangar101/news-deep-dive-prod.sql) — lição de
   16/dez: schema nunca declara coluna antes da migração correr.
   Run from the repo root:  node scripts/test-news-deep-dive.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond) {
  if (cond) console.log(`  ok  ${label}`);
  else { failures++; console.log(`FAIL  ${label}`); }
}
const read = (p) => fs.readFileSync(p, 'utf8');

const schema = read('prisma/schema.prisma');
check('schema: NewsPost.deepDive opcional', /model NewsPost \{[^}]*deepDive\s+String\?/s.test(schema));

const editorial = read('src/lib/editorial.ts');
check('editorial: tipo expõe deepDive', editorial.includes('deepDive: string | null;'));
check('editorial: select inclui deepDive', editorial.includes('deepDive: true'));

const api = read('src/app/api/admin/news/route.ts');
check('api: deepDiveField vazio→null com teto', api.includes('function deepDiveField') && api.includes('slice(0, 40000)'));
check('api: POST grava deepDive', api.includes('deepDive,\n        imageUrl,'));
check('api: PATCH aceita deepDive', api.includes("if (body?.deepDive !== undefined) data.deepDive = deepDiveField(body.deepDive);"));

const admin = read('src/app/app/admin/news/page.tsx');
check('admin: campo Deep dive no formulário', admin.includes('Deep dive (optional, in English)'));
check('admin: payload leva deepDive', admin.includes('const payload = { title, body, deepDive, imageUrl, imageCaption, published };'));
check('admin: editar preenche deepDive', admin.includes("setDeepDive(p.deepDive ?? '')"));

const page = read('src/components/news/NewsArticleBody.tsx'); // corpo partilhado público/app (19/dez/2026)
check('news: secção só quando há deepDive', page.includes('{post.deepDive && ('));
check('news: recolhível <details>', page.includes('<details') && page.includes('Deep dive — study this story'));
check('news: ## vira subtítulo', page.includes("para.startsWith('## ')"));

const doc = read('docs/news-deep-dive-a350-alpha-protection.md');
check('conteúdo A350: 5 secções', ['## What happened', '## The system: alpha protection', '## The weakness', '## The fix', '## What an AME should take from this'].every((h) => doc.includes(h)));
check('conteúdo A350: cita a AD', doc.includes('EASA Airworthiness Directive 2026-0242'));

if (failures) { console.log(`\n${failures} failure(s)`); process.exit(1); }
console.log('\nAll news deep-dive checks passed.');
