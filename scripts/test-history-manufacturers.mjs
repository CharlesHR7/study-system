/* Colecção Manufacturers derivada (correcção 19/dez/2026).
   Defeito apanhado pelo dono: o cartão Manufacturers lia "0 entries"
   e esvaziava a linha do tempo, porque contava/filtrava pela
   categoria `manufacturer` — que nenhuma entrada usa. O fabricante
   vive no campo `manufacturer` das entradas de aeronave; a colecção
   deriva daí (deriveManufacturers), sem entradas novas nem
   biografias inventadas. Airlines vazia lê-se "Planned".
   Run from the repo root:  node scripts/test-history-manufacturers.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond) {
  if (cond) console.log(`  ok  ${label}`);
  else { failures++; console.log(`FAIL  ${label}`); }
}
const read = (p) => fs.readFileSync(p, 'utf8');

const lib = read('src/lib/history.ts');
check('lib: deriveManufacturers exportada', lib.includes('export function deriveManufacturers'));
check('lib: deriva do campo manufacturer', lib.includes('cleanManufacturer(e.manufacturer)'));

const portal = read('src/components/history/HistoryTimeline.tsx');
check('portal: cartão Manufacturers usa a derivação', portal.includes("id: 'manufacturers'") && portal.includes('deriveManufacturers(entries).length'));
check('portal: já não conta pela categoria manufacturer', !portal.includes("id: 'manufacturer'"));
check('portal: filtro manufacturers exige campo manufacturer', portal.includes("category === 'manufacturers'") && portal.includes('if (!e.manufacturer) return false;'));
check('portal: vista agrupada por fabricante com âncoras', portal.includes('history-manufacturer-') && portal.includes('manufacturerGroups.map'));
check('portal: colecção vazia lê-se Planned, nunca 0 entries', portal.includes("d.count === 0 ? 'Planned'") && !portal.includes("{d.count} {d.count === 1 ? 'entry' : 'entries'}"));
check('portal: Airlines planeada sem inventar companhias', portal.includes('The Airlines collection is planned'));

// Lógica pura replicada sobre a fila real publicada a 19/dez/2026
// (21 entradas USA/Germany): os fabricantes têm de sair dos dados.
const queue = JSON.parse(read('docs/history-publish-queue-2026-12-19.json'));
const ALIASES = { 'McDonnell Aircraft': 'McDonnell', 'McDonnell Douglas': 'McDonnell', 'Ling-Temco-Vought (LTV)': 'LTV' };
const byName = new Map();
for (const e of queue) {
  const raw = String(e.manufacturer ?? '').trim();
  const name = ALIASES[raw] ?? raw;
  if (!name) continue;
  byName.set(name, [...(byName.get(name) ?? []), e]);
}
const names = [...byName.keys()];
check('dados reais: 21 entradas, todas com fabricante', queue.length === 21 && [...byName.values()].flat().length === 21);
check('dados reais: fabricantes esperados presentes',
  ['Lockheed', 'North American', 'Republic', 'Vought', 'Grumman', 'McDonnell', 'Convair', 'Fokker', 'Northrop', 'General Dynamics', 'LTV', 'Fairchild Republic']
    .every((n) => names.includes(n)));
check('dados reais: Fokker 3, Republic 3, McDonnell 2 (alias fundido)', byName.get('Fokker').length === 3 && byName.get('Republic').length === 3 && byName.get('McDonnell').length === 2);
check('dados reais: nenhum fabricante inventado fora dos dados', names.length === 12);

console.log(failures === 0 ? '\nAll checks passed.' : `\n${failures} check(s) FAILED.`);
process.exit(failures === 0 ? 0 : 1);
