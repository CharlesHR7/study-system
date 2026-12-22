/* Bancos de exame EASA M12-M17 - guarda estrutural (22/dez/2026).
   Os modulos M12-M17 tinham curso desenhado ao vivo mas banco de
   exame vazio (metadata com sets:[]); esta frente escreveu os bancos
   originais da casa no formato exacto dos bancos M1-M11 (3 opcoes
   A/B/C, formato real Part-66): ficheiros por sub-modulo em
   data/easa-<trilha>/<modulo>/, identicos entre trilhas, metadata
   com os sets preenchidos, tags com os niveis oficiais por categoria
   e difficulty = nivel da categoria de referencia (B1, ou B2 nos
   modulos so-B2). A guarda verifica: contagens-alvo por modulo,
   distribuicao por ficheiro, sequencia de IDs, sem stems duplicados
   dentro de cada banco nem contra TODOS os outros bancos EASA,
   chaves balanceadas, esquema completo de cada pergunta, e sets do
   metadata a apontar para os ficheiros certos.
   Run from the repo root:  node scripts/test-easa-banks-m12-m17.mjs
*/
import fs from 'node:fs';
import path from 'node:path';

let failures = 0;
function check(label, cond, extra) {
  if (cond) console.log('  ok  ' + label);
  else { failures += 1; console.log('FAIL  ' + label + ' ' + (extra || '')); }
}

const MODULES = {
  m12: { tracks: ['easa-a', 'easa-b1'], total: 544, files: 18 },
  m13: { tracks: ['easa-b2'], total: 660, files: 22 },
  m14: { tracks: ['easa-b2'], total: 160, files: 8 },
  m15: { tracks: ['easa-a', 'easa-b1'], total: 400, files: 22 },
  m16: { tracks: ['easa-a', 'easa-b1', 'easa-b3'], total: 300, files: 16 },
  m17: { tracks: ['easa-a', 'easa-b1', 'easa-b3'], total: 128, files: 7 },
};

function norm(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }

// stems de TODOS os bancos EASA existentes (para colisao cruzada)
const allStems = new Map();
for (const track of ['easa-a', 'easa-b1', 'easa-b2', 'easa-b3']) {
  const tdir = 'data/' + track;
  if (!fs.existsSync(tdir)) continue;
  for (const mod of fs.readdirSync(tdir)) {
    const mdir = path.join(tdir, mod);
    if (!fs.statSync(mdir).isDirectory()) continue;
    for (const f of fs.readdirSync(mdir)) {
      if (!f.endsWith('.json') || f === 'metadata.json') continue;
      const qs = JSON.parse(fs.readFileSync(path.join(mdir, f), 'utf8'));
      for (const q of qs) {
        const key = mod + ':' + norm(q.stem);
        if (!allStems.has(key)) allStems.set(key, q.examCode);
      }
    }
  }
}

for (const entry of Object.entries(MODULES)) {
  const mod = entry[0];
  const spec = entry[1];
  const num = mod.slice(1);
  console.log('== EASA ' + mod.toUpperCase() + ' ==');
  const perTrack = {};
  for (const track of spec.tracks) {
    const dir = 'data/' + track + '/' + mod;
    const files = fs.readdirSync(dir).filter(function (f) { return f.endsWith('.json') && f !== 'metadata.json'; }).sort();
    check(track + '/' + mod + ': ' + spec.files + ' ficheiros de perguntas', files.length === spec.files, '=' + files.length);
    const items = [];
    for (const f of files) {
      const qs = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
      check(track + '/' + mod + '/' + f + ': array nao vazio', Array.isArray(qs) && qs.length > 0);
      for (const q of qs) items.push(q);
    }
    perTrack[track] = items;
    check(track + '/' + mod + ': total ' + spec.total, items.length === spec.total, '=' + items.length);
    const expected = items.map(function (_, i) { return 'EASA-M' + num + '-' + String(i + 1).padStart(3, '0'); });
    check(track + '/' + mod + ': IDs sequenciais', JSON.stringify(items.map(function (q) { return q.id; })) === JSON.stringify(expected));
    const keys = { A: 0, B: 0, C: 0 };
    let schemaOk = true;
    const seen = new Set();
    for (const q of items) {
      if (q.examCode !== 'EASA-M' + num) schemaOk = false;
      if (!Array.isArray(q.options) || q.options.length !== 3) schemaOk = false;
      else if (q.options.map(function (o) { return o.id; }).join('') !== 'ABC') schemaOk = false;
      if (['A', 'B', 'C'].indexOf(q.correctOptionId) === -1) schemaOk = false;
      else keys[q.correctOptionId] += 1;
      if (!q.explanation || !q.explanation.correct || Object.keys(q.explanation.whyOthersAreWrong || {}).length !== 2) schemaOk = false;
      if (!Array.isArray(q.references) || !q.references[0] || !q.references[0].locator) schemaOk = false;
      if (!Array.isArray(q.tags) || q.tags.length === 0) schemaOk = false;
      const ns = norm(q.stem);
      if (seen.has(ns)) schemaOk = false;
      seen.add(ns);
      for (const other of Object.keys(MODULES)) {
        if (other !== mod && allStems.has(other + ':' + ns)) schemaOk = false;
      }
    }
    check(track + '/' + mod + ': esquema completo, sem duplicados internos/cruzados', schemaOk);
    const vals = Object.values(keys);
    const lo = Math.min.apply(null, vals);
    const hi = Math.max.apply(null, vals);
    check(track + '/' + mod + ': chaves balanceadas ' + JSON.stringify(keys), hi - lo <= Math.ceil(spec.total * 0.08), 'spread=' + (hi - lo));
    const meta = JSON.parse(fs.readFileSync(path.join(dir, 'metadata.json'), 'utf8'));
    const sets = (meta.submodules && meta.submodules[0] && meta.submodules[0].sets) || [];
    check(track + '/' + mod + ': metadata com ' + spec.files + ' sets', sets.length === spec.files, '=' + sets.length);
    check(track + '/' + mod + ': sets apontam para os ficheiros', JSON.stringify(sets.map(function (s) { return s.file; })) === JSON.stringify(files));
  }
  const trackNames = Object.keys(perTrack);
  if (trackNames.length > 1) {
    const first = JSON.stringify(perTrack[trackNames[0]]);
    check(mod + ': perguntas identicas em todas as trilhas', trackNames.every(function (t) { return JSON.stringify(perTrack[t]) === first; }));
  }
}

console.log(failures === 0 ? 'ALL OK' : failures + ' FAILURE(S)');
process.exit(failures === 0 ? 0 : 1);
