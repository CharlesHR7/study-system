/* Filtro por função (role) do History — aprovado pelo dono 19/dez/2026.
   Uma função principal por aeronave, mapa em código por designação no
   título (src/lib/history.ts HISTORY_ROLE_PATTERNS), sem SQL. Papéis
   vazios (Transport/Trainer/Helicopter) lêem-se Planned. Prólogo sem
   função → null. Este teste classifica as 32 entradas publicadas
   (fila de 21 + 6 USA anteriores + 5 do prólogo) com a MESMA lógica
   de regex do lib, extraída da fonte.
   Run from the repo root:  node scripts/test-history-role-filter.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond) {
  if (cond) console.log(`  ok  ${label}`);
  else { failures++; console.log(`FAIL  ${label}`); }
}
const read = (p) => fs.readFileSync(p, 'utf8');
const lib = read('src/lib/history.ts');
const portal = read('src/components/history/HistoryTimeline.tsx');

check('lib: HISTORY_ROLES + roleForEntry + roleCounts', lib.includes('export const HISTORY_ROLES') && lib.includes('export function roleForEntry') && lib.includes('export function roleCounts'));
for (const r of ['fighter', 'interceptor', 'fighter-bomber', 'multirole', 'attack', 'strike-bomber', 'reconnaissance', 'transport', 'trainer', 'helicopter'])
  check(`lib: papel ${r} no vocabulário`, lib.includes(`id: '${r}'`));
check('lib: papéis planeados com planned', (lib.match(/plannedNote: '/g) || []).length >= 3);
check('portal: chips de função com contagem/Planned', portal.includes('HISTORY_ROLES.map') && portal.includes("n > 0 ? n : 'Planned'"));
check('portal: filtro combina (matches exige role)', portal.includes("role !== 'all' && roleForEntry(e.title) !== role"));
check('portal: Clear filters repõe role', portal.includes("setRole('all');"));
check('portal: badge de função no cartão', portal.includes('HISTORY_ROLE_LABEL[roleForEntry(e.title)!]'));

// Extrai os padrões da fonte e replica roleForEntry.
const patterns = [];
for (const m of lib.matchAll(/role: '([a-z-]+)',\s*\n?\s*designations: \[([^\]]*)\]/g)) {
  patterns.push({ role: m[1], designations: [...m[2].matchAll(/'([^']+)'/g)].map((x) => x[1]) });
}
check('padrões extraídos da fonte (8 papéis com entradas)', patterns.length === 8);
const esc = (d) => d.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function roleForEntry(title) {
  for (const { role, designations } of patterns)
    for (const d of designations)
      if (new RegExp(`(^|[^A-Za-z0-9])${esc(d)}([^0-9]|$)`).test(title)) return role;
  return null;
}

const queue = JSON.parse(read('docs/history-publish-queue-2026-12-19.json'));
const earlier = [
  'Boeing P-26 Peashooter, 1932', 'Curtiss P-36 Hawk, 1935', 'Curtiss P-40 Warhawk, 1938',
  'Lockheed P-80 Shooting Star, 1944', 'North American F-86 Sabre, 1947', 'Grumman F9F Panther, 1947',
];
const prologue = ['Otto Lilienthal and the First Glides — 1891', 'The Wright Flyer — 1903', 'Paris, 1906 — Santos Dumont and the 14-bis', 'Santos Dumont Demoiselle — 1907', 'Louis Blériot — 1909'];
const expected = {
  'P-38': 'interceptor', 'P-51': 'fighter', 'P-47': 'fighter', 'F4U': 'fighter', 'F6F': 'fighter',
  'F8F': 'fighter', 'F-84': 'fighter-bomber', 'F-100': 'fighter-bomber', 'F-101': 'reconnaissance',
  'F-102': 'interceptor', 'F-104': 'interceptor', 'F-105': 'fighter-bomber', 'E.III': 'fighter',
  'Dr.I': 'fighter', 'D.VII': 'fighter', 'F-106': 'interceptor', 'F-4 ': 'multirole', 'F-5 ': 'fighter',
  'F-111': 'strike-bomber', 'A-7': 'attack', 'A-10': 'attack',
};
for (const e of queue) {
  const key = Object.keys(expected).find((k) => e.title.includes(k));
  check(`fila: ${e.title.split(',')[0]} → ${expected[key]}`, roleForEntry(e.title) === expected[key]);
}
for (const t of earlier) check(`anterior: ${t} → fighter`, roleForEntry(t) === 'fighter');
for (const t of prologue) check(`prólogo sem função: ${t}`, roleForEntry(t) === null);
// Subtítulos alternativos dos 6 criados a 19/dez não mudam a função.
check('subtítulo alternativo F-4 mantém multirole', roleForEntry('McDonnell F-4 Phantom II, 1958 — The Rhino') === 'multirole');
check('subtítulo alternativo A-10 mantém attack', roleForEntry('Fairchild Republic A-10 Thunderbolt II, 1972 — The Warthog') === 'attack');
// Contagens honestas sobre as 27 aeronaves classificadas.
const counts = {};
for (const t of [...queue.map((e) => e.title), ...earlier]) {
  const r = roleForEntry(t); if (r) counts[r] = (counts[r] ?? 0) + 1;
}
check('contagens: fighter 15', counts.fighter === 15);
check('contagens: interceptor 4', counts.interceptor === 4);
check('contagens: fighter-bomber 3, attack 2', counts['fighter-bomber'] === 3 && counts.attack === 2);
check('contagens: multirole/strike/recon 1 cada', counts.multirole === 1 && counts['strike-bomber'] === 1 && counts.reconnaissance === 1);
check('contagens: transport/trainer/helicopter 0 nas 32 (Planned até publicar)', !counts.transport && !counts.trainer && !counts.helicopter);
// Lote transporte 19/dez/2026: as 8 designações classificam Transport.
for (const t of [
  'Douglas DC-3, 1935 — X', 'Boeing 707, 1954 — X', 'Boeing 737, 1967 — X',
  'Boeing 747, 1969 — X', 'McDonnell Douglas DC-10, 1970 — X',
  'Airbus A320, 1987 — X', 'ATR 72, 1988 — X', 'Lockheed C-130 Hercules, 1954 — X',
]) check(`transporte: ${t.split(',')[0]} → transport`, roleForEntry(t) === 'transport');
// Colecção Airlines derivada da linha civil no portal.
check('portal: Airlines deriva de line=transport', portal.includes("e.line !== 'transport'") && portal.includes("e.line === 'transport'"));

console.log(failures === 0 ? '\nALL PASS' : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
