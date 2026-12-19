/* Protótipo "From the manual" + vista por nação no History
   (19/dez/2026, aprovado pelo Charles para prototipar; branch
   history-from-the-manual-prototipo, SEM merge/deploy).
   - Campo opcional HistoryEntry.fromManual, renderizado recolhível
     (<details>) no cartão da entrada; linhas "## " viram subtítulos.
   - Nações: agrupamento de apresentação sobre as linhas existentes
     (nationForLine deriva da linha; zero coluna nova, zero migração).
   ATENÇÃO produção: a coluna fromManual exige SQL ANTES do
   merge/deploy (~/workspace/hangar101/history-from-manual-prod.sql)
   — lição de 16/dez: schema nunca declara coluna antes da migração.
   Run from the repo root:  node scripts/test-history-from-manual.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond) {
  if (cond) console.log(`  ok  ${label}`);
  else { failures++; console.log(`FAIL  ${label}`); }
}
const read = (p) => fs.readFileSync(p, 'utf8');

const schema = read('prisma/schema.prisma');
const model = schema.slice(schema.indexOf('model HistoryEntry'), schema.indexOf('}', schema.indexOf('model HistoryEntry')));
check('schema: HistoryEntry.fromManual opcional', /fromManual\s+String\?/.test(model));

const editorial = read('src/lib/editorial.ts');
check('editorial: tipo expõe fromManual', editorial.includes('fromManual: string | null;'));
check('editorial: select inclui fromManual', editorial.includes('fromManual: true'));

const api = read('src/app/api/admin/history/route.ts');
check('api: fromManualField vazio→null com teto', api.includes('function fromManualField') && api.includes('slice(0, 40000)'));
check('api: POST grava fromManual', api.includes('body: text, fromManual, imageUrl,'));
check('api: PATCH aceita fromManual', api.includes('if (body?.fromManual !== undefined) data.fromManual = fromManualField(body.fromManual);'));

const admin = read('src/app/app/admin/history/page.tsx');
check('admin: campo From the manual no formulário', admin.includes('From the manual (optional, in English)'));
check('admin: payload leva fromManual', admin.includes('title, body, fromManual, imageUrl'));
check('admin: editar preenche fromManual', admin.includes("setFromManual(en.fromManual ?? '')"));

const lib = read('src/lib/history.ts');
check('lib: vocabulário de nações', lib.includes('HISTORY_NATIONS') && lib.includes("id: 'usa'") && lib.includes("id: 'japan'"));
check('lib: nationForLine deriva da linha', lib.includes('export function nationForLine'));
check('lib: todas as 11 linhas têm nação', (lib.match(/nation: '/g) ?? []).length === 11);
check('lib: sem coluna de nação no schema (apresentação apenas)', !/nation\s+String/.test(model));

const portal = read('src/components/history/HistoryTimeline.tsx');
check('portal: secção só quando há fromManual', portal.includes('{e.fromManual && ('));
check('portal: recolhível <details>', portal.includes('<details') && portal.includes('From the manual — inside the aircraft'));
check('portal: ## vira subtítulo', portal.includes("para.startsWith('## ')"));
check('portal: selo From the manual no cartão', portal.includes('>From the manual<') || portal.includes('From the manual\n              </span>'));
check('portal: busca cobre fromManual', portal.includes('e.fromManual'));
check('portal: vista By nation', portal.includes('By nation') && portal.includes("view === 'nations'"));
check('portal: nações agrupam via nationForLine', portal.includes('nationForLine(e.line)'));
check('portal: eras descendentes na vista por nação', portal.includes('[...HISTORY_ERAS].reverse()'));

const doc = read('docs/history-from-manual-p51-mustang.md');
check('conteúdo P-51: 5 secções', ['## The engine, as the book sees it', '## Engine limits on the cockpit plate', '## Starting the Merlin', '## Warm-up and the ground test', '## Fuel management was centre-of-gravity management'].every((h) => doc.includes(h)));
check('conteúdo P-51: atribui o manual', doc.includes('AN 01-60JE-1'));
check('conteúdo P-51: base de direitos registada', doc.includes('public-domain-in-practice') && doc.includes('facts'));

if (failures) { console.log(`\n${failures} failure(s)`); process.exit(1); }
console.log('\nAll history from-manual checks passed.');
