/* History of Aviation — Fase 1 da arquitetura híbrida (15/dez/2026).
   Guarda as decisões do veredicto da equipa
   (auditoria/veredicto-history-layout-2026-12-15.md):
   (1) `line` + `manufacturer` são colunas simples e anuláveis em
       HistoryEntry — NÃO uma entidade Development Line;
   (2) a categoria `airline` existe na constante partilhada (sem
       migração — category é string validada);
   (3) fabricante é facto da entrada, validado/limpo na API, nunca
       herdado da linha;
   (4) eras derivam do ano (intervalos contíguos, sem armazenamento);
   (5) o portal tem busca, agrupamento por linha e Expand/Collapse all;
   (6) o SQL de produção classifica as 26 entradas vivas por título.
   Run from the repo root:  node scripts/test-history-fase1.mjs
*/
import fs from 'node:fs';
import path from 'node:path';

let failures = 0;
let checks = 0;
function check(label, cond, extra = '') {
  checks++;
  if (!cond) {
    failures++;
    console.log(`  ✗ ${label}${extra ? ` — ${extra}` : ''}`);
  }
}

const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

const schema = read('prisma/schema.prisma');
const lib = read('src/lib/history.ts');
const api = read('src/app/api/admin/history/route.ts');
const admin = read('src/app/app/admin/history/page.tsx');
const portal = read('src/components/history/HistoryTimeline.tsx');
const editorial = read('src/lib/editorial.ts');

// (1) colunas aditivas
const model = schema.slice(schema.indexOf('model HistoryEntry'), schema.indexOf('}', schema.indexOf('model HistoryEntry')));
check('schema: HistoryEntry.line String?', /line\s+String\?/.test(model));
check('schema: HistoryEntry.manufacturer String?', /manufacturer\s+String\?/.test(model));

// (2) vocabulário partilhado
check('lib: categoria airline na constante', /HISTORY_CATEGORIES[\s\S]*?'airline'/.test(lib));
check('lib: rótulo Airline', /airline: 'Airline'/.test(lib));
for (const slug of ['usa-combat', 'germany-combat', 'uk-combat', 'ussr-combat', 'japan-combat', 'france-combat', 'italy-combat', 'transport', 'military-transport', 'embraer-transport', 'embraer-combat']) {
  check(`lib: linha ${slug}`, lib.includes(`'${slug}'`));
}

// (4) eras: seis intervalos contíguos que cobrem 0..9999 sem buracos
const eras = [...lib.matchAll(/from: (\d+), to: (\d+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
check('lib: 6 eras', eras.length === 6, `got ${eras.length}`);
check('lib: eras começam em 0 e acabam em 9999', eras.length === 6 && eras[0][0] === 0 && eras[5][1] === 9999);
check(
  'lib: eras contíguas (to[i]+1 == from[i+1])',
  eras.length === 6 && eras.every((e, i) => i === 0 || eras[i - 1][1] + 1 === e[0]),
);
check('lib: eraForYear deriva do ano (sem coluna)', /export function eraForYear/.test(lib) && !/era\s+String/.test(model));

// (3) API valida com os helpers partilhados
check('api: usa HISTORY_CATEGORIES', api.includes('HISTORY_CATEGORIES'));
check('api: valida line com validHistoryLine', api.includes('validHistoryLine'));
check('api: limpa manufacturer com cleanManufacturer', api.includes('cleanManufacturer'));
check('api: POST grava line/manufacturer', /line, manufacturer, published/.test(api));
check('api: PATCH actualiza line/manufacturer', /data\.line = validHistoryLine/.test(api) && /data\.manufacturer = cleanManufacturer/.test(api));

// admin: select de linha + fabricante com sugestões + opção airline
check('admin: select de linha do vocabulário', admin.includes('HISTORY_LINES.map'));
check('admin: fabricante com datalist de sugestões', admin.includes('HISTORY_MANUFACTURER_SUGGESTIONS') && admin.includes('<datalist'));
check('admin: opção Airline no select de categoria', admin.includes('value="airline"'));

// (5) portal-lite
check('portal: campo de busca', portal.includes('Search the History of Aviation'));
check('portal: busca cobre fabricante e corpo', portal.includes('e.manufacturer') && portal.includes('e.body'));
check('portal: agrupamento por linha com âncoras', portal.includes('history-line-') && portal.includes('By development line'));
check('portal: vista cronológica preservada', portal.includes('Full timeline'));
check('portal: Expand all / Collapse all', portal.includes('Expand all') && portal.includes('Collapse all'));
check('portal: eras como chips de filtro derivados', portal.includes('eraForYear') && portal.includes('HISTORY_ERAS'));
check('portal: faixa Recently Added (3)', portal.includes('Recently Added') && portal.includes('RECENT_COUNT = 3'));
// Defeito 15/dez/2026 (verificação servida do dono): a faixa Recently Added
// extraía as 3 entradas mais recentes dos grupos e da cronologia — a linha
// Germany (3 entradas, as mais recentes) esvaziava e lia-se "Planned".
// A faixa é um DESTAQUE sobreposto: grupos e cronologia usam TODAS.
check('portal: Recently Added NÃO extrai entradas dos grupos/cronologia', !portal.includes('!recentIds.has(e.id)') && /for \(const e of entries\)/.test(portal) && portal.includes('{entries.map((e) => ('));
check('portal: imagens lazy', portal.includes('loading="lazy"'));
// Adenda do dono (15/dez, 10:47): estrutura completa desde o dia um
check('lib: todas as 11 linhas têm dica planned', (lib.match(/planned: '/g) ?? []).length === 11);
check('portal: grupos incluem linhas vazias (sem filtro por existência)', portal.includes('byLine.get(l.slug) ?? []'));
check('portal: estado vazio desenhado Coming soon', portal.includes('Coming soon') && portal.includes('border-dashed'));
check('portal: navegação mostra Planned nas linhas vazias', portal.includes("'Planned'"));
check('portal: directórios Manufacturers/Airlines/Milestones filtram por categoria', portal.includes('Collections') && portal.includes("id: 'airline'") && portal.includes('setCategory'));
check('portal: Airlines vazio tem mensagem própria de planeado', portal.includes('The Airlines collection is planned'));
check('editorial: timeline selecciona line/manufacturer', editorial.includes('line: true, manufacturer: true'));

// (6) SQL de produção: colunas + classificação das 26 (21 com linha + Blériot)
const sqlPath = path.join(root, '..', 'history-fase1-prod.sql');
check('sql: ficheiro existe', fs.existsSync(sqlPath));
if (fs.existsSync(sqlPath)) {
  const sql = fs.readFileSync(sqlPath, 'utf8');
  check('sql: ADD COLUMN IF NOT EXISTS line', sql.includes('ADD COLUMN IF NOT EXISTS "line"'));
  check('sql: ADD COLUMN IF NOT EXISTS manufacturer', sql.includes('ADD COLUMN IF NOT EXISTS "manufacturer"'));
  const updates = (sql.match(/UPDATE "HistoryEntry"/g) ?? []).length;
  check('sql: 22 UPDATEs de classificação (21 linhas + Blériot)', updates === 22, `got ${updates}`);
  check('sql: guarda anti-sobrescrita (line IS NULL)', (sql.match(/"line" IS NULL/g) ?? []).length >= 21);
  check('sql: pioneiros Santos-Dumont/Wright/Lilienthal NÃO classificados', !/SET "line"[^;]*Santos Dumont/.test(sql) && !/SET "line"[^;]*Kitty Hawk/.test(sql));
  check('sql: F-105 Republic na linha USA', sql.includes("'usa-combat', \"manufacturer\" = 'Republic'") || (sql.includes('usa-combat') && sql.includes('Thunderchief')));
}

console.log(`\nhistory-fase1: ${checks - failures}/${checks} checks passed`);
if (failures > 0) process.exit(1);
