/* Banco só da amostra — guarda permanente (22/dez/2026).
   Decisão do dono: o Sample Quiz público passa a ter um banco
   PRÓPRIO e fechado (data/sample/sample-quiz.json, 30 questões
   originais escritas só para a amostra), desligado dos bancos reais.
   Cada tentativa sorteia 10 das 30; uso infinito do lado de fora só
   faz circular as 30 questões de sacrifício.

   Esta guarda prova:
   1. A rota da amostra (src/lib/sampleQuiz.server.ts) lê APENAS o
      ficheiro da amostra — nenhuma referência aos directórios dos
      bancos reais (data/m, airframe/powerplant/standard_practices)
      nem à antiga lista fixa SAMPLE_QUIZ_IDS.
   2. O conjunto tem exactamente 30 questões válidas: esquema
      completo, ids SQ-001..SQ-030 únicos e sequenciais, 4 opções
      A–D, explicação e refutação de cada distractor, referência.
   3. Sem stems duplicados dentro do conjunto NEM contra qualquer
      banco real servido em data/ (varredura recursiva).
   4. Chaves razoavelmente balanceadas e regra de comprimento da
      casa (a chave nunca >25% mais longa que o distractor maior).

   Run from the repo root:  node scripts/test-sample-quiz-bank.mjs
*/
import fs from 'node:fs';
import path from 'node:path';

let failures = 0;
function check(label, cond, extra) {
  if (cond) console.log('  ok  ' + label);
  else { failures += 1; console.log('FAIL  ' + label + ' ' + (extra || '')); }
}

function norm(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }

// ---------- 1. A rota lê apenas o ficheiro da amostra ----------
console.log('== Fonte da rota ==');
const src = fs.readFileSync('src/lib/sampleQuiz.server.ts', 'utf8');
check('servidor referencia data/sample/sample-quiz.json', src.includes("path.join('data', 'sample', 'sample-quiz.json')") || src.includes('data/sample/sample-quiz.json'));
for (const banned of ['BANK_DIRS', 'SAMPLE_QUIZ_IDS', "'airframe'", "'powerplant'", "'standard_practices'", "data', 'm'"]) {
  check('sem referência a banco real: ' + banned, !src.includes(banned));
}
const route = fs.readFileSync('src/app/api/sample-quiz/route.ts', 'utf8');
check('GET sem cache (sorteio por tentativa)', route.includes("'Cache-Control': 'no-store'"));

// ---------- 2. Conjunto válido ----------
console.log('== Conjunto da amostra ==');
const pool = JSON.parse(fs.readFileSync('data/sample/sample-quiz.json', 'utf8'));
check('exactamente 30 questões', Array.isArray(pool) && pool.length === 30, 'len=' + (pool && pool.length));
const ids = new Set();
let schemaOk = true;
let whyOk = true;
const keyCount = { A: 0, B: 0, C: 0, D: 0 };
const sampleStems = new Map();
let lengthOk = true;
pool.forEach((q, i) => {
  const wantId = 'SQ-' + String(i + 1).padStart(3, '0');
  if (q.id !== wantId || ids.has(q.id)) schemaOk = false;
  ids.add(q.id);
  if (!q.stem || typeof q.stem !== 'string' || q.stem.length < 20) schemaOk = false;
  if (!Array.isArray(q.options) || q.options.length !== 4) { schemaOk = false; return; }
  const oids = q.options.map((o) => o.id).sort().join('');
  if (oids !== 'ABCD') schemaOk = false;
  if (new Set(q.options.map((o) => norm(o.text))).size !== 4) schemaOk = false;
  if (!['A', 'B', 'C', 'D'].includes(q.correctOptionId)) { schemaOk = false; return; }
  keyCount[q.correctOptionId] += 1;
  if (!q.explanation || !q.explanation.correct) schemaOk = false;
  const why = (q.explanation && q.explanation.whyOthersAreWrong) || {};
  for (const o of q.options) {
    if (o.id !== q.correctOptionId && !why[o.id]) whyOk = false;
  }
  if (!Array.isArray(q.references) || !q.references[0] || !q.references[0].doc) schemaOk = false;
  const key = norm(q.stem);
  if (sampleStems.has(key)) schemaOk = false;
  sampleStems.set(key, q.id);
  const keyLen = q.options.find((o) => o.id === q.correctOptionId).text.length;
  const dMax = Math.max(...q.options.filter((o) => o.id !== q.correctOptionId).map((o) => o.text.length));
  if (keyLen > 1.25 * dMax) lengthOk = false;
});
check('esquema completo + ids SQ-001..SQ-030 sequenciais e únicos', schemaOk);
check('refutação presente para cada distractor', whyOk);
check('chaves balanceadas (cada letra entre 4 e 11)', Object.values(keyCount).every((n) => n >= 4 && n <= 11), JSON.stringify(keyCount));
check('comprimento: chave nunca >25% acima do maior distractor', lengthOk);

// ---------- 3. Sem colisão com os bancos reais ----------
console.log('== Colisão com bancos reais ==');
const bankStems = new Map();
const bankIds = new Set();
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) { if (p !== path.join('data', 'sample')) walk(p); continue; }
    if (!entry.name.endsWith('.json') || entry.name === 'metadata.json') continue;
    let parsed;
    try { parsed = JSON.parse(fs.readFileSync(p, 'utf8')); } catch { continue; }
    if (!Array.isArray(parsed)) continue;
    for (const q of parsed) {
      if (q && typeof q.stem === 'string') {
        const k = norm(q.stem);
        if (!bankStems.has(k)) bankStems.set(k, p);
        if (q.id) bankIds.add(q.id);
      }
    }
  }
}
walk('data');
let crossDup = 0;
for (const [stem, id] of sampleStems) if (bankStems.has(stem)) { crossDup += 1; console.log('  dup: ' + id + ' vs ' + bankStems.get(stem)); }
check('nenhum stem da amostra existe num banco real', crossDup === 0, 'bancos varridos: ' + bankStems.size + ' stems');
let idDup = 0;
for (const id of ids) if (bankIds.has(id)) idDup += 1;
check('nenhum id da amostra colide com ids de bancos reais', idDup === 0);

console.log(failures === 0 ? '\nALL OK' : '\n' + failures + ' FAILURE(S)');
process.exit(failures === 0 ? 0 : 1);
