// src/lib/fam/reg1MediaParts/partE.ts
//
// Media das lições do módulo 12 do curso REGS (reg1) — diagramas
// exactos desenhados pela casa a partir dos Key terms de cada lição
// (expansão de cobertura TP 14038, 22/dez/2026).

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_E: Record<string, Hf1MediaEntry> = {
  // ——— Module 12 ———
  '12.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'W&B report', lines: ['Empty weight, empty CG and', 'equipment — a technical record'] },
        { title: 'The envelope', lines: ['Certificated weights and CG', 'range; outside it, not approved'] },
        { title: 'The change', lines: ['Repair, mod or repaint moves', 'the numbers — account for it'] },
        { title: 'Reweighing', lines: ['When calculation cannot be', 'trusted, weigh the aircraft'] },
      ],
    },
  },
  '12.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Disturbed controls', lines: ['Flight or engine controls opened,', 'adjusted, repaired or replaced'] },
        { title: 'Second pair of eyes', lines: ['A qualified inspector who did', 'not perform the work'] },
        { title: 'Sense and travel', lines: ['Correct direction, full and free', 'movement to the stops'] },
        { title: 'Recorded', lines: ['The inspection and the inspector', 'entered in the technical records'] },
      ],
    },
  },
  '12.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The pool', lines: ['Stock held in common, drawn', 'by any participant as needed'] },
        { title: 'Same pedigree', lines: ['Release certificate, traceability,', 'life history — pool or not'] },
        { title: 'Quarantine', lines: ['Doubtful documentation: the part', 'is segregated, never installed'] },
        { title: 'RCA (Std 573)', lines: ['Authority restricted to named', 'products, tasks or processes'] },
      ],
    },
  },
  '12.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Hard time', lines: ['Off at the fixed limit — hours,', 'cycles or calendar — regardless'] },
        { title: 'On-condition', lines: ['Inspected against a standard;', 'continues only while it passes'] },
        { title: 'Condition monitoring', lines: ['No fixed limit; reliability data', 'proves the policy stays safe'] },
        { title: 'Subpart 706', lines: ['The operator’s maintenance law:', 'MCM, PRM, QA, defect control'] },
      ],
    },
  },
};
