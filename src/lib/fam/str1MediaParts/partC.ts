// src/lib/fam/str1MediaParts/partC.ts
//
// Media das lições do curso Structures (str1) — diagramas exactos
// desenhados pela casa a partir dos Key terms de cada lição.
// (Preenchido a partir das lições escritas; ver str1Media.ts.)

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_C: Record<string, Hf1MediaEntry> = {
  // ——— Module 6 ———
  '6.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Visual inspection', lines: ['Examination by eye, with aids', 'to detect surface defects'] },
        { title: 'Non-destructive testing (NDT)', lines: ['Evaluates a part without', 'damaging it or its serviceability'] },
        { title: 'General visual inspection', lines: ['Survey of an area for', 'obvious deterioration, general condition'] },
        { title: 'Detailed visual inspection', lines: ['Intensive examination, using aids,', 'directed at named defects'] },
      ],
    },
  },
  '6.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Radiography', lines: ['X-rays or gamma rays image', 'internal condition through a part'] },
        { title: 'Borescope', lines: ['Rigid or flexible optical instrument', 'for inspection inside closed structure'] },
        { title: 'Remote visual inspection', lines: ['Visual examination of areas', 'the unaided eye cannot reach'] },
        { title: 'Specialized maintenance', lines: ['Including NDT, reserved to approved', 'organizations and certified personnel'] },
      ],
    },
  },

  // ——— Module 7 ———
  '7.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'PEAR model', lines: ['Organizes a task into People,', 'Environment, Actions and Resources'] },
        { title: 'SHEL model', lines: ['Fit between Liveware and Software,', 'Hardware, Environment, other Liveware'] },
        { title: 'Swiss cheese model', lines: ['Event occurs when holes in', 'successive defensive layers align'] },
        { title: 'MEDA', lines: ['Maintenance Error Decision Aid:', 'finds contributing factors, not blame'] },
      ],
    },
  },
  '7.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Dirty Dozen', lines: ['Twelve common human preconditions', 'of maintenance error (Gordon Dupont)'] },
        { title: 'Complacency', lines: ['Loss of vigilance from repetition', 'and experience; defects overlooked'] },
        { title: 'Norms', lines: ['Unwritten workplace practices —', '"the way we do it here"'] },
        { title: 'Assertiveness', lines: ['State a concern clearly, hold', 'it until it is addressed'] },
      ],
    },
  },
  '7.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Fatigue', lines: ['Physical and mental weariness degrading', 'attention, memory and judgement'] },
        { title: 'Circadian rhythm', lines: ["Body's roughly 24-hour cycle", 'of alertness and sleepiness'] },
        { title: 'Time pressure', lines: ['Real or self-imposed urgency trading', 'thoroughness for schedule'] },
        { title: 'Shift handover', lines: ['Transfer of task status and findings', 'in writing, confirmed in person'] },
      ],
    },
  },
  '7.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Independent inspection', lines: ['Completed work examined by second', 'qualified person with fresh eyes'] },
        { title: 'Safety culture', lines: ['Shared commitment making reporting', 'and speaking up normal, safe'] },
        { title: 'Just culture', lines: ['Honest error investigated for factors;', 'reckless conduct held accountable'] },
        { title: 'Error reporting', lines: ['Recording occurrences and mistakes so', 'factors are corrected system-wide'] },
      ],
    },
  },

  // ——— Module 8 ———
  '8.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Neutral axis', lines: ['Layer within a bend that', 'neither stretches nor compresses'] },
        { title: 'Setback', lines: ['Distance from mold point to', 'bend tangent line; locates bends'] },
        { title: 'Bend allowance', lines: ['Length of material consumed by', 'bend, measured along neutral axis'] },
        { title: 'Minimum bend radius', lines: ['Smallest inside radius without cracking,', 'by alloy, temper and thickness'] },
      ],
    },
  },
  '8.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Structural repair manual (SRM)', lines: ["Manufacturer's approved manual classifying", 'damage, publishing repair schemes'] },
        { title: 'Allowable damage', lines: ['Within published limits; may remain', 'in service, dressed out'] },
        { title: 'Stop-drilling', lines: ['Small hole at each crack tip:', 'blunts stress, arrests growth temporarily'] },
        { title: 'Doubler', lines: ['Patch plate riveted over damage', 'to restore the load path'] },
      ],
    },
  },
};
