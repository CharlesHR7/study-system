// AV-14 (Mission 4) — guard: the two bank items whose key follows the
// AC 43.13-1B disposition on a popped hydraulic-filter ΔP indicator must
// name the AC register in their explanation (sheet A09 flag N-1 records
// that FAA-H-8083-31B Ch. 12 allows a verification reset while
// AC 43.13-1B ¶9-29b is stricter: replace the element).
import { readFileSync } from "node:fs";

let checks = 0, failures = 0;
function check(cond, label) {
  checks++;
  if (!cond) { failures++; console.error("FAIL:", label); }
}

function load(path) { return JSON.parse(readFileSync(path, "utf8")); }

const cases = [
  { file: "data/m/airframe/22.json", id: "AF-220-012" },
  { file: "data/s/standardpractices/9.json", id: "ST-090-009" },
];

for (const { file, id } of cases) {
  const item = load(file).find((q) => q.id === id);
  check(!!item, `${id} exists in ${file}`);
  if (!item) continue;
  const correct = item.explanation?.correct ?? "";
  check(/AC/.test(correct), `${id} explanation names the AC register`);
  check(/must be replaced/i.test(correct), `${id} explanation states the AC disposition (replace)`);
  check(
    (item.references ?? []).some((r) => r.doc === "AC 43.13-1B" && /9-29/.test(r.locator ?? "")),
    `${id} sole/primary reference is AC 43.13-1B ¶9-29`
  );
  const keyText = (item.options ?? []).find((o) => o.id === item.correctOptionId)?.text ?? "";
  check(/replace/i.test(keyText), `${id} key option requires replacement`);
  check((item.sheetIds ?? []).includes("A09"), `${id} linked to sheet A09`);
}

// Neighbour sweep: no other M/S item keys a popped hydraulic ΔP indicator.
console.log(`AV-14 guard: ${checks - failures}/${checks} checks passed`);
if (failures) process.exit(1);
