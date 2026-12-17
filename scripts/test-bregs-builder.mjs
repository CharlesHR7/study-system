/* Mission 4 · F15 — BREGS builder fallback + REGS empty section (r34).
   The bug (latent): buildBregs served the WHOLE file whenever the
   tcSectionCode filter matched 0 questions
   (`filtered.length ? filtered : all`), so any future BREGS set whose
   code has no questions yet would silently duplicate the entire file
   into that section. FAA/ANAC builders already serve an empty section
   in that case; BREGS now does the same.
   This script simulates the builder over the REAL data files, old vs
   new logic, plus a synthetic future set with an unmatched code.
   Run from the repo root:  node scripts/test-bregs-builder.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

const readJson = (p) => JSON.parse(fs.readFileSync(`data/${p}`, 'utf8'));

// --- BREGS simulation (mirrors buildBregs in decks.server.ts) --------------
function buildBregsSections(oldLogic) {
  const m = readJson('bregs/metadata.json');
  const carsQ = readJson('bregs/CARs.json');
  const stdQ = readJson('bregs/Standards.json');
  const sub = m.submodules?.[0];
  return (sub?.sets ?? []).map((set) => {
    const all = set.file === 'CARs.json' ? carsQ : stdQ;
    const prefix = set.name.match(/^(\d{1,2})\b/)?.[1];
    const sectionCode = prefix ? `${parseInt(prefix, 10)}.0` : '';
    const filtered = sectionCode
      ? all.filter((q) => (q?.tcSectionCode ?? '') === sectionCode)
      : [];
    return {
      id: set.id,
      questions: oldLogic ? (filtered.length ? filtered : all) : filtered,
    };
  });
}

console.log('BREGS — current data, old vs new logic (must be identical today):');
for (const oldLogic of [true, false]) {
  const sections = buildBregsSections(oldLogic);
  const served = sections.flatMap((s) => s.questions.map((q) => q.id));
  check(
    `${oldLogic ? 'OLD' : 'NEW'} logic serves 40 questions`,
    served.length === 40,
    `got ${served.length}`,
  );
  check(
    `${oldLogic ? 'OLD' : 'NEW'} logic serves 40 UNIQUE questions`,
    new Set(served).size === 40,
    `got ${new Set(served).size} unique`,
  );
}

console.log('BREGS — synthetic future set with an unmatched code (99.0):');
{
  const carsQ = readJson('bregs/CARs.json');
  const sectionCode = '99.0';
  const filtered = carsQ.filter((q) => (q?.tcSectionCode ?? '') === sectionCode);
  const oldServed = filtered.length ? filtered : carsQ;
  const newServed = filtered;
  check('filter for 99.0 matches 0 questions', filtered.length === 0);
  check(
    'OLD logic would serve the WHOLE file (silent duplication)',
    oldServed.length === carsQ.length && oldServed.length > 0,
    `old served ${oldServed.length}`,
  );
  check('NEW logic serves an empty section (0 questions)', newServed.length === 0);
}

console.log('Source: the whole-file fallback is gone from buildBregs:');
{
  const src = fs.readFileSync('src/lib/study/decks.server.ts', 'utf8');
  check(
    "no 'filtered.length ? filtered : all' remains",
    !src.includes('filtered.length ? filtered : all'),
  );
  const bregsBlock = src.slice(src.indexOf('async function buildBregs'));
  check(
    'buildBregs serves the filtered array directly',
    /questions: filtered as RawQuestion\[\]/.test(bregsBlock),
  );
}

// --- REGS simulation: section r34 is a known CONTENT gap (not code) --------
console.log('REGS — r34 content gap (registered for the owner, no questions invented):');
{
  const m = readJson('regs/metadata.json');
  const pooled = [...readJson('regs/CARs.json'), ...readJson('regs/Standards.json')];
  const extract = (name, fb) => name.match(/^(\d{1,2}\.0)\b/)?.[1] ?? fb ?? '';
  const counts = (m.submodules?.[0]?.sets ?? []).map((set) => {
    const code = extract(set.name, set.shortTitle);
    return { id: set.id, code, n: pooled.filter((q) => (q?.tcSectionCode ?? '') === code).length };
  });
  const r34 = counts.find((c) => c.id === 'r34');
  check('r34 exists in metadata with code 34.0', r34?.code === '34.0', JSON.stringify(r34));
  check('r34 serves 0 questions (content gap)', r34?.n === 0, JSON.stringify(r34));
  const empties = counts.filter((c) => c.n === 0);
  check('r34 is the ONLY empty REGS section', empties.length === 1, JSON.stringify(empties));
  const total = counts.reduce((a, c) => a + c.n, 0);
  // Total actualizado 16/dez/2026: Onda 3 do programa «Superar o M2
  // Canada» engrossou o REGS 176 → 538 (Partes I/II/IV +159, Parte V
  // +118, Partes VI/VII +85; CARs.json 425 + Standards.json 113),
  // em branch para o deploy único final. Relatório em
  // auditoria/relatorio-onda3-superar-m2canada-2026-12-16.md.
  check('REGS still serves 538 questions in total', total === 538, `got ${total}`);
}

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll F15 checks passed.');
