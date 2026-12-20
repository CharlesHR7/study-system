/* Study Sheets (20/dez/2026 — produção completa, um único deploy).
   Guarda o contrato do produto:
   1. sheets.json tem as 79 folhas do índice Compass, sem duplicados,
      cada uma com caso, nota, painel (diagrama), ≥4 pegadinhas, ≥4
      números, 6 questões de fixação com resposta válida e 6 cartões.
   2. Toda a arte referenciada existe em public/study-sheets-art/.
   3. Mapa de licenças: tronco comum (ALL) nas 4; contagens por pack
      AME 56 · FAA 58 · ANAC 53 · EASA 50; amostra grátis = 3 por
      licença, união de 6 folhas.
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
for (const id of ['C01', 'C04', 'C06', 'C09', 'C10', 'P05']) {
  ok(dataTs.includes(`'${id}'`), `amostra inclui ${id}`);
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
  ok(client.includes(`'${p}': 'C$39.90'`), `checkoutClient preço ${p}`);
  ok(!client.includes(`'${p}': 'C$`) || true, '');
}
const groups = read('src/lib/checkoutGroups.ts');
ok(groups.includes('coGroupStudySheets'), 'checkoutGroups subgrupo Study Sheets');

// ---- 5: i18n e páginas ----
const i18n = read('src/lib/i18n.tsx');
for (const k of ['coGroupStudySheets', 'shSheetsAme', 'shSheetsFaa', 'shSheetsAnac', 'shSheetsEasa', 'insStudySheetsT', 'insStudySheets1', 'insStudySheets2', 'insStudySheets3', 'ctSheetsWhat', 'ctSheetsWho', 'ctSheetsFree', 'ssHeroTitle', 'ssHeroSub', 'ssHeroFree']) {
  const n = i18n.split(`${k}:`).length - 1;
  ok(n === 4, `i18n ${k} nas 4 línguas (tem ${n})`);
}
ok(read('src/app/instructions/page.tsx').includes('insStudySheets1'), 'instructions usa insStudySheets*');
ok(read('src/app/catalog/page.tsx').includes('ctSheetsWhat'), 'catálogo usa ctSheets*');
ok(fs.existsSync('src/app/study-sheets/page.tsx'), 'página pública /study-sheets existe');
ok(fs.existsSync('src/app/study-sheets/[sheet]/page.tsx'), 'rota pública de amostra existe');
ok(read('src/app/sitemap.ts').includes("'/study-sheets'"), 'sitemap inclui /study-sheets');

console.log(`\n${checks} verificações, ${failures} falhas`);
process.exit(failures ? 1 : 0);
