// scripts/build-easa-stitching.mjs
//
// Hangar 101 stitching F0 (data) — EASA acts.
// Design source: auditoria/costura-curso-folhas-2026-12-23.md §2.8 (subject→sheet
// table, extracted from the D-EASA01 crosswalk) and §3.3 (EASA route).
//
// What it does:
//   1. Derives `sheetIds` for every EASA question from topicPath[0].code
//      (Part-66 subject code) via the §2.8 table and writes them back into
//      data/easa-{a,b1,b2,b3}/m*/**.json (metadata.json excluded), preserving
//      each file's existing JSON formatting. Questions whose subject is not
//      in the table get NO sheetIds field (never an empty array).
//   2. Emits src/lib/stitching/easaModuleSheets.ts (EASA_MODULE_SHEETS):
//      per `${licenceId}:${moduleId}`, the linked sheets with the number of
//      questions in that track+module whose derived sheetIds include them.
//      Owner decision D6: R-FAA03 is linked to EASA — every track's m14 list
//      contains it (count 0 when the track has no derived 14.1(b) questions).
//   3. Prints a coverage report, including every subject with NO mapping.
//
// Idempotent: re-running produces no further changes.
//
// Table notes (transcription choices from §2.8, kept visible on purpose):
//   - Module-whole arrows in §2.8 are encoded as module fallbacks:
//     M1→C01, M2→C01 ("metade física"), M3→C10, M5→V04, M8→C13, M9→C14,
//     M10→R-EASA01, M16→P01 (plus per-subject additions), M17→P08.
//   - Where §2.8 lists a subject range plus a specific sheet for one subject
//     in the range (15.3, 16.4…), the entry carries both sheets.
//   - "Parcial" sheets are included ONLY when they are the subject's sole
//     mapping (2.2.1→C13, 4.3→V05, 6.10→C04, 7.1→C11/C16, 14.1(b)→R-FAA03,
//     14.1(d)→R-EASA02). Partial extras next to a primary sheet are NOT
//     encoded (13.4(b) +D-FAA05 is TAWS-only; 13.8 +V06/D-FAA06 and
//     13.20 +D-FAA07 are partials that cannot be resolved per question).
//   - 11.17 is a declared corpus gap in §2.8 — intentionally unmapped.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TRACKS = ['easa-a', 'easa-b1', 'easa-b2', 'easa-b3'];

// ---------------------------------------------------------------------------
// §2.8 subject → sheet table. Keys: "module.subject[.third][(suffix)]".
// Lookup order (first hit wins): full code → code without trailing suffix →
// subject with 2nd-component suffix → plain subject → module fallback.
// ---------------------------------------------------------------------------
const SUBJECT_SHEETS = {
  // M2 Physics — 2.2.1 esforços → C13 (sole mapping for that point)
  '2.2.1': ['C13'],
  // M4 Electronic Fundamentals
  '4.1': ['C10', 'V04'],
  '4.3': ['V05'], // servomecanismos — sole mapping
  // M5 Digital Techniques / EIS — 5.1 also V01 (module fallback V04 below)
  '5.1': ['V04', 'V01'],
  // M6 Materials and Hardware
  '6.1': ['C03'],
  '6.2': ['C03'],
  '6.3.1': ['A04'],
  '6.3.2': ['A03'],
  '6.3.3': ['A03'],
  '6.4': ['C06'],
  '6.5': ['C04'], // 6.5.3 Wire Locking = EASA showcase pair
  '6.5.4': ['A02'],
  '6.6': ['C05'],
  '6.10': ['C04'], // sole mapping
  '6.11': ['V07'],
  // M7 Maintenance Practices
  '7.1': ['C11', 'C16'], // sole mapping
  '7.2': ['C08'],
  '7.3': ['C08'],
  '7.5': ['C02'],
  '7.7': ['V07'],
  '7.8': ['A02'],
  '7.9': ['C05'],
  '7.14.1': ['A02'],
  '7.14.2': ['A04'],
  '7.16': ['C09'],
  '7.17': ['C11'],
  '7.18': ['C07'],
  '7.20': ['C12'],
  '7.21': ['C12'],
  // M11 Aeroplane (B1) — 11.17 deliberately absent (declared gap)
  '11.2': ['A01'],
  '11.4': ['A12'],
  '11.5': ['V01'],
  '11.6': ['V07', 'C10'],
  '11.8': ['A13'],
  '11.9': ['A07'],
  '11.10': ['A11'],
  '11.11': ['A09'],
  '11.12': ['A13'],
  '11.13': ['A10'],
  // M12 Helicopter
  '12.1': ['A08'],
  '12.2': ['A08'],
  '12.3': ['A08'],
  '12.6': ['A12'],
  '12.7': ['V01', 'V02', 'V05'],
  '12.10': ['A13'],
  '12.11': ['A11'],
  '12.12': ['A09'],
  '12.13': ['A13'],
  '12.14': ['A10'],
  // M13 Avionics (B2)
  '13.3': ['V05'],
  '13.4(a)': ['V02'],
  '13.4(b)': ['V03'],
  '13.5': ['V07'],
  '13.7': ['A07'],
  '13.8': ['V01'],
  '13.11': ['A12'],
  '13.12': ['A13'],
  '13.13': ['A11'],
  '13.14': ['A09'],
  '13.16': ['A10'],
  '13.20': ['V04'],
  // M14 Propulsion (B2) — 14.1 is suffix-aware
  '14.1(a)': ['P02'],
  '14.1(b)': ['R-FAA03'],
  '14.1(c)': ['P01'],
  '14.1(d)': ['R-EASA02'],
  '14.2': ['P07'],
  '14.3': ['P08'],
  '14.4': ['P05'],
  // M15 Gas Turbine Engine — P02 covers 15.1–15.7; specifics add/replace
  '15.1': ['P02'],
  '15.2': ['P02'],
  '15.3': ['P02', 'P03'],
  '15.4': ['P02'],
  '15.5': ['P02'],
  '15.6': ['P02'],
  '15.7': ['P02'],
  '15.9': ['P06'],
  '15.10': ['P06'],
  '15.11': ['P04'],
  '15.12': ['P03'],
  '15.13': ['P05'],
  '15.14': ['P07'],
  '15.19': ['P09'],
  '15.20': ['P10'],
  '15.21': ['P09'],
  '15.22': ['P09'],
  // M16 Piston Engine — P01 module-wide (fallback below) plus specifics
  '16.4': ['P01', 'P04'],
  '16.5': ['P01', 'P04'],
  '16.7': ['P01', 'P05'],
  '16.8': ['P01', 'P03'],
  '16.9': ['P01', 'P03'],
  '16.10': ['P01', 'P06'],
  '16.11': ['P01', 'P06'],
  '16.12': ['P01', 'P07'],
  '16.13': ['P01', 'P09'],
  '16.14': ['P01', 'P09'],
  '16.15': ['P01', 'P09'],
};

// Module-whole mappings (§2.8 arrows): module number → sheets.
const MODULE_FALLBACK = {
  1: ['C01'],
  2: ['C01'],
  3: ['C10'],
  5: ['V04'],
  8: ['C13'],
  9: ['C14'],
  10: ['R-EASA01'],
  16: ['P01'],
  17: ['P08'],
};

// ---------------------------------------------------------------------------
// Code parsing / derivation
// ---------------------------------------------------------------------------
function parseCode(code) {
  const m = /^(\d+)\.(\d+)(\([a-z]\))?(?:\.(\d+)(\([a-z]\))?)?$/.exec(String(code).trim());
  if (!m) return null;
  const [, mod, subj, suf2, third, suf3] = m;
  const subjectBase = `${mod}.${subj}`;
  const subjectKey = `${subjectBase}${suf2 || ''}`; // e.g. "14.1(b)", "6.5"
  const candidates = [];
  candidates.push(third ? `${subjectBase}.${third}${suf3 || ''}` : subjectKey);
  if (third && suf3) candidates.push(`${subjectBase}.${third}`);
  if (third && suf2) candidates.push(subjectKey);
  candidates.push(subjectKey);
  candidates.push(subjectBase);
  return {
    module: Number(mod),
    subjectKey,
    candidates: [...new Set(candidates)],
  };
}

function deriveSheetIds(code) {
  const parsed = parseCode(code);
  if (!parsed) return { sheetIds: null, parsed: null };
  for (const key of parsed.candidates) {
    if (Object.hasOwn(SUBJECT_SHEETS, key)) return { sheetIds: SUBJECT_SHEETS[key], parsed };
  }
  if (Object.hasOwn(MODULE_FALLBACK, parsed.module)) {
    return { sheetIds: MODULE_FALLBACK[parsed.module], parsed };
  }
  return { sheetIds: null, parsed };
}

// ---------------------------------------------------------------------------
// Formatting preservation: find the indent that round-trips the file exactly.
// ---------------------------------------------------------------------------
function detectFormat(raw, data) {
  const nl = raw.endsWith('\n');
  for (const indent of [2, 1, 4, '\t']) {
    if (JSON.stringify(data, null, indent) + (nl ? '\n' : '') === raw) {
      return { indent, nl };
    }
  }
  // Fallback: first indented line's leading whitespace.
  const m = /\n([ \t]+)\S/.exec(raw);
  return { indent: m ? m[1] : 2, nl };
}

// ---------------------------------------------------------------------------
// Load sheet titles (PT = `title`, EN = `en`) and validate the table.
// ---------------------------------------------------------------------------
const metaPath = path.join(ROOT, 'src/lib/studySheets/sheets-meta.json');
const sheetsMeta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
const titleById = new Map(sheetsMeta.map((s) => [s.id, { pt: s.title, en: s.en }]));
for (const [where, sheets] of [
  ...Object.entries(SUBJECT_SHEETS),
  ...Object.entries(MODULE_FALLBACK).map(([k, v]) => [`module ${k}`, v]),
]) {
  for (const id of sheets) {
    if (!titleById.has(id)) throw new Error(`Table references unknown sheet ${id} (at ${where})`);
  }
}

// ---------------------------------------------------------------------------
// Walk the EASA question files, derive, write back, accumulate stats.
// ---------------------------------------------------------------------------
const report = {
  filesModified: 0,
  filesSeen: 0,
  tracks: new Map(), // licenceId -> { total, withIds, modules: Map }
  unmapped: new Map(), // subjectKey -> { count, codes: Set }
  deckSheets: new Map(), // `${licenceId}:${moduleId}` -> Map sheetId -> count
};

function bump(map, key, delta = 1) {
  map.set(key, (map.get(key) || 0) + delta);
}

for (const licenceId of TRACKS) {
  const trackDir = path.join(ROOT, 'data', licenceId);
  const tStats = { total: 0, withIds: 0, modules: new Map() };
  report.tracks.set(licenceId, tStats);

  const moduleDirs = fs
    .readdirSync(trackDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^m\d+$/.test(d.name))
    .map((d) => d.name)
    .sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));

  for (const moduleId of moduleDirs) {
    const dir = path.join(trackDir, moduleId);
    const mStats = { total: 0, withIds: 0 };
    tStats.modules.set(moduleId, mStats);
    const deckKey = `${licenceId}:${moduleId}`;
    if (!report.deckSheets.has(deckKey)) report.deckSheets.set(deckKey, new Map());
    const deckCounts = report.deckSheets.get(deckKey);

    const files = fs
      .readdirSync(dir, { withFileTypes: true })
      .filter((d) => d.isFile() && d.name.endsWith('.json') && d.name !== 'metadata.json')
      .map((d) => d.name)
      .sort();

    for (const file of files) {
      const filePath = path.join(dir, file);
      report.filesSeen++;
      const raw = fs.readFileSync(filePath, 'utf8');
      const questions = JSON.parse(raw);
      if (!Array.isArray(questions)) throw new Error(`Not a question array: ${filePath}`);
      const fmt = detectFormat(raw, questions);
      let changed = false;

      for (const q of questions) {
        tStats.total++;
        mStats.total++;
        const code = q.topicPath && q.topicPath[0] ? q.topicPath[0].code : null;
        const { sheetIds, parsed } = code ? deriveSheetIds(code) : { sheetIds: null, parsed: null };

        if (sheetIds && sheetIds.length > 0) {
          tStats.withIds++;
          mStats.withIds++;
          for (const id of sheetIds) bump(deckCounts, id);
          const current = Array.isArray(q.sheetIds) ? q.sheetIds : null;
          const equal =
            current && current.length === sheetIds.length && current.every((v, i) => v === sheetIds[i]);
          if (!equal) {
            q.sheetIds = [...sheetIds]; // new key lands at the end of the object
            changed = true;
          }
        } else {
          const key = parsed ? parsed.subjectKey : '(no topicPath code)';
          if (!report.unmapped.has(key)) report.unmapped.set(key, { count: 0, codes: new Set() });
          const u = report.unmapped.get(key);
          u.count++;
          if (code) u.codes.add(code);
          if ('sheetIds' in q) {
            delete q.sheetIds;
            changed = true;
          }
        }
      }

      if (changed) {
        fs.writeFileSync(filePath, JSON.stringify(questions, null, fmt.indent) + (fmt.nl ? '\n' : ''));
        report.filesModified++;
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Emit src/lib/stitching/easaModuleSheets.ts
// ---------------------------------------------------------------------------
// D6: R-FAA03 must appear in every track's m14 list.
for (const licenceId of TRACKS) {
  const key = `${licenceId}:m14`;
  if (!report.deckSheets.has(key)) report.deckSheets.set(key, new Map());
  const counts = report.deckSheets.get(key);
  if (!counts.has('R-FAA03')) counts.set('R-FAA03', 0);
}

const deckKeys = [...report.deckSheets.keys()]
  .filter((k) => report.deckSheets.get(k).size > 0)
  .sort((a, b) => {
    const [ta, ma] = a.split(':');
    const [tb, mb] = b.split(':');
    return TRACKS.indexOf(ta) - TRACKS.indexOf(tb) || Number(ma.slice(1)) - Number(mb.slice(1));
  });

const lines = [];
lines.push('// GENERATED by scripts/build-easa-stitching.mjs — do not edit.');
lines.push('//');
lines.push('// EASA deck → study sheets, derived from the Part-66 subject→sheet table');
lines.push('// in auditoria/costura-curso-folhas-2026-12-23.md §2.8 (D-EASA01 crosswalk).');
lines.push('// count = number of questions in that track+module whose derived sheetIds');
lines.push('// include the sheet. R-FAA03 is linked to every track\u2019s m14 by owner');
lines.push('// decision D6 (count 0 where the track has no derived 14.1(b) questions).');
lines.push('');
lines.push(
  'export const EASA_MODULE_SHEETS: Record<string, { sheetId: string; titlePt: string; titleEn: string; count: number }[]> = {',
);
for (const key of deckKeys) {
  const entries = [...report.deckSheets.get(key).entries()]
    .map(([sheetId, count]) => ({ sheetId, count, ...titleById.get(sheetId) }))
    .sort((a, b) => b.count - a.count || a.sheetId.localeCompare(b.sheetId));
  lines.push(`  ${JSON.stringify(key)}: [`);
  for (const e of entries) {
    lines.push(
      `    { sheetId: ${JSON.stringify(e.sheetId)}, titlePt: ${JSON.stringify(e.pt)}, titleEn: ${JSON.stringify(e.en)}, count: ${e.count} },`,
    );
  }
  lines.push('  ],');
}
lines.push('};');
lines.push('');

const outDir = path.join(ROOT, 'src/lib/stitching');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, 'easaModuleSheets.ts');
const outContent = lines.join('\n');
const prev = fs.existsSync(outPath) ? fs.readFileSync(outPath, 'utf8') : null;
if (prev !== outContent) fs.writeFileSync(outPath, outContent);

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------
const pct = (a, b) => (b === 0 ? '—' : `${((100 * a) / b).toFixed(1)}%`);
console.log('=== EASA stitching F0 — build report ===');
console.log(`Question files seen: ${report.filesSeen} · modified: ${report.filesModified}`);
let gTotal = 0;
let gWith = 0;
for (const licenceId of TRACKS) {
  const t = report.tracks.get(licenceId);
  gTotal += t.total;
  gWith += t.withIds;
  console.log(`\n${licenceId}: ${t.total} questions · ${t.withIds} with sheetIds · ${pct(t.withIds, t.total)}`);
  for (const [moduleId, m] of t.modules) {
    console.log(`  ${moduleId.padEnd(4)} ${String(m.total).padStart(5)} total · ${String(m.withIds).padStart(5)} with sheetIds · ${pct(m.withIds, m.total)}`);
  }
}
console.log(`\nTOTAL: ${gTotal} questions · ${gWith} with sheetIds · ${pct(gWith, gTotal)}`);
console.log(`\nSubjects with NO mapping (${report.unmapped.size}):`);
for (const [key, u] of [...report.unmapped.entries()].sort((a, b) => b[1].count - a[1].count)) {
  console.log(`  ${key.padEnd(12)} ${String(u.count).padStart(5)} questions · codes: ${[...u.codes].sort().join(', ')}`);
}
console.log(`\nWrote: ${path.relative(ROOT, outPath)}${prev === outContent ? ' (unchanged)' : ''}`);
