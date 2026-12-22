// src/lib/fam/str1MediaParts/partB.ts
//
// Media das lições do curso Structures (str1) — diagramas exactos
// desenhados pela casa a partir dos Key terms de cada lição.
// (Preenchido a partir das lições escritas; ver str1Media.ts.)

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_B: Record<string, Hf1MediaEntry> = {
  // ——— Module 3 ———
  '3.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Grip length', lines: ['Unthreaded shank portion filling', 'the joined material fully'] },
        { title: 'Head marking', lines: ['Forged symbols identifying bolt', 'material and specification'] },
        { title: 'Structural screw', lines: ['Screw to bolt-like strength,', 'counted in the joint'] },
        { title: 'Castellated nut', lines: ['Slotted nut locked by', 'cotter pin through bolt'] },
      ],
    },
  },

  // ——— Module 4 ———
  '4.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Title block', lines: ['Drawing number, title, scale,', 'material, revision and approvals'] },
        { title: 'Station numbering', lines: ['Datum, waterline and butt line', 'locate structure precisely'] },
        { title: 'Allowable damage limits', lines: ['Damage may remain within', 'manufacturer stated limits'] },
        { title: 'SRM', lines: ['Manufacturer approved structural repairs', 'and damage limits per type'] },
      ],
    },
  },
  '4.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Datum', lines: ['Fixed reference plane for', 'all arms and stations'] },
        { title: 'Moment', lines: ['Weight multiplied by arm:', 'size plus position effect'] },
        { title: 'Centre of gravity (CG)', lines: ['Total moment divided by weight —', 'must stay within range'] },
        { title: 'Negligible weight change', lines: ['Below the documented threshold:', 'no revision required'] },
      ],
    },
  },
  '4.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Approved data', lines: ['Regulatory accepted basis —', 'major repairs stand on it'] },
        { title: 'Acceptable data', lines: ['General practice data, never', 'overriding manufacturer data'] },
        { title: 'Maintenance release', lines: ['Signed certification work met', 'applicable airworthiness requirements'] },
        { title: 'Technical record', lines: ['Permanent record: entries, references,', 'parts certification, consequential actions'] },
      ],
    },
  },
  '4.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Jack point', lines: ['Designed reinforced location where', 'a jack may lift'] },
        { title: 'Shoring', lines: ['Stands and cribbing supporting', 'aircraft independently of hydraulics'] },
        { title: 'Levelling', lines: ['Aircraft brought to reference', 'attitude at levelling points'] },
        { title: 'Symmetry check', lines: ['Left-right and diagonal measurements', 'against manufacturer limits'] },
      ],
    },
  },

  // ——— Module 5 ———
  '5.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Alloy', lines: ['Metal combined with elements', 'for strength, weight, resistance'] },
        { title: 'Clad (Alclad)', lines: ['Purer corrosion-resistant layer over', 'a stronger alloy core'] },
        { title: '2024', lines: ['High-strength copper-alloyed aluminium:', 'classic skin and structure'] },
        { title: '7075', lines: ['Very high-strength zinc-alloyed aluminium', 'for highly loaded fittings'] },
      ],
    },
  },
  '5.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Temper', lines: ['Condition from heat treatment', 'and cold work — suffix'] },
        { title: 'Solution heat treatment', lines: ['Elements dissolve uniformly, then', 'quenching traps them in solution'] },
        { title: 'Precipitation (age) hardening', lines: ['Strengthening as fine particles', 'precipitate after solution treatment'] },
        { title: 'Hardness test', lines: ['Standardized indentation test verifying', 'temper, detecting softening'] },
      ],
    },
  },
};
