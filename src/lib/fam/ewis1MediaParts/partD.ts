// src/lib/fam/ewis1MediaParts/partD.ts
//
// Media das lições dos Módulos 6 e 7 do curso EWIS One (ewis1), no
// formato de página desenhada (molde do HF1/Balões/REGS): cada lição
// tem UM diagrama exacto desenhado pela casa a partir dos Key terms e
// do texto da própria lição. Só diagramas de texto da casa.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_D: Record<string, Hf1MediaEntry> = {
  // ——— Module 6 ———
  '6.1': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Look first', sub: 'Which bundles cross the area, which connectors are open or in reach' },
        { title: 'Protect', sub: 'Cover bundles, cap connectors, drip protection under fluid work' },
        { title: 'Brief it', sub: 'The person who protects the zone tells the others what must not move' },
        { title: 'Remove deliberately', sub: 'Covers and caps counted off — protection left behind becomes FOD' },
      ],
      footer: 'Two minutes of covering and capping, against hours of troubleshooting after.',
    },
  },
  '6.2': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Control at the source', lines: ['Protect bundles, vacuum extraction at the cut, drilling stops'] },
        { title: 'Clear as you go', lines: ['Stop and clear accumulation rather than letting it build'] },
        { title: 'Account for it all', lines: ['Offcuts, rivet stems, lockwire clippings, dropped hardware — retrieved, not assumed harmless'] },
        { title: 'Prove the zone clean', lines: ['Vacuum first, bundle interiors, low points, raceways, backs of runs'] },
      ],
      footer: 'Debris control is a zone-exit condition: a zone is not finished while its debris is unaccounted for.',
    },
  },
  '6.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The agent', lines: ['Approved for the area and', 'materials — solvents attack', 'insulation, seals, markings'] },
        { title: 'The method', lines: ['Gentle: soft brushes, lint-free', 'cloths, vacuum, approved wipes', '— pressure wounds aged wiring'] },
        { title: 'The neighbours', lines: ['Mask what cleaning must not', 'touch; let areas dry before', 'remating or power'] },
        { title: 'The goal', lines: ['Clean is a condition, not an', 'appearance: no sticky, gritty', 'or conductive residue'] },
      ],
      footer: 'When approved cleaning cannot restore a run, the disposition is escalation — not stronger chemicals.',
    },
  },
  '6.4': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Stop the source', sub: 'The release ends before anything else begins' },
        { title: 'Contain the spread', sub: 'Limit where the fluid can travel' },
        { title: 'Protect, then clean', sub: 'Wiring protected; cleaning by the book' },
        { title: 'Judge the insulation', sub: 'Fluid × insulation family × exposure time — disposition by the data' },
        { title: 'Report the source', sub: 'So the leak is fixed and the event is recorded' },
      ],
      footer: 'Fuel changes the priorities: ignition sources controlled and the safety procedure followed before any cleaning.',
    },
  },
  '6.5': {
    kind: 'diagram',
    diagram: {
      kind: 'grid',
      items: [
        { n: 1, title: 'Supports — clamps refitted and sound', here: true },
        { n: 2, title: 'Separation restored', here: true },
        { n: 3, title: 'Protection back in place', here: true },
        { n: 4, title: 'Cleanliness — debris gone, contamination cleaned', here: true },
        { n: 5, title: 'Connectors mated or protected', here: true },
        { n: 6, title: 'Records — damage found, old or new, recorded', here: true },
      ],
      footer: 'The close-out look enforces the rule — and the handover carries the zone’s truth across shifts.',
    },
  },

  // ——— Module 7 ———
  '7.1': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Find', sub: 'DET at DET standard: polished flat, conductor showing, clamp off its witness marks' },
        { title: 'Secure and assess', sub: 'Circuit identified from wire numbers and diagram; damage measured against SWPM criteria' },
        { title: 'Repair the wire', sub: 'Standard repair for its type and damage; identification restored' },
        { title: 'Repair the geometry', sub: 'Clamp refitted at its station, clearance restored and verified, edge protection checked' },
        { title: 'Record both halves', sub: 'Zone, run, damage, cause — and both halves of the remedy' },
      ],
      footer: 'Root cause — the underlying condition that produced the defect and will reproduce it if uncorrected.',
    },
  },
  '7.2': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Read before you clean', sub: 'Source, distribution, low points — photographs and notes first' },
        { title: 'Raise both findings', sub: 'The leak as its own finding; the zone’s condition as another' },
        { title: 'Clean by the approved method', sub: 'Only now can the wiring be judged' },
        { title: 'Judge material by material', sub: 'Insulation, connector, clamps and sleeving against the data’s criteria' },
        { title: 'Record one story', sub: 'Leak, contamination, cleaning, judgement, replacements — tied together' },
      ],
      footer: 'A condition-based decision: disposition from the inspected state against approved criteria, not from functional failure.',
    },
  },
  '7.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The condition', lines: ['Stated factually: heat-stiffened', 'insulation, fine cracking at a', 'bend, conductor not exposed'] },
        { title: 'The criteria', lines: ['What the data says for this', 'family, this zone, this extent —', 'and what deferral permits'] },
        { title: 'Legitimate deferral', lines: ['Formal only: recorded, time-', 'limited, monitoring stated,', 'visible to crews and mechanics'] },
        { title: 'Outside the criteria', lines: ['There is no decision to weigh —', 'only a repair to plan, with the', 'earliest realistic path offered'] },
      ],
      footer: 'An informal deferral is not a deferral; it is a concealment with good intentions.',
    },
  },
  '7.4': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Open and look — Module 0', sub: 'Wiring is a system; you are in daily contact with it' },
        { title: 'Name what you see — Module 1', sub: 'Gauge, insulation family, identification, shields, connectors' },
        { title: 'Recognise the mechanisms — Module 2', sub: 'Chafe, contamination, corrosion, heat' },
        { title: 'Inspect to the level — Module 3', sub: 'Light, access, cleaning in order; zonal thinking; the ICA as written' },
        { title: 'Restore and repair — Modules 4–5', sub: 'Separation, clamps, bends, drip loops; data open, no off-record substitutions' },
        { title: 'Close the zone — Module 6', sub: 'Swarf vacuumed, spill answered at source, close-out look, honest handover' },
        { title: 'Decide the finding — Module 7', sub: 'Criteria first, cause with damage, deferral only through procedure' },
      ],
      footer: 'EWIS discipline — the whole set of habits by which wiring is treated as a system across all maintenance work.',
    },
  },
};
