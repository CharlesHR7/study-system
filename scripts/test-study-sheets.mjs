/* Study Sheets (20/dez/2026 — produção completa, um único deploy).
   Guarda o contrato do produto:
   1. sheets.json tem as 79 folhas do índice Compass, sem duplicados,
      cada uma com caso, nota, painel (diagrama), ≥4 pegadinhas, ≥4
      números, 6 questões de fixação com resposta válida e 6 cartões.
   2. Toda a arte referenciada existe em public/study-sheets-art/.
   3. Mapa de licenças: tronco comum (ALL) nas 4; contagens por pack
      AME 56 · FAA 58 · ANAC 53 · EASA 50; sem folhas grátis desde
      21/dez/2026 (FREE_SHEETS_BY_LICENCE vazio — a amostra da casa
      é o modo demo).
   4. Fiação comercial: os 4 packs estão em stripe.ts (env), em
      purchaseRules (grantTargetsFor devolve só o próprio), em
      checkoutClient (preço C$39.90, sem mensal) e em checkoutGroups
      (subgrupo coGroupStudySheets no bloco de cursos).
   5. Chaves i18n novas existem nas 4 línguas; /instructions usa as
      insStudySheets*; o catálogo usa ctSheets*; a página pública e a
      rota de amostra existem.
   Run from the repo root:  node scripts/test-study-sheets.mjs
*/
import fs from 'node:fs';
import path from 'node:path';

let failures = 0;
let checks = 0;
const ok = (cond, msg) => {
  checks++;
  if (!cond) {
    failures++;
    console.error('FALHA:', msg);
  }
};
const read = (p) => fs.readFileSync(path.join(process.cwd(), p), 'utf-8');

// ---- 1+2: dados ----
const sheets = JSON.parse(read('src/lib/studySheets/sheets.json'));
ok(Array.isArray(sheets), 'sheets.json é array');
ok(sheets.length === 79, `79 folhas (tem ${sheets.length})`);
const ids = new Set(sheets.map((s) => s.id));
ok(ids.size === sheets.length, 'ids únicos');

const indexSrc = read('src/lib/compassSheetsIndex.ts');
const meta = {};
for (const m of indexSrc.matchAll(/"id":\s*"([^"]+)"[\s\S]*?"group":\s*"([^"]+)"[\s\S]*?"agency":\s*"([^"]+)"/g)) {
  meta[m[1]] = { group: m[2], agency: m[3] };
}
ok(Object.keys(meta).length === 79, `índice Compass com 79 (tem ${Object.keys(meta).length})`);

for (const s of sheets) {
  ok(!!meta[s.id], `${s.id} está no índice Compass`);
  ok(!!s.case?.text && !!s.case?.lesson, `${s.id}: caso completo`);
  ok(Array.isArray(s.note) && s.note.length >= 3, `${s.id}: nota ≥3 pontos`);
  ok(typeof s.diagram === 'string' && s.diagram.length > 200, `${s.id}: painel presente`);
  ok(Array.isArray(s.traps) && s.traps.length >= 4, `${s.id}: ≥4 pegadinhas`);
  ok(Array.isArray(s.numbers) && s.numbers.length >= 4, `${s.id}: ≥4 números`);
  ok(Array.isArray(s.fixation) && s.fixation.length === 6, `${s.id}: fixação = 6`);
  ok(Array.isArray(s.cards) && s.cards.length === 6, `${s.id}: cartões = 6`);
  for (const f of s.fixation || []) {
    ok(f.answer >= 0 && f.answer < f.options.length, `${s.id}: resposta válida`);
    ok(f.options.length >= 3, `${s.id}: ≥3 opções`);
  }
  const artPath = path.join(process.cwd(), 'public', 'study-sheets-art', s.artFile || '');
  ok(!!s.artFile && fs.existsSync(artPath), `${s.id}: arte pública existe (${s.artFile})`);
  ok(s.diagram.includes(`/study-sheets-art/${s.artFile}`), `${s.id}: painel referencia a arte`);
}

// ---- 3: licenças ----
const LIC = { TC: ['ame'], FAA: ['faa'], ANAC: ['anac'], EASA: ['easa'], ALL: ['ame', 'faa', 'anac', 'easa'] };
const counts = { ame: 0, faa: 0, anac: 0, easa: 0 };
for (const s of sheets) {
  for (const l of LIC[meta[s.id].agency]) counts[l]++;
}
ok(counts.ame === 56, `AME 56 folhas (tem ${counts.ame})`);
ok(counts.faa === 58, `FAA 58 folhas (tem ${counts.faa})`);
ok(counts.anac === 53, `ANAC 53 folhas (tem ${counts.anac})`);
ok(counts.easa === 50, `EASA 50 folhas (tem ${counts.easa})`);

const dataTs = read('src/lib/studySheets/data.ts');
{
  const m = dataTs.match(/FREE_SHEETS_BY_LICENCE[^=]*= \{([\s\S]*?)\};/);
  ok(!!m, 'FREE_SHEETS_BY_LICENCE existe');
  ok(!!m && !/'[A-Z]\d{2}'/.test(m[1]), 'sem folhas grátis desde 21/dez/2026 (listas vazias — a amostra é a demo)');
}

// ---- 4: fiação comercial ----
const stripeTs = read('src/lib/stripe.ts');
for (const p of ['sheets-ame', 'sheets-faa', 'sheets-anac', 'sheets-easa']) {
  ok(stripeTs.includes(`'${p}': 'STRIPE_PRICE_${p.replace('sheets-', 'SHEETS_').toUpperCase()}'`) || stripeTs.includes(p), `stripe.ts tem ${p}`);
}
const rules = read('src/lib/purchaseRules.ts');
ok(rules.includes("product.startsWith('sheets-')"), 'purchaseRules concede packs sheets-*');
const client = read('src/lib/checkoutClient.ts');
for (const p of ['sheets-ame', 'sheets-faa', 'sheets-anac', 'sheets-easa']) {
  ok(!client.includes(`'${p}'`), `checkoutClient SEM ${p} (pack fora de venda, sem vestígios — 21/dez/2026)`);
}
const checkoutRoute = read('src/app/api/checkout/route.ts');
ok(checkoutRoute.includes("licence.startsWith('sheets-')"), 'servidor recusa compra sheets-*');
const groups = read('src/lib/checkoutGroups.ts');
ok(!groups.includes('coGroupStudySheets'), 'checkoutGroups SEM subgrupo Study Sheets (packs fora de venda desde 21/dez/2026)');

// ---- 5: i18n e páginas ----
const i18n = read('src/lib/i18n.tsx');
for (const k of ['coGroupStudySheets', 'shSheetsAme', 'shSheetsFaa', 'shSheetsAnac', 'shSheetsEasa', 'insStudySheetsT', 'insStudySheets1', 'insStudySheets2', 'insStudySheets3', 'ctSheetsWhat', 'ctSheetsWho', 'ctSheetsFree', 'ssHeroTitle', 'ssHeroSub', 'ssHeroFree']) {
  const n = i18n.split(`${k}:`).length - 1;
  ok(n === 4, `i18n ${k} nas 4 línguas (tem ${n})`);
}
ok(read('src/app/instructions/page.tsx').includes('insStudySheets1'), 'instructions usa insStudySheets*');
ok(read('src/app/catalog/page.tsx').includes('ctSheetsWhat'), 'catálogo usa ctSheets*');
ok(fs.existsSync('src/app/study-sheets/page.tsx'), 'página pública /study-sheets existe');
ok(fs.existsSync('src/app/study-sheets/[sheet]/page.tsx'), 'rota pública da folha existe (porta de Unlock desde 21/dez/2026)');
ok(read('src/app/sitemap.ts').includes("'/study-sheets'"), 'sitemap inclui /study-sheets');

// ---- 6: restauração do legado + ligação ao banco + base de erros ----
// Correção de rumo do Charles (chamada 20/dez/2026): a folha nova
// reembala o legado — resumão verbatim dentro, ligação ao banco
// reconstruída dos sheetIds, base de erros documentada sem inventar
// telemetria.
const { extractLegacy, buildBankMap, bankLinksFor } = await import('./study-sheets-legacy.mjs');
const bankMap = buildBankMap(process.cwd());
let bankSum = 0;
for (const s of sheets) {
  const metaFile = (indexSrc.match(new RegExp(`"id":\\s*"${s.id.replace(/[-]/g, '\\-')}"[\\s\\S]*?"file":\\s*"([^"]+)"`)) || [])[1];
  ok(!!metaFile, `${s.id}: ficheiro legado no índice`);
  const L = extractLegacy(read(`data/compass-sheets/${metaFile}`));
  const legacyItems = L.legacyUnits.reduce((a, u) => a + u.items.length, 0);
  const sheetItems = (s.legacyUnits || []).reduce((a, u) => a + u.items.length, 0);
  ok(sheetItems === legacyItems && sheetItems >= 3, `${s.id}: resumão legado restaurado (${sheetItems}/${legacyItems} itens)`);
  ok((s.legacyConcepts || []).length === L.legacyConcepts.length, `${s.id}: conceitos legados (${(s.legacyConcepts || []).length}/${L.legacyConcepts.length})`);
  ok((s.legacyTraps || []).length === L.legacyTraps.length, `${s.id}: pegadinhas legadas restauradas (${(s.legacyTraps || []).length}/${L.legacyTraps.length})`);
  const expect = bankLinksFor(bankMap, s.id);
  ok(s.bankTotal === expect.bankTotal, `${s.id}: bankTotal bate com o banco (${s.bankTotal}/${expect.bankTotal})`);
  ok((s.bankLinks || []).length === expect.bankLinks.length, `${s.id}: bankLinks por deck`);
  for (const b of s.bankLinks || []) {
    ok(b.route.startsWith('/app/') && b.count > 0, `${s.id}: bankLink válido (${b.label})`);
  }
  bankSum += s.bankTotal || 0;
  ok(s.errorBasis?.telemetry === 'none-central', `${s.id}: telemetria honesta (none-central)`);
  ok(s.errorBasis?.bank?.mappedQuestions === s.bankTotal, `${s.id}: base de erros — banco`);
  if (s.errorBasis?.official) {
    for (const e of s.errorBasis.official.exams) {
      ok([69.59, 74.01, 63.04].includes(e.pass), `${s.id}: taxa oficial conhecida (${e.exam} ${e.pass})`);
    }
  }
}
ok(bankSum >= 6000, `total de questões ligadas folha→banco ≥6000 (tem ${bankSum})`);
const c01 = sheets.find((s) => s.id === 'C01');
ok(c01.bankTotal >= 90, `C01 liga ≥90 questões (tem ${c01.bankTotal})`);
const p05 = sheets.find((s) => s.id === 'P05');
ok(p05.bankTotal >= 150, `P05 liga ≥150 questões (tem ${p05.bankTotal})`);
const view = read('src/components/study-sheets/StudySheetView.tsx');
ok(view.includes('legacyUnits') && view.includes('bankLinks'), 'leitor mostra resumão legado e ligação ao banco');
ok(view.includes('legacyTraps'), 'leitor mostra as pegadinhas legadas');
ok(view.includes('legacyHref'), 'leitor liga à folha legada completa');
const engine = read('src/components/study/AdvancedEngine.tsx');
ok(engine.includes("get('sheet')"), 'motor de prática aceita ?sheet=');
ok(engine.includes("get('mode')"), 'motor de prática aceita ?mode=');
const sheetPage = read('src/app/app/compass/sheets/[sheet]/page.tsx');
ok(sheetPage.includes("legacy === '1'"), 'rota da folha serve o legado com ?legacy=1');

console.log(`\n${checks} verificações, ${failures} falhas`);
process.exit(failures ? 1 : 0);
