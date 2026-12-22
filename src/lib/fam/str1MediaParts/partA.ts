// src/lib/fam/str1MediaParts/partA.ts
//
// Media das lições do curso Structures (str1) — diagramas exactos
// desenhados pela casa a partir dos Key terms de cada lição.
// (Preenchido a partir das lições escritas; ver str1Media.ts.)

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_A: Record<string, Hf1MediaEntry> = {
  // ——— Module 0 ———
  '0.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'S rating', lines: ['The structures rating of', 'the Canadian AME licence'] },
        { title: 'Rating', lines: ['An endorsement defining the', 'category of licensed work'] },
        { title: 'Specialized maintenance', lines: ['Quality not verifiable afterwards —', 'reserved to licensed people'] },
        { title: 'Structural Repair Manual (SRM)', lines: ['Manufacturer approved data for', 'damage assessment and repair'] },
      ],
    },
  },
  '0.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'FAA-H-8083-31B', lines: ['The FAA Airframe Handbook:', 'foundational airframe reference text'] },
        { title: 'AC 43.13-1B / AC 43.13-2B', lines: ['Acceptable methods, techniques', 'and practices for repair'] },
        { title: 'Approved data', lines: ['Approved for a specific', 'type — certified work basis'] },
        { title: 'Acceptable data', lines: ['Standard-practice data, used where', 'manufacturer data does not conflict'] },
      ],
    },
  },
  '0.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Quick test', lines: ['Three questions per lesson:', 'did the lesson land?'] },
        { title: 'S bank', lines: ['313 exam-style questions:', 'rehearse the S examinations'] },
        { title: 'Module', lines: ['Lessons on one area,', 'closing with its glossary'] },
        { title: 'Licence bridge', lines: ['Closing paragraph tying module', 'to licence and examinations'] },
      ],
    },
  },
  '0.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'TP 12881', lines: ['Study and Reference Guide:', 'fixes subjects and references'] },
        { title: 'Standard Practices examination', lines: ['First S written examination:', 'the common foundation'] },
        { title: 'Structures examination', lines: ['The rating examination proper:', 'construction, inspection and repair'] },
        { title: 'Pass mark', lines: ['70 percent on TC', 'written examinations'] },
      ],
    },
  },

  // ——— Module 1 ———
  '1.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Standard practices', lines: ['Methods and workmanship rules', 'across aircraft types'] },
        { title: 'Workmanship', lines: ['Quality standard of execution —', 'below it, work is rejectable'] },
        { title: 'Structural Repair Manual (SRM)', lines: ['Type-specific approved data, including', 'processes and fasteners'] },
        { title: 'AC 43.13-1B', lines: ['Acceptable methods for aircraft', 'inspection and repair'] },
      ],
    },
  },
  '1.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Primary structure', lines: ['Failure would seriously endanger', 'the aircraft — principal loads'] },
        { title: 'Secondary structure', lines: ['Carries only local loads;', 'failure alone not dangerous'] },
        { title: 'Load path', lines: ['Continuous route a load', 'travels to be reacted'] },
        { title: 'Semi-monocoque', lines: ['Skin, stringers and frames', 'share the loads together'] },
      ],
    },
  },
  '1.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Tension', lines: ['Pulls a member apart,', 'stretching it along length'] },
        { title: 'Compression', lines: ['Pushes a member together;', 'slender members may buckle'] },
        { title: 'Shear', lines: ['Parallel to a surface:', 'layers slide over one another'] },
        { title: 'Bending and torsion', lines: ['Bending: tension one face,', 'torsion: twisting about axis'] },
      ],
    },
  },
  '1.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Safe life', lines: ['Finite life — part retired', 'at its end, regardless'] },
        { title: 'Fail-safe', lines: ['Multiple load paths carry', 'a failed element until found'] },
        { title: 'Damage tolerance', lines: ['Cracks assumed: slow growth,', 'inspections before becoming critical'] },
        { title: 'Residual strength', lines: ['Strength retained with damage', 'present — must remain adequate'] },
      ],
    },
  },

  // ——— Module 2 ———
  '2.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Lift distribution', lines: ['Lift spread along span', 'and chord, into spars'] },
        { title: 'Gust load', lines: ['Sudden air movement changes', 'angle of attack and lift'] },
        { title: 'Flutter', lines: ['Self-feeding aeroelastic oscillation —', 'prevented by design, mass balancing'] },
        { title: 'Hoop tension', lines: ['Circumferential stress from cabin', 'pressure, splitting tube lengthwise'] },
      ],
    },
  },
  '2.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Load factor', lines: ['Load carried divided by', 'weight — expressed in g'] },
        { title: 'Limit load', lines: ['Maximum load expected in', 'service, without permanent deformation'] },
        { title: 'Ultimate load', lines: ['Limit load times 1.5 —', 'sustained without failure'] },
        { title: 'Factor of safety', lines: ['Multiplier 1.5 absorbing unknowns', 'in materials and loads'] },
      ],
    },
  },
  '2.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Ratio', lines: ['Comparison of two quantities', 'of the same kind'] },
        { title: 'Cross-sectional area', lines: ['Section area determines load', 'carried — circle: π r²'] },
        { title: 'Pitch', lines: ['Fastener spacing in a row,', 'in multiples of diameter'] },
        { title: 'Conversion', lines: ['Same value, different units:', '25.4 mm per inch'] },
      ],
    },
  },
  '2.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Torque', lines: ['Turning effect: force multiplied', 'by length of arm'] },
        { title: 'Leverage', lines: ['A lever multiplies force,', 'at cost of distance'] },
        { title: 'Pressure', lines: ['Force divided by area —', 'larger area, lower pressure'] },
        { title: 'Thermal expansion', lines: ['Dimensions change with temperature,', 'at material-specific rates'] },
      ],
    },
  },
};
