// scripts/sync-compass-sheets.mjs
//
// Syncs the produced Compass sheets (the production markdown files, which
// remain the SOURCE OF TRUTH in compass-qualidade/producao/) into the app:
//   1. copies each sheet byte-identically to data/compass-sheets/<file>.md
//      (the server loader reads them from disk at runtime, the same pattern
//      as the question banks and the FAM lessons), and
//   2. regenerates src/lib/compassSheetsIndex.ts (metadata only: id, file,
//      title, layer, group, agency — parsed from each sheet's H1).
//
// The sheet list below is the authoritative produced set: the v2 listing
// (estado-compass.md, production closed 1 Dec 2026 at 73/73) plus the
// R-EASA02 extension and the D-FAA05/06/07 avionics depth wave of
// 2 Dec 2026 (77 sheets total). The four EASA sheets (D-EASA01,
// D-EASA02, R-EASA01, R-EASA02) were held out of the first batch while
// blocked on the Part-66 Appendix I import; the owner unblocked and
// approved their integration as a mini-batch on 1 Dec 2026. The three
// avionics depth sheets (D-FAA05 GPWS/TAWS, D-FAA06 flight recorders,
// D-FAA07 MIL-STD-1553B) are Layer-2 extensions beyond the v2 listing,
// produced from imported official sources and integrated on 2 Dec 2026
// with the owner's approval.
//
// Usage:
//   node scripts/sync-compass-sheets.mjs [sourceDir]
//   (default sourceDir: ../compass-qualidade/producao)

import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const repoRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceDir = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.join(repoRoot, '..', 'compass-qualidade', 'producao');
const dataDir = path.join(repoRoot, 'data', 'compass-sheets');
const indexFile = path.join(repoRoot, 'src', 'lib', 'compassSheetsIndex.ts');

// id -> [layer, group, agency]
const SHEETS = {
  // Layer 1 — Universal Technical Core (44)
  C01: [1, 'general', 'ALL'], C02: [1, 'general', 'ALL'], C03: [1, 'general', 'ALL'],
  C04: [1, 'general', 'ALL'], C05: [1, 'general', 'ALL'], C06: [1, 'general', 'ALL'],
  C07: [1, 'general', 'ALL'], C08: [1, 'general', 'ALL'], C09: [1, 'general', 'ALL'],
  C10: [1, 'general', 'ALL'], C11: [1, 'general', 'ALL'], C12: [1, 'general', 'ALL'],
  C13: [1, 'general', 'ALL'], C14: [1, 'general', 'ALL'],
  // C15 (Dangerous Goods) — extensão de 6/dez/2026 (K-18): a ficha de
  // referência do curso Dangerous Goods One, no papel que a C14 tem
  // para o Human Factors One. Fora da listagem v2 (a casa cresceu).
  C15: [1, 'general', 'ALL'],
  // C16 (Chemical Safety) — extensão de 6/dez/2026 (K-19): a ficha de
  // referência do curso Chemical Safety One, no papel que a C14 tem
  // para o Human Factors One. Fora da listagem v2 (a casa cresceu).
  C16: [1, 'general', 'ALL'],
  A01: [1, 'airframe', 'ALL'], A02: [1, 'airframe', 'ALL'], A03: [1, 'airframe', 'ALL'],
  A04: [1, 'airframe', 'ALL'], A05: [1, 'airframe', 'ALL'], A06: [1, 'airframe', 'ALL'],
  A07: [1, 'airframe', 'ALL'], A08: [1, 'airframe', 'ALL'], A09: [1, 'airframe', 'ALL'],
  A10: [1, 'airframe', 'ALL'], A11: [1, 'airframe', 'ALL'], A12: [1, 'airframe', 'ALL'],
  A13: [1, 'airframe', 'ALL'],
  P01: [1, 'powerplant', 'ALL'], P02: [1, 'powerplant', 'ALL'], P03: [1, 'powerplant', 'ALL'],
  P04: [1, 'powerplant', 'ALL'], P05: [1, 'powerplant', 'ALL'], P06: [1, 'powerplant', 'ALL'],
  P07: [1, 'powerplant', 'ALL'], P08: [1, 'powerplant', 'ALL'], P09: [1, 'powerplant', 'ALL'],
  P10: [1, 'powerplant', 'ALL'],
  V01: [1, 'avionics', 'ALL'], V02: [1, 'avionics', 'ALL'], V03: [1, 'avionics', 'ALL'],
  V04: [1, 'avionics', 'ALL'], V05: [1, 'avionics', 'ALL'], V06: [1, 'avionics', 'ALL'],
  V07: [1, 'avionics', 'ALL'],
  // Layer 2 — Technical depth extensions (7)
  'D-TC02': [2, 'extensions', 'TC'], 'D-TC03': [2, 'extensions', 'TC'],
  'D-FAA04': [2, 'extensions', 'FAA'], 'D-ANAC02': [2, 'extensions', 'ANAC'],
  'D-FAA05': [2, 'extensions', 'FAA'], 'D-FAA06': [2, 'extensions', 'FAA'],
  'D-FAA07': [2, 'extensions', 'FAA'],
  // Layer 3 — Assessment maps & deltas (10)
  'D-TC01': [3, 'maps', 'TC'], 'D-TC04': [3, 'maps', 'TC'],
  'D-FAA01': [3, 'maps', 'FAA'], 'D-FAA02': [3, 'maps', 'FAA'], 'D-FAA03': [3, 'maps', 'FAA'],
  'D-ANAC01': [3, 'maps', 'ANAC'], 'D-ANAC03': [3, 'maps', 'ANAC'], 'D-ANAC04': [3, 'maps', 'ANAC'],
  'D-EASA01': [3, 'maps', 'EASA'], 'D-EASA02': [3, 'maps', 'EASA'],
  // Layer 4 — Regulation & agency-only (15 listing + R-EASA02 extension)
  'R-TC01': [4, 'regulation', 'TC'], 'R-TC02': [4, 'regulation', 'TC'],
  'R-TC03': [4, 'regulation', 'TC'], 'R-TC04': [4, 'regulation', 'TC'],
  'R-TC05': [4, 'regulation', 'TC'], 'R-TC06': [4, 'regulation', 'TC'],
  'R-FAA01': [4, 'regulation', 'FAA'], 'R-FAA02': [4, 'regulation', 'FAA'],
  'R-FAA03': [4, 'regulation', 'FAA'], 'R-FAA04': [4, 'regulation', 'FAA'],
  'R-FAA05': [4, 'regulation', 'FAA'],
  'R-ANAC01': [4, 'regulation', 'ANAC'], 'R-ANAC02': [4, 'regulation', 'ANAC'],
  'R-ANAC03': [4, 'regulation', 'ANAC'],
  'R-EASA01': [4, 'regulation', 'EASA'], 'R-EASA02': [4, 'regulation', 'EASA'],
};

const GROUP_ORDER = { general: 0, airframe: 1, powerplant: 2, avionics: 3, extensions: 0, maps: 0, regulation: 0 };
const AGENCY_ORDER = { ALL: 0, TC: 1, FAA: 2, ANAC: 3, EASA: 4 };

function idSortKey(id) {
  const m = id.match(/^(?:([A-Z])-)?([A-Z]+)(\d+)$/);
  if (!m) return [id, 0];
  return [`${m[1] ? m[1] + '-' : ''}${m[2]}`, parseInt(m[3], 10)];
}

const md5 = (buf) => crypto.createHash('md5').update(buf).digest('hex');

function main() {
  if (!fs.existsSync(sourceDir)) {
    console.error(`Source dir not found: ${sourceDir}`);
    process.exit(1);
  }
  fs.mkdirSync(dataDir, { recursive: true });

  // Discover the sheet files in the source dir by their ID prefix.
  const sourceFiles = fs.readdirSync(sourceDir).filter((f) => f.endsWith('.md'));
  const byId = new Map();
  for (const f of sourceFiles) {
    const m = f.match(/^((?:[A-Z]-)?[A-Z]+\d+)-/);
    if (m && SHEETS[m[1]] && !f.startsWith('aplicacao-') && !f.startsWith('confronto-')) {
      if (byId.has(m[1])) throw new Error(`Duplicate file for ${m[1]}: ${f}`);
      byId.set(m[1], f);
    }
  }

  const entries = [];
  for (const [id, [layer, group, agency]] of Object.entries(SHEETS)) {
    const file = byId.get(id);
    if (!file) throw new Error(`Sheet ${id}: no production file found in ${sourceDir}`);
    const src = fs.readFileSync(path.join(sourceDir, file));
    const dst = path.join(dataDir, file);
    fs.writeFileSync(dst, src);
    const back = fs.readFileSync(dst);
    if (md5(src) !== md5(back)) throw new Error(`Sheet ${id}: copy is not byte-identical`);

    const text = src.toString('utf-8');
    const h1 = text.split('\n').find((l) => l.startsWith('# '));
    if (!h1) throw new Error(`Sheet ${id}: no H1`);
    const title = h1.replace(/^#\s+/, '').replace(new RegExp(`^${id.replace('-', '\\-')}\\s+—\\s+`), '').trim();
    entries.push({ id, slug: id.toLowerCase(), file, title, layer, group, agency });
  }

  entries.sort((a, b) => {
    if (a.layer !== b.layer) return a.layer - b.layer;
    const g = GROUP_ORDER[a.group] - GROUP_ORDER[b.group];
    if (g) return g;
    const ag = AGENCY_ORDER[a.agency] - AGENCY_ORDER[b.agency];
    if (ag) return ag;
    const [pa, na] = idSortKey(a.id);
    const [pb, nb] = idSortKey(b.id);
    return pa === pb ? na - nb : pa < pb ? -1 : 1;
  });

  const out = `// GENERATED by scripts/sync-compass-sheets.mjs — do not edit by hand.
// Metadata for the 77 produced Compass sheets (v2 listing closed
// 1 Dec 2026 at 73/73, plus the R-EASA02 extension; the four EASA sheets
// joined in the mini-batch of 1 Dec 2026 after the Part-66 Appendix I
// import unblocked them; the D-FAA05/06/07 avionics depth sheets joined
// on 2 Dec 2026). Sheet bodies live as
// byte-identical copies of the production markdown in data/compass-sheets/
// and are read from disk on the server (src/lib/compassSheets.server.ts).

export type CompassSheetMeta = {
  id: string;
  slug: string;
  file: string;
  title: string;
  layer: 1 | 2 | 3 | 4;
  group: 'general' | 'airframe' | 'powerplant' | 'avionics' | 'extensions' | 'maps' | 'regulation';
  agency: 'ALL' | 'TC' | 'FAA' | 'ANAC' | 'EASA';
};

export const COMPASS_SHEETS: CompassSheetMeta[] = ${JSON.stringify(entries, null, 2)};

export function compassSheetMeta(idOrSlug: string | null | undefined): CompassSheetMeta | null {
  if (!idOrSlug) return null;
  const wanted = idOrSlug.toLowerCase();
  return COMPASS_SHEETS.find((s) => s.slug === wanted || s.id.toLowerCase() === wanted) ?? null;
}
`;
  fs.writeFileSync(indexFile, out);
  console.log(`Synced ${entries.length} sheets -> ${path.relative(repoRoot, dataDir)}/ and regenerated ${path.relative(repoRoot, indexFile)}`);
  const perLayer = [1, 2, 3, 4].map((l) => `L${l}=${entries.filter((e) => e.layer === l).length}`).join(' ');
  console.log(`Per layer: ${perLayer}`);
}

main();
