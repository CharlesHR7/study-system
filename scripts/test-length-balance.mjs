/* Equilíbrio de comprimento das opções — cursos Training (tríade).
   Achado do proprietário (2026-12-06 ~23:24, testado por ele próprio):
   "se o cara escolhe sempre a resposta maior ele sempre passa" — nas
   pools da tríade a chave era a opção unicamente mais longa em 89,2%
   dos itens (acaso ≈ 25%) e excedia o distractor mais longo em >25%
   em 82,1%: o comprimento da chave era um sinal de resposta.
   Regra da casa (EQUIPE.md, "Regras da casa que se somam"): o
   comprimento da chave não pode carregar sinal —
   (1) NENHUM item com a chave > 1,25× o distractor mais longo;
   (2) a taxa de itens com a chave unicamente mais longa, por curso,
       fica em torno do acaso (~25%); esta guarda falha acima de 40%
       (tecto de regressão, não a meta — a meta de produção é 20–35%).
   Âmbito: pools dos cursos Training (hf1, dgr1, cs1, insp1), que alimentam
   os testes rápidos de lição, as provas de módulo e as Provas Finais;
   e os bancos de licenças já reequilibrados no programa autorizado
   a 7/dez/2026 (lista BANKS abaixo — um banco entra quando o lote
   dele fecha, a começar pelo ANAC-CEL).
   Desde 16/dez/2026 (achado HIGH 03-QUA-04, autorização do proprietário
   no mesmo dia): também os 8 cursos FAM de aeronaves (lista FAM_AIRCRAFT
   abaixo) — os 6 legados foram reequilibrados no lote dessa data e o
   ATR 72 / B737 já cumpriam a régua desde a produção (12–13/dez/2026).
   Desde 16/dez/2026: também os decks AME Standard Practices M e S
   (secção AME_SP_DECKS abaixo), fechados no reforço e no lote de
   reequilíbrio dessa data, ambos autorizados pelo proprietário.
   Run from the repo root:  node scripts/test-length-balance.mjs
*/
import fs from 'node:fs';
import path from 'node:path';

let failures = 0;
let checks = 0;
function check(label, cond, extra = '') {
  checks += 1;
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

const COURSES = ['hf1', 'dgr1', 'cs1', 'insp1', 'fts1', 'ewis1', 'wops1'];
const FLAG_RATIO = 1.25;
const RATE_CEILING = 0.40;

function measure(label, items) {
  let uniq = 0;
  const flagged = [];
  for (const q of items) {
    const key = q.options.find((o) => o.id === q.correctOptionId);
    const maxD = Math.max(...q.options.filter((o) => o.id !== q.correctOptionId).map((o) => o.text.trim().length));
    const keyLen = key.text.trim().length;
    if (keyLen > maxD) uniq += 1;
    if (keyLen > FLAG_RATIO * maxD) flagged.push(`${q.id} (key ${keyLen} vs longest distractor ${maxD})`);
  }
  const rate = uniq / items.length;
  console.log(`${label}: ${items.length} items, key uniquely longest ${(100 * rate).toFixed(1)}%, flagged ${flagged.length}`);
  check(`${label}: no item with key >1.25x the longest distractor`, flagged.length === 0, flagged.slice(0, 10).join('; '));
  check(`${label}: key-uniquely-longest rate <= 40% regression ceiling`, rate <= RATE_CEILING, `got ${(100 * rate).toFixed(1)}%`);
}

for (const slug of COURSES) {
  const root = path.join('data', 'fam', slug);
  const items = [];
  for (const entry of fs.readdirSync(root).sort()) {
    const qf = path.join(root, entry, 'questions.json');
    if (fs.existsSync(qf)) items.push(...JSON.parse(fs.readFileSync(qf, 'utf8')));
  }
  measure(slug, items);
}

// Cursos FAM de aeronaves — achado HIGH 03-QUA-04 (16/dez/2026): nos 6
// cursos legados a chave era a opção unicamente mais longa em 69,9–86,7%
// dos itens (603/1.166 com chave >1,25× o distractor mais longo).
// Lote de reequilíbrio autorizado pelo proprietário a 16/dez/2026
// (só alongamento de distratores, mesma proposição errada; chaves,
// explicações e referências intocadas). ATR 72 e B737 já cumpriam.
const FAM_AIRCRAFT = ['a220', 'a320', 'a330', 'a350', 'atr72', 'b737', 'b767', 'b727'];
for (const slug of FAM_AIRCRAFT) {
  const root = path.join('data', 'fam', slug);
  const items = [];
  for (const entry of fs.readdirSync(root).sort()) {
    const qf = path.join(root, entry, 'questions.json');
    if (fs.existsSync(qf)) items.push(...JSON.parse(fs.readFileSync(qf, 'utf8')));
  }
  measure(`fam-${slug}`, items);
}

// Bancos de licenças — programa de reequilíbrio autorizado pelo
// proprietário a 7/dez/2026, por lotes auditados (o mesmo método e
// a mesma guarda; cada banco entra aqui quando o seu lote fecha).
// Ficheiros servidos = *.json da raiz do banco (sem metadata.json;
// drafts/ não é servido e fica fora).
const BANKS = ['anac-cel'];
for (const bank of BANKS) {
  const root = path.join('data', bank);
  const items = [];
  for (const entry of fs.readdirSync(root).sort()) {
    if (!entry.endsWith('.json') || entry === 'metadata.json') continue;
    const parsed = JSON.parse(fs.readFileSync(path.join(root, entry), 'utf8'));
    if (Array.isArray(parsed)) items.push(...parsed);
  }
  measure(bank, items);
}

// Bancos AME — Standard Practices (M e S). O reforço de 16/dez/2026
// (lote de amarração/ancoragem + mapa de lacunas SPM) fechou o M com
// 0 itens >1,25× (55 violações corrigidas no próprio lote) e deixou o
// S com 79 itens >1,25×; o lote de reequilíbrio do S, autorizado pelo
// proprietário a 16/dez/2026 (só alongamento de distratores, mesma
// proposição errada; chaves, enunciados, explicações e referências
// intocados — verificado por diff programático), fechou o S com
// 0 violações e taxa de chave unicamente mais longa de 30,6%.
// Os dois decks entram na guarda permanente a partir desse fecho.
// Ficheiros servidos = *.json da raiz do deck (sem metadata.json).
const AME_SP_DECKS = [
  ['ame-m-standard-practices', path.join('data', 'm', 'standard_practices')],
  ['ame-s-standard-practices', path.join('data', 's', 'standardpractices')],
];
for (const [label, root] of AME_SP_DECKS) {
  const items = [];
  for (const entry of fs.readdirSync(root).sort()) {
    if (!entry.endsWith('.json') || entry === 'metadata.json') continue;
    const parsed = JSON.parse(fs.readFileSync(path.join(root, entry), 'utf8'));
    if (Array.isArray(parsed)) items.push(...parsed);
  }
  measure(label, items);
}

// Bancos EASA One — Lote 1 (núcleo comum), fechado a 12/dez/2026 com
// auditoria independente por módulo; o lote do Módulo 11 (antecipado a
// pedido do proprietário, 12/dez/2026) entra na mesma medição. O banco é partilhado por módulo e
// materializado identicamente nas 4 trilhas; mede-se a cópia canónica
// data/easa-b1/<módulo>/ (3 opções por item — o acaso da chave ser a
// unicamente mais longa é ≈33%, dentro do tecto de regressão de 40%).
const EASA_LOT1 = ['m1', 'm2', 'm3', 'm8', 'm9', 'm10', 'm11'];
for (const mod of EASA_LOT1) {
  const root = path.join('data', 'easa-b1', mod);
  const items = [];
  for (const entry of fs.readdirSync(root).sort()) {
    if (!entry.endsWith('.json') || entry === 'metadata.json') continue;
    const parsed = JSON.parse(fs.readFileSync(path.join(root, entry), 'utf8'));
    if (Array.isArray(parsed)) items.push(...parsed);
  }
  measure(`easa-${mod}`, items);
}

console.log(failures === 0 ? `\nALL PASS (${checks} checks)` : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
