// src/lib/fam/str1MediaParts/partE.ts
//
// Media das lições do módulo 13 do curso Structures (str1) —
// diagramas exactos desenhados pela casa a partir dos Key terms de
// cada lição (expansão de cobertura TP 14038, 22/dez/2026).
// (Preenchido a partir das lições escritas; ver str1Media.ts.)

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_E: Record<string, Hf1MediaEntry> = {
  // ——— Module 13 ———
  '13.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Control cable', lines: ['Flexible steel wire rope carrying', 'control forces to the surfaces'] },
        { title: 'Swaging', lines: ['Terminal compressed onto the cable;', 'verified with the go/no-go gauge'] },
        { title: 'Turnbuckle', lines: ['Right/left-hand barrel setting tension,', 'safetied after adjustment'] },
        { title: 'Tensiometer', lines: ['Measures cable tension against the', 'temperature-corrected data value'] },
      ],
    },
  },
  '13.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Flight control system', lines: ['Cables, rods, bellcranks, hinges and', 'surfaces moving as one chain'] },
        { title: 'Bellcrank', lines: ['Lever changing the direction of a', 'control run between its arms'] },
        { title: 'Rigging', lines: ['Neutral, travel to the stops and', 'tensions set to the data, measured'] },
        { title: 'Mass balance', lines: ['Surface weight about the hinge line,', 'the designed guard against flutter'] },
      ],
    },
  },
  '13.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Harness', lines: ['Wires bundled, routed and supported', 'as one run through the airframe'] },
        { title: 'Grommet', lines: ['Lines the structural hole so its edge', 'can never chafe the wires'] },
        { title: 'Bonding', lines: ['Straps joining structure electrically,', 'to clean bare metal'] },
        { title: 'EWIS', lines: ['The wiring interconnection system,', 'inspected as one system'] },
      ],
    },
  },
  '13.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Sealant', lines: ['Closes faying surfaces, holes and', 'tank boundaries against leaks'] },
        { title: 'Working life', lines: ['The usable window of mixed sealant;', 'past it, the material is discarded'] },
        { title: 'Edge distance', lines: ['Hole centre to sheet edge — the metal', 'that prevents tear-out'] },
        { title: 'Pitch', lines: ['Rivet spacing in a row, set by the', 'data; rows staggered for strength'] },
      ],
    },
  },
};
