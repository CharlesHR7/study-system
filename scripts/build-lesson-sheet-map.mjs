#!/usr/bin/env node
/**
 * build-lesson-sheet-map.mjs — Stitching F0 (data), Deliverable 1.
 *
 * Generates src/lib/stitching/lessonSheetMap.ts from the pair tables of the
 * design doc `auditoria/costura-curso-folhas-2026-12-23.md`:
 *   §2.1–§2.4  TC courses (tcm1, tce1, str1, reg1)
 *   §2.6       FAA courses (faag1, faaa1, faap1)
 *   §2.7       ANAC courses (ancbas1, anccel1, ancgmp1, ancavi1)
 *   §2.8       EASA subject map (Part-66 subject granularity)
 *   §2.9       Training annex (dgr1, cs1, ewis1, insp1, fts1, wops1)
 * Excluded by design: hf1 (D5 — demo stays out of the chain) and bal1
 * (§2.5 pairs are F4 work, not F0).
 *
 * Expansion: pairs stated per-module are expanded to every lesson of the
 * module using data/fam/<course>/metadata.json. Non-lesson entries
 * ("Licence bridge", "Certificate bridge", "Exam traps", "Module N Glossary
 * (entry layer)") never receive a pair. Welcome lessons 0.1/0.2 receive no
 * pair anywhere (§2 preamble: boas-vindas sem par) — module-0 pairs stated
 * at module level in §2.6/§2.7 are therefore applied to 0.3/0.4 only, as
 * §2.1–§2.4 state explicitly.
 *
 * Validation (fails loudly): every referenced course/module/topicCode must
 * exist in that course's metadata; every sheet id must exist in
 * src/lib/studySheets/sheets.json; max 3 sheets per lesson, primary first.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FAM = join(ROOT, 'data', 'fam');
const OUT = join(ROOT, 'src', 'lib', 'stitching', 'lessonSheetMap.ts');

// ---------------------------------------------------------------- metadata
/** course -> Map<topicCode, { moduleId, moduleNum }> */
const courseIndex = new Map();
function loadCourse(course) {
  if (courseIndex.has(course)) return courseIndex.get(course);
  const meta = JSON.parse(readFileSync(join(FAM, course, 'metadata.json'), 'utf8'));
  const idx = new Map();
  for (const mod of meta.modules) {
    const moduleId = String(mod.num).padStart(2, '0');
    // Fallback codes from the lessons file headings (dgr1 metadata lesson
    // titles carry no "Lesson N.M —" prefix; its lessons.md headings do).
    let headingCodes = null;
    // Non-lesson entries ("Licence bridge", "Certificate bridge", "Exam
    // traps", "Module N Glossary (entry layer)") get NO pair and no code.
    // dgr1 is the exception: no title in the course carries the "Lesson N.M"
    // prefix, so every entry is a lesson and codes come from lessons.md.
    const anyPrefixed = mod.lessons.some((t) => /^Lesson \d+\.\d+\b/.test(t));
    mod.lessons.forEach((title, i) => {
      const m = /^Lesson (\d+\.\d+)\b/.exec(title);
      if (!m && anyPrefixed) return; // non-lesson entry — skip
      let code = m ? m[1] : null;
      if (!code) {
        if (!headingCodes) {
          const md = readFileSync(join(FAM, course, mod.lessonsFile), 'utf8');
          headingCodes = [...md.matchAll(/^## Lesson (\d+\.\d+)\b/gm)].map((x) => x[1]);
        }
        code = headingCodes[i] ?? null;
      }
      if (!code) throw new Error(`${course} module ${mod.num}: cannot derive topicCode for lesson "${title}"`);
      if (!code.startsWith(`${mod.num}.`)) throw new Error(`${course}: topicCode ${code} does not belong to module ${mod.num}`);
      if (idx.has(code)) throw new Error(`${course}: duplicate topicCode ${code}`);
      idx.set(code, { moduleId, moduleNum: mod.num });
    });
  }
  courseIndex.set(course, idx);
  return idx;
}
function lessonsOfModule(course, moduleNum) {
  const idx = loadCourse(course);
  return [...idx.entries()].filter(([, v]) => v.moduleNum === moduleNum).map(([code]) => code);
}

// ---------------------------------------------------------------- pair DSL
/** pairs: Map<`${course}:${topicCode}`, string[]> */
const pairs = new Map();
function les(course, topics, sheets) {
  for (const t of topics) pairs.set(`${course}:${t}`, [...sheets]);
}
function mod(course, moduleNum, sheets) {
  les(course, lessonsOfModule(course, moduleNum), sheets);
}
/** Module 0 reference pair: welcome lessons 0.1/0.2 never pair (§2 preamble). */
function m0(course, sheets) {
  les(course, ['0.3', '0.4'], sheets);
}

// ---------------------------------------------------------------- §2.1 tcm1
m0('tcm1', ['D-TC01']);
mod('tcm1', 1, ['C01']); les('tcm1', ['1.4'], ['C01', 'C13']);
mod('tcm1', 2, ['C10']);
les('tcm1', ['3.1'], ['C04']); les('tcm1', ['3.2'], ['C04', 'A02']); les('tcm1', ['3.3', '3.4'], ['C08']);
les('tcm1', ['4.1', '4.2'], ['C02']); les('tcm1', ['4.3', '4.4'], ['C09']);
les('tcm1', ['5.1'], ['C06', 'C03']); les('tcm1', ['5.2'], ['C06']); les('tcm1', ['5.3'], ['C07']); les('tcm1', ['5.4'], ['C11']);
les('tcm1', ['6.1'], ['A02']); les('tcm1', ['6.2'], ['A05', 'A03', 'A04']); les('tcm1', ['6.3'], ['A03', 'A06']); les('tcm1', ['6.4'], ['C14']);
les('tcm1', ['7.1', '7.2'], ['C13']); les('tcm1', ['7.3', '7.4'], ['A01']);
les('tcm1', ['8.1', '8.2'], ['A07']); les('tcm1', ['8.3', '8.4'], ['A08', 'D-TC04']);
les('tcm1', ['9.1'], ['A01', 'A02']); les('tcm1', ['9.2'], ['A04', 'A03']); les('tcm1', ['9.3'], ['A03']); les('tcm1', ['9.4'], ['A05', 'A06']);
les('tcm1', ['10.1'], ['A13']); les('tcm1', ['10.2'], ['A09']); les('tcm1', ['10.3'], ['A10']); les('tcm1', ['10.4'], ['A12']);
les('tcm1', ['11.1'], ['A11', 'A13']); les('tcm1', ['11.2'], ['V07']); les('tcm1', ['11.3'], ['V01']); les('tcm1', ['11.4'], ['V02', 'V05', 'V06']);
les('tcm1', ['12.1'], ['P01']); les('tcm1', ['12.2'], ['P04', 'P03']); les('tcm1', ['12.3'], ['P05']); les('tcm1', ['12.4'], ['P06', 'P07']);
les('tcm1', ['13.1'], ['P02']); les('tcm1', ['13.2'], ['P04', 'P06']); les('tcm1', ['13.3'], ['P10', 'P07', 'R-TC06']); les('tcm1', ['13.4'], ['P08']);

// ---------------------------------------------------------------- §2.2 tce1
m0('tce1', ['D-TC01']);
les('tce1', ['1.1', '1.2'], ['C01']); les('tce1', ['1.3'], ['C01', 'C13']); les('tce1', ['1.4'], ['C13']);
mod('tce1', 2, ['C10', 'D-TC02']);
mod('tce1', 3, ['V04']);
les('tce1', ['4.1', '4.2', '4.3'], ['V07']); les('tce1', ['4.4'], ['C08']);
les('tce1', ['5.1'], ['C02']); les('tce1', ['5.2'], ['C09']); les('tce1', ['5.3'], ['C11']); les('tce1', ['5.4'], ['C14']);
mod('tce1', 6, ['D-TC02', 'V07']);
les('tce1', ['7.1', '7.2'], ['V01']); les('tce1', ['7.3'], ['V01', 'P07']); les('tce1', ['7.4'], ['V06']);
mod('tce1', 8, ['V02']);
les('tce1', ['9.1', '9.2'], ['V02']); les('tce1', ['9.3'], ['V02', 'V03']); les('tce1', ['9.4'], ['V03']);
les('tce1', ['10.1', '10.2'], ['V05']); les('tce1', ['10.3'], ['V04']); les('tce1', ['10.4'], ['V03', 'V06']);
les('tce1', ['11.1'], ['V06']); les('tce1', ['11.2'], ['V04']); les('tce1', ['11.3'], ['C12']); // 11.4: no pair by design

// ---------------------------------------------------------------- §2.3 str1
m0('str1', ['D-TC01']);
les('str1', ['1.1'], ['D-TC03']); les('str1', ['1.2', '1.3', '1.4'], ['A01']);
les('str1', ['2.1', '2.2'], ['C13']); les('str1', ['2.3', '2.4'], ['C01']);
les('str1', ['3.1'], ['C04']); les('str1', ['3.2'], ['A02']); les('str1', ['3.3', '3.4'], ['C08']);
les('str1', ['4.1'], ['C02']); les('str1', ['4.2'], ['C09']); les('str1', ['4.3'], ['C12']); les('str1', ['4.4'], ['C11']);
les('str1', ['5.1', '5.2'], ['C03', 'D-TC03']); les('str1', ['5.3', '5.4'], ['C06']);
mod('str1', 6, ['C07']);
mod('str1', 7, ['C14']);
mod('str1', 8, ['A02', 'D-TC03']);
mod('str1', 9, ['A05']);
mod('str1', 10, ['A03']);
mod('str1', 11, ['A04']);
les('str1', ['12.1', '12.2', '12.3'], ['C05']); // 12.4 capstone: no pair by design
les('str1', ['13.1'], ['C04']); les('str1', ['13.2'], ['A07']); les('str1', ['13.3'], ['V07']); les('str1', ['13.4'], ['A02']);

// ---------------------------------------------------------------- §2.4 reg1
les('reg1', ['0.4'], ['D-TC01']); // §2.4: M0 reference pair is 0.4 only
mod('reg1', 1, ['R-TC01']);
mod('reg1', 2, ['R-TC01']);
mod('reg1', 3, ['R-TC01']); les('reg1', ['3.3'], ['R-TC01', 'R-TC04']);
mod('reg1', 4, ['R-TC02']);
mod('reg1', 5, ['R-TC02']);
mod('reg1', 6, ['R-TC02']);
mod('reg1', 7, ['R-TC01']); les('reg1', ['7.3'], ['R-TC04']);
mod('reg1', 8, ['R-TC03', 'R-TC04']);
les('reg1', ['9.1', '9.2'], ['R-TC03']); les('reg1', ['9.3', '9.4'], ['R-TC04']);
mod('reg1', 10, ['R-TC03']);
mod('reg1', 11, ['R-TC02']);
les('reg1', ['12.1'], ['C09']); les('reg1', ['12.2'], ['R-TC03']); les('reg1', ['12.3'], ['R-TC02', 'R-TC04']); les('reg1', ['12.4'], ['R-TC03']);

// ---------------------------------------------------------------- §2.6 faag1
m0('faag1', ['D-FAA01', 'D-FAA02']);
les('faag1', ['1.1', '1.2'], ['R-FAA01']); les('faag1', ['1.3'], ['R-FAA02']); les('faag1', ['1.4'], ['R-FAA02']);
mod('faag1', 2, ['C01', 'D-FAA04']);
mod('faag1', 3, ['C02']);
mod('faag1', 4, ['C09']);
les('faag1', ['5.1'], ['C03']); les('faag1', ['5.2'], ['A04']); les('faag1', ['5.3'], ['C04']); les('faag1', ['5.4'], ['A02', 'A05']);
mod('faag1', 6, ['C05']);
mod('faag1', 7, ['C06']);
mod('faag1', 8, ['C11']); les('faag1', ['8.1'], ['C11', 'C15', 'C16']);
mod('faag1', 9, ['C07']); les('faag1', ['9.4'], ['C07', 'C12']);
mod('faag1', 10, ['C10', 'D-FAA04']);

// ---------------------------------------------------------------- §2.6 faaa1
m0('faaa1', ['D-FAA03']);
mod('faaa1', 1, ['A02', 'A01']);
les('faaa1', ['2.1', '2.2'], ['A03']); les('faaa1', ['2.3', '2.4'], ['A04']);
mod('faaa1', 3, ['A07']);
les('faaa1', ['4.1', '4.2'], ['C07']); les('faaa1', ['4.3'], ['C06']); les('faaa1', ['4.4'], ['C12']);
mod('faaa1', 5, ['A10']);
mod('faaa1', 6, ['A09']);
mod('faaa1', 7, ['A12']);
les('faaa1', ['8.1', '8.2', '8.4'], ['V01']); les('faaa1', ['8.3'], ['P07']);
les('faaa1', ['9.1', '9.2', '9.3'], ['V02']);
// §2.6 gives 9.4 → V03+V06 +D-FAA05/D-FAA06 (4 sheets); the map caps at 3,
// primary first — D-FAA06 is the entry dropped by the cap (see build report).
les('faaa1', ['9.4'], ['V03', 'V06', 'D-FAA05']);
mod('faaa1', 10, ['A11']);
les('faaa1', ['11.1'], ['C10']); les('faaa1', ['11.2', '11.3', '11.4'], ['V07']);
mod('faaa1', 12, ['A13']);
mod('faaa1', 13, ['A13', 'P10']);
mod('faaa1', 14, ['A08']);
mod('faaa1', 15, ['R-FAA04']);

// ---------------------------------------------------------------- §2.6 faap1
m0('faap1', ['D-FAA01']);
mod('faap1', 1, ['P01']);
mod('faap1', 2, ['P02']);
mod('faap1', 3, ['P09']); les('faap1', ['3.4'], ['P09', 'R-FAA02']);
mod('faap1', 4, ['P04']); les('faap1', ['4.2'], ['P04', 'P03']);
mod('faap1', 5, ['P03']);
mod('faap1', 6, ['P05']);
mod('faap1', 7, ['P06']);
mod('faap1', 8, ['P06']);
mod('faap1', 9, ['P08']);
les('faap1', ['10.1', '10.2'], ['P05']); les('faap1', ['10.3'], ['V07']); // 10.4: no pair by design (§2.10)
mod('faap1', 11, ['R-FAA03']);
mod('faap1', 12, ['P10']);

// ---------------------------------------------------------------- §2.7 ancbas1
m0('ancbas1', ['D-ANAC01', 'R-ANAC01']);
mod('ancbas1', 1, ['C01', 'D-ANAC02']);
les('ancbas1', ['2.1', '2.2', '2.4'], ['C01']); les('ancbas1', ['2.3'], ['C13']);
mod('ancbas1', 3, ['C02']);
mod('ancbas1', 4, ['R-ANAC03', 'D-ANAC02']);
les('ancbas1', ['5.1', '5.2'], ['C13']); les('ancbas1', ['5.3'], ['A01']); // 5.4: no pair by design
les('ancbas1', ['6.1', '6.2'], ['C03']); les('ancbas1', ['6.3'], ['A04']); les('ancbas1', ['6.4'], ['C04']);
mod('ancbas1', 7, ['C06']);
mod('ancbas1', 8, ['C05']);
les('ancbas1', ['9.1', '9.2', '9.3'], ['A11']); les('ancbas1', ['9.4'], ['P06']);
mod('ancbas1', 10, ['C10']);
mod('ancbas1', 11, ['C10', 'V07']);
mod('ancbas1', 12, ['C09']);
les('ancbas1', ['13.1', '13.2', '13.4'], ['C08']); les('ancbas1', ['13.3'], ['C04']);
les('ancbas1', ['14.1', '14.2', '14.4'], ['C12']); les('ancbas1', ['14.3'], ['C07']);
mod('ancbas1', 15, ['C11']); les('ancbas1', ['15.4'], ['C11', 'P05']);
les('ancbas1', ['16.1', '16.2', '16.3'], ['R-ANAC01']); les('ancbas1', ['16.4'], ['R-ANAC02']);

// ---------------------------------------------------------------- §2.7 anccel1
m0('anccel1', ['D-ANAC04']);
mod('anccel1', 1, ['R-ANAC03', 'D-ANAC02']); // §2.7 cross-pair note: English modules of all 4 ANAC courses
les('anccel1', ['2.1', '2.2', '2.3'], ['A01']); les('anccel1', ['2.4'], ['A07']);
mod('anccel1', 3, ['A03']);
mod('anccel1', 4, ['A06']);
mod('anccel1', 5, ['A02']);
mod('anccel1', 6, ['A05']);
mod('anccel1', 7, ['A04']);
les('anccel1', ['8.1'], ['C04']); les('anccel1', ['8.2', '8.3'], ['A07']); les('anccel1', ['8.4'], ['C09']);
mod('anccel1', 9, ['A13']);
les('anccel1', ['10.1'], ['C10']); les('anccel1', ['10.2', '10.3'], ['V07']); les('anccel1', ['10.4'], ['C10']);
les('anccel1', ['11.1', '11.2'], ['V01']); les('anccel1', ['11.3'], ['P07']); les('anccel1', ['11.4'], ['V01']);
les('anccel1', ['12.1', '12.2', '12.3'], ['V02', 'V03']); les('anccel1', ['12.4'], ['V02']);
les('anccel1', ['13.1', '13.2'], ['A09']); les('anccel1', ['13.3', '13.4'], ['A10']);
les('anccel1', ['14.1'], ['A09']); les('anccel1', ['14.2', '14.3', '14.4'], ['A12']);

// ---------------------------------------------------------------- §2.7 ancgmp1
m0('ancgmp1', ['D-ANAC01']);
mod('ancgmp1', 1, ['R-ANAC03', 'D-ANAC02']); // §2.7 cross-pair note
les('ancgmp1', ['2.1', '2.2'], ['P01']); les('ancgmp1', ['2.3', '2.4'], ['P02']);
mod('ancgmp1', 3, ['P03']);
mod('ancgmp1', 4, ['P04']);
mod('ancgmp1', 5, ['P05']);
mod('ancgmp1', 6, ['P05']);
mod('ancgmp1', 7, ['P06']);
mod('ancgmp1', 8, ['P08']);
mod('ancgmp1', 9, ['P09']);
mod('ancgmp1', 10, ['P09']);

// ---------------------------------------------------------------- §2.7 ancavi1
m0('ancavi1', ['D-ANAC01']);
mod('ancavi1', 1, ['R-ANAC03', 'D-ANAC02']); // §2.7 cross-pair note
les('ancavi1', ['2.1', '2.2', '2.3'], ['C10']); les('ancavi1', ['2.4'], ['V04']);
mod('ancavi1', 3, ['V04']);
les('ancavi1', ['4.1', '4.2', '4.3'], ['V01']); les('ancavi1', ['4.4'], ['V04']);
les('ancavi1', ['5.1', '5.2'], ['C10']); les('ancavi1', ['5.3', '5.4'], ['V07']);
les('ancavi1', ['6.1', '6.2', '6.3'], ['V02']); les('ancavi1', ['6.4'], ['V03']);
les('ancavi1', ['7.1'], ['C12']); les('ancavi1', ['7.2'], ['V07']); les('ancavi1', ['7.3'], ['V01', 'V03']); les('ancavi1', ['7.4'], ['V06']);
les('ancavi1', ['8.1', '8.2', '8.3'], ['P05']); les('ancavi1', ['8.4'], ['P10']);

// ------------------------------------------------- §2.9 training annex (course-level pairs → every lesson)
// hf1 excluded (D5); bal1 excluded (F4).
for (const [course, sheet] of [['dgr1', 'C15'], ['cs1', 'C16'], ['ewis1', 'V07'], ['insp1', 'C07'], ['fts1', 'A11'], ['wops1', 'A13']]) {
  const idx = loadCourse(course);
  for (const code of idx.keys()) pairs.set(`${course}:${code}`, [sheet]);
}

// ---------------------------------------------------------------- §2.8 EASA subject map
// Key: `${moduleNumber}:${subject}` — subject = Part-66 code as it appears in
// question topicPath codes, third component stripped (6.5.3 → subject 6.5).
// Where §2.8 maps a whole module to one sheet, a `${moduleNumber}:*` key is
// also emitted. Where a subject has a direct subject-level mapping, finer
// sub-block mappings that differ are subsumed by it (e.g. 6.5 → C04 covers
// 6.5.4 → A02; see build report).
const EASA_SUBJECT_SHEETS = {
  '1:*': ['C01'],
  '2:*': ['C01'],
  '2:2.2': ['C01', 'C13'], // 2.2.1 esforços → C13 parcial, over the module baseline
  '3:*': ['C10'],
  '4:4.1': ['C10', 'V04'],
  '4:4.3': ['V05'],
  '5:*': ['V04'],
  '5:5.1': ['V04', 'V01'],
  '6:6.1': ['C03'],
  '6:6.2': ['C03'],
  '6:6.3': ['A04', 'A03'], // 6.3.1 → A04 · 6.3.2/6.3.3 → A03 (no subject-level mapping)
  '6:6.4': ['C06'],
  '6:6.5': ['C04'],
  '6:6.6': ['C05'],
  '6:6.10': ['C04'],
  '6:6.11': ['V07'],
  '7:7.1': ['C11', 'C16'],
  '7:7.2': ['C08'],
  '7:7.3': ['C08'],
  '7:7.5': ['C02'],
  '7:7.7': ['V07'],
  '7:7.8': ['A02'],
  '7:7.9': ['C05'],
  '7:7.14': ['A02', 'A04'], // 7.14.1 → A02 · 7.14.2 → A04
  '7:7.16': ['C09'],
  '7:7.17': ['C11'],
  '7:7.18': ['C07'],
  '7:7.20': ['C12'],
  '7:7.21': ['C12'],
  '8:*': ['C13'],
  '9:*': ['C14'],
  '10:*': ['R-EASA01'],
  '11:11.2': ['A01'],
  '11:11.4': ['A12'],
  '11:11.5': ['V01'],
  '11:11.6': ['V07', 'C10'],
  '11:11.8': ['A13'],
  '11:11.9': ['A07'],
  '11:11.10': ['A11'],
  '11:11.11': ['A09'],
  '11:11.12': ['A13'],
  '11:11.13': ['A10'],
  // 11.17: no sheet — declared corpus gap in §2.8, intentionally absent
  '12:12.1': ['A08'],
  '12:12.2': ['A08'],
  '12:12.3': ['A08'],
  '12:12.6': ['A12'],
  '12:12.7': ['V01', 'V02', 'V05'],
  '12:12.10': ['A13'],
  '12:12.11': ['A11'],
  '12:12.12': ['A09'],
  '12:12.13': ['A13'],
  '12:12.14': ['A10'],
  '13:13.3': ['V05'],
  '13:13.4(a)': ['V02'],
  '13:13.4(b)': ['V03', 'D-FAA05'], // +D-FAA05 parcial em TAWS
  '13:13.5': ['V07'],
  '13:13.7': ['A07'],
  '13:13.8': ['V01', 'V06', 'D-FAA06'],
  '13:13.11': ['A12'],
  '13:13.12': ['A13'],
  '13:13.13': ['A11'],
  '13:13.14': ['A09'],
  '13:13.16': ['A10'],
  '13:13.20': ['V04', 'D-FAA07'],
  '14:14.1(a)': ['P02'],
  '14:14.1(b)': ['R-FAA03'],
  '14:14.1(c)': ['P01'],
  '14:14.1(d)': ['R-EASA02'],
  '14:14.2': ['P07'],
  '14:14.3': ['P08'],
  '14:14.4': ['P05'],
  '15:15.1': ['P02'],
  '15:15.2': ['P02'],
  '15:15.3': ['P02', 'P03'],
  '15:15.4': ['P02'],
  '15:15.5': ['P02'],
  '15:15.6': ['P02'],
  '15:15.7': ['P02'],
  '15:15.9': ['P06'],
  '15:15.10': ['P06'],
  '15:15.11': ['P04'],
  '15:15.12': ['P03'],
  '15:15.13': ['P05'],
  '15:15.14': ['P07'],
  '15:15.19': ['P09'],
  '15:15.20': ['P10'],
  '15:15.21': ['P09'],
  '15:15.22': ['P09'],
  '16:16.1': ['P01'],
  '16:16.2': ['P01'],
  '16:16.3': ['P01'],
  '16:16.4': ['P01', 'P04'],
  '16:16.5': ['P01', 'P04'],
  '16:16.6': ['P01'],
  '16:16.7': ['P01', 'P05'],
  '16:16.8': ['P01', 'P03'],
  '16:16.9': ['P01', 'P03'],
  '16:16.10': ['P01', 'P06'],
  '16:16.11': ['P01', 'P06'],
  '16:16.12': ['P01', 'P07'],
  '16:16.13': ['P01', 'P09'],
  '16:16.14': ['P01', 'P09'],
  '16:16.15': ['P01', 'P09'],
  '17:*': ['P08'],
};

// ---------------------------------------------------------------- validate
const sheets = JSON.parse(readFileSync(join(ROOT, 'src', 'lib', 'studySheets', 'sheets.json'), 'utf8'));
const sheetIds = new Set(sheets.map((s) => s.id));
const errors = [];
for (const [key, list] of pairs) {
  const [course, topic] = key.split(':');
  const idx = loadCourse(course);
  if (!idx.has(topic)) errors.push(`pair references unknown lesson ${course}:${topic}`);
  if (list.length > 3) errors.push(`${key} has ${list.length} sheets (max 3)`);
  if (new Set(list).size !== list.length) errors.push(`${key} has duplicate sheets`);
  for (const id of list) if (!sheetIds.has(id)) errors.push(`${key} references unknown sheet ${id}`);
}
for (const [key, list] of Object.entries(EASA_SUBJECT_SHEETS)) {
  if (list.length > 3) errors.push(`EASA ${key} has ${list.length} sheets (max 3)`);
  for (const id of list) if (!sheetIds.has(id)) errors.push(`EASA ${key} references unknown sheet ${id}`);
}
if (errors.length) {
  console.error('VALIDATION FAILED:');
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}

// ---------------------------------------------------------------- build maps
const LESSON_SHEETS = {};
const SHEET_LESSONS = {};
const sortedPairs = [...pairs.entries()].sort(([a], [b]) => {
  const [ca, ta] = a.split(':'); const [cb, tb] = b.split(':');
  if (ca !== cb) return ca < cb ? -1 : 1;
  const [ma, na] = ta.split('.').map(Number); const [mb, nb] = tb.split('.').map(Number);
  return ma - mb || na - nb;
});
for (const [key, list] of sortedPairs) {
  const [course, topic] = key.split(':');
  const { moduleId } = loadCourse(course).get(topic);
  const fullKey = `${course}:${moduleId}:${topic}`;
  LESSON_SHEETS[fullKey] = list;
  for (const id of list) {
    (SHEET_LESSONS[id] ??= []).push({ course, moduleId, topicCode: topic });
  }
}
const EASA_SORTED = {};
for (const k of Object.keys(EASA_SUBJECT_SHEETS).sort((a, b) => {
  const [ma, sa] = a.split(':'); const [mb, sb] = b.split(':');
  return Number(ma) - Number(mb) || (sa < sb ? -1 : sa > sb ? 1 : 0);
})) EASA_SORTED[k] = EASA_SUBJECT_SHEETS[k];

// ---------------------------------------------------------------- coverage report
console.log('=== lessonSheetMap coverage ===');
const courses = [...new Set([...pairs.keys()].map((k) => k.split(':')[0]))].sort();
for (const c of courses) {
  const total = loadCourse(c).size;
  const withPair = [...pairs.keys()].filter((k) => k.startsWith(`${c}:`)).length;
  console.log(`${c}: ${withPair}/${total} lessons with pair`);
}
const pairedSheets = new Set(Object.keys(SHEET_LESSONS));
const easaSheets = new Set(Object.values(EASA_SUBJECT_SHEETS).flat());
console.log(`sheets with >=1 lesson pair: ${pairedSheets.size}/${sheetIds.size}`);
console.log(`sheets in EASA subject map: ${easaSheets.size}`);
const orphans = [...sheetIds].filter((id) => !pairedSheets.has(id));
console.log(`orphan sheets (no lesson pair): ${orphans.length ? orphans.join(', ') : '(none)'}`);
console.log(`orphan sheets also absent from EASA subject map: ${orphans.filter((id) => !easaSheets.has(id)).join(', ') || '(none)'}`);
console.log(`total lesson pairs: ${Object.keys(LESSON_SHEETS).length}`);

// ---------------------------------------------------------------- emit
const header = `// GENERATED by scripts/build-lesson-sheet-map.mjs — do not edit by hand.
// Design ref: auditoria/costura-curso-folhas-2026-12-23.md §2 (pair tables),
// §2.8 (EASA subject map), §2.9 (training annex). hf1 excluded (D5); bal1
// excluded (F4). Regenerate: node scripts/build-lesson-sheet-map.mjs
`;
const body = `${header}
export type LessonRef = { course: string; moduleId: string; topicCode: string };

export const LESSON_SHEETS: Record<string, string[]> = ${JSON.stringify(LESSON_SHEETS, null, 2)};

export const SHEET_LESSONS: Record<string, LessonRef[]> = ${JSON.stringify(SHEET_LESSONS, null, 2)};

export const EASA_SUBJECT_SHEETS: Record<string, string[]> = ${JSON.stringify(EASA_SORTED, null, 2)};
`;
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, body);
console.log(`wrote ${OUT}`);
