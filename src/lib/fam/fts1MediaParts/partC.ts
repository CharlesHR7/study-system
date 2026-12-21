// src/lib/fam/fts1MediaParts/partC.ts
//
// Media das lições dos Módulos 4 e 5 do curso Fuel Tank Safety One
// (fts1), no formato de página desenhada (molde do HF1/Balões/REGS):
// cada lição tem UM diagrama exacto desenhado pela casa a partir do
// texto e dos Key terms da própria lição. Em dúvida sobre direitos, a
// imagem não entra (regra da casa) — aqui são só diagramas de texto
// da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_C: Record<string, Hf1MediaEntry> = {
  // ——— Module 4 ———
  '4.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'CDCCL', lines: ['A feature you may not alter', 'Any change requires approved data through the proper channel'] },
        { title: 'Where it comes from', lines: ['Born in the SFAR 88-era design reviews', 'Written into the airworthiness limitations and the maintenance data'] },
        { title: 'On a real job', lines: ['A specified connector · a minimum separation · a bonding limit', 'The limitation lives in the data for the task'] },
      ],
      footer: 'A normal instruction tells you how to do a job; a CDCCL tells you a boundary inside which every job must stay. The boundary wins.',
    },
  },
  '4.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Separation', lines: ['Removed by re-routing one wire'] },
        { title: 'Energy limitation', lines: ['Removed by fitting a similar pump with different characteristics'] },
        { title: 'Bonding', lines: ['Removed by leaving off one jumper'] },
        { title: 'Flame arrestor', lines: ['Its function removed by fitting a look-alike mesh'] },
      ],
      footer: 'Change is not forbidden — uncontrolled change is. Ask of any change: has this been assessed, or has it merely been made?',
    },
  },
  '4.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The specified pump', lines: ['One part number embodies the electrical and thermal requirements'] },
        { title: 'The specified connector', lines: ['Controls arcing behaviour, sealing and full mating', 'Partial mating attacks the ignition case at its most sensitive point'] },
        { title: 'The 2 a.m. trap', lines: ['Correct part unavailable; a similar part on the shelf', 'The answer is the approved alternatives process — not a substitute'] },
      ],
      footer: 'An aircraft delayed is an inconvenience; an aircraft reconfigured is an unknown.',
    },
  },
  '4.4': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Separation you can measure', lines: ['Minimum distances between FQIS wiring and power feeders — classic CDCCL, checkable with a ruler'] },
        { title: 'How it is lost', lines: ['By accumulation: a clamp moved, a loom dressed back “near enough”, a chafe guard not refitted'] },
        { title: 'Restoration to the drawing', lines: ['The approved wiring data is the standard — not “how it looked before”, which may itself have drifted'] },
        { title: 'Inspection closes the loop', lines: ['Compare against the data, not against the last aircraft or the last check'] },
      ],
    },
  },
  '4.5': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Component type or characteristics in or on a tank' },
        { title: 'Routing, separation, shielding or clamping of tank wiring' },
        { title: 'Bonding provisions or their specified resistance values' },
        { title: 'Vent and flame-arrestor components or geometry' },
        { title: 'Inerting components, settings or distribution' },
        { title: 'Sealants and materials specified for use inside tanks' },
        { title: 'Any dimension, torque or clearance flagged as a limitation' },
      ],
      footer: 'Never change any of these without approved data. “Equivalent” is a conclusion of the approved process, not an impression in the hangar.',
    },
  },

  // ——— Module 5 ———
  '5.1': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Plan the job', sub: 'Task data, aircraft state, people, permits, fuel plan' },
        { title: 'Defuel', sub: 'Bonded, controlled, to the quantity the task requires' },
        { title: 'Set the electrical state', sub: 'Exactly as the task directs — isolation is deliberate, never improvised' },
        { title: 'Control the zone', sub: 'Vapour, equipment, access and fire equipment managed for the whole job' },
        { title: 'Brief it', sub: 'Every element has an owner — or the tank stays closed' },
      ],
    },
  },
  '5.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Entrant', lines: ['Does the work inside', 'Enters only under the permit, with the specified equipment'] },
        { title: 'Attendant', lines: ['Stationed outside; maintains communication and control', 'Never enters — raises the alarm and works the rescue from outside'] },
        { title: 'Supervisor', lines: ['Responsible for the permit conditions'] },
        { title: 'Retrieval system', lines: ['Recovers the entrant from outside', 'Rigged before the first person goes in'] },
      ],
      footer: 'The would-be rescuer becoming the second casualty is the recurring tragedy of confined spaces — the plan exists to forbid it.',
    },
  },
  '5.3': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Ventilate', sub: 'Purge the tank by the specified method; keep ventilation running during entry' },
        { title: 'Test', sub: 'Oxygen · flammable vapour as % of the lower flammable limit · toxics where required' },
        { title: 'Enter within limits', sub: 'Readings inside the permitted limits are a gate, not a guideline' },
        { title: 'Keep testing', sub: 'Before each entry, after breaks, and whenever conditions change' },
      ],
      footer: 'Your senses are not instruments — fuel vapour deadens the sense of smell, and oxygen deficiency gives little warning.',
    },
  },
  '5.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'PPE', lines: ['The last barrier, chosen for the tank', 'Specified, inspected, fitted — and worn for the whole exposure'] },
        { title: 'Rescue readiness', lines: ['Equipment plus people plus a plan', 'Re-confirmed after breaks and shift changes'] },
        { title: 'Tool control', lines: ['Only approved tools and lighting go in', 'Counted in, counted out — a failed count means the tank does not close'] },
      ],
      footer: 'Personal items stay outside: phones, lighters, personal torches, loose jewellery. The entry point is the checkpoint.',
    },
  },
  '5.5': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Cleanliness', lines: ['Contain what the task generates', 'Finish with a deliberate inspection of the whole worked area, with light'] },
        { title: 'Blanking', lines: ['Caps and blanks stay on until the moment of fitting', 'Openings blanked whenever work pauses'] },
        { title: 'Bonding', lines: ['Every fuel movement restarts the static story', 'The sample jar and the drained residual included — the physics does not scale down'] },
        { title: 'Spills', lines: ['Stop the source, control ignition, contain, report', 'The job restarts when the area is safe and the cause understood'] },
      ],
    },
  },
};
