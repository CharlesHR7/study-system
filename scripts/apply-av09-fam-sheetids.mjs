// AV-09 (Mission 4) — mechanical FAM -> Compass sheetIds linking, as applied.
// Rule (no thematic guessing): an item is linked ONLY when every ATA
// chapter explicitly stated in its references[].area maps to the SAME
// universal Compass sheet. Chapters with an ambiguous/split house
// precedent (31, 34, 45, 47, 51-57, 71, 75, 76...), items whose
// references name no ATA chapter (A350/B767 use module titles instead),
// and multi-chapter items whose chapters map to different sheets stay
// unlinked (780 of 1,166; counted/listed by module in the register).
// Map provenance: house precedent cross-tab of the M/S/FAA banks
// (dominant sheet per system) + sheet self-declarations (e.g. V07:
// "the listing maps the [electrical] chapter to this sheet alone").
// Application is a TEXT insertion of one `"sheetIds": [...]` line after
// each linked item's `"difficulty"` line, so the diff is insertions only.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const ATA_TO_SHEET = {
  21: "A12", 22: "V05", 23: "V02", 24: "V07", 26: "A13", 27: "A07",
  28: "A11", 29: "A09", 30: "A13", 32: "A10", 35: "A12", 36: "A09",
  72: "P02", 73: "P04", 74: "P05", 77: "P07", 78: "P03", 79: "P06",
  80: "P05",
};

function chaptersOf(area) {
  const out = [];
  const re = /ATA\s*([0-9]+(?:\/[0-9]+)*)/g;
  let m;
  while ((m = re.exec(area ?? "")) !== null)
    for (const p of m[1].split("/")) out.push(parseInt(p, 10));
  return out;
}

let total = 0, linked = 0;
const report = {};
for (const course of readdirSync("data/fam", { withFileTypes: true })
  .filter((d) => d.isDirectory()).map((d) => d.name).sort()) {
  report[course] = {};
  const dir = join("data/fam", course);
  for (const mod of readdirSync(dir).filter((x) => x.startsWith("module-")).sort()) {
    const file = join(dir, mod, "questions.json");
    let raw;
    try { raw = readFileSync(file, "utf8"); } catch { continue; }
    const items = JSON.parse(raw);
    const linkmap = new Map();
    for (const it of items) {
      total++;
      const chapters = new Set();
      for (const r of it.references ?? []) chaptersOf(r.area).forEach((c) => chapters.add(c));
      const sheets = new Set();
      let ok = chapters.size > 0;
      for (const c of chapters) {
        const s = ATA_TO_SHEET[c];
        if (!s) { ok = false; break; }
        sheets.add(s);
      }
      if (ok && sheets.size === 1) { linkmap.set(it.id, [...sheets][0]); linked++; }
    }
    report[course][mod] = { total: items.length, linked: linkmap.size };
    if (linkmap.size === 0) continue;
    for (const [qid, sheet] of linkmap) {
      const pat = new RegExp(`("id":\\s*"${qid.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"[\\s\\S]*?)([ \\t]*)"difficulty":\\s*\\d+,`);
      const m = pat.exec(raw);
      if (!m) throw new Error(`anchor not found: ${file} ${qid}`);
      raw = raw.slice(0, m.index + m[0].length) +
        `\n${m[2]}"sheetIds": ["${sheet}"],` +
        raw.slice(m.index + m[0].length);
    }
    writeFileSync(file, raw);
  }
}
console.log(JSON.stringify({ total, linked, report }, null, 2));
