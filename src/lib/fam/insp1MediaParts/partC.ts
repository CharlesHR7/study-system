// src/lib/fam/insp1MediaParts/partC.ts
//
// Media das lições dos Módulos 4 e 5 do curso Aircraft Inspection One
// (insp1), no formato de página desenhada (molde do HF1/Balões/REGS):
// cada lição tem UM diagrama exacto desenhado pela casa a partir dos
// Key terms e do texto da própria lição. Em dúvida sobre direitos, a
// imagem não entra (regra da casa) — aqui são só diagramas de texto da
// casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_C: Record<string, Hf1MediaEntry> = {
  // ——— Module 4 ———
  '4.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Oleo / shock strut', lines: ['The energy-absorbing leg element — its condition', 'shows in extension, leakage and smooth travel'] },
        { title: 'Fretting', lines: ['Fine debris at a contacting joint under small', 'relative movement — looseness announcing itself'] },
        { title: 'Tie bolts', lines: ['The bolts that join the wheel halves —', 'their security is critical to wheel integrity'] },
      ],
      footer: 'The same top-to-bottom path on every leg, every time — and walk to the far side of the tyre.',
    },
  },
  '4.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'FOD', lines: ['Foreign object damage — harm caused by debris', 'entering or striking a component'] },
        { title: 'Cowl / nacelle', lines: ['The enclosure around the engine, whose panels', 'provide access and aerodynamic shape'] },
        { title: 'Drain mast / drain line', lines: ['A routed outlet that reveals internal leakage', 'at a known external point'] },
      ],
      footer: 'Read the intake as found: the pattern of damage and debris in the first minute is evidence.',
    },
  },
  '4.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Free play', lines: ['Movement at a surface or joint before the rest', 'of the system responds — compared against the limit'] },
        { title: 'Bellcrank', lines: ['A lever that changes', 'the direction of control motion'] },
        { title: 'Fairlead', lines: ['A guide that supports a cable where it passes', 'through or near structure'] },
      ],
      footer: 'Hinge by hinge, in a fixed order — and physically point at each one as you clear it.',
    },
  },
  '4.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Pillowing', lines: ['Skin bulging between fasteners — a classic sign', 'of corrosion product building up in a joint'] },
        { title: 'Doubler', lines: ['An added layer of material that reinforces', 'a local area of structure'] },
        { title: 'Striker plate', lines: ['The fixed fitting a latch engages —', 'whose wear shows how a door is seating'] },
      ],
      footer: 'A blocked drain rarely fails anything today; it writes the corrosion finding of two years from now.',
    },
  },
  '4.5': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Static port', lines: ['A flush opening that senses ambient air pressure —', 'clean, smooth and unobstructed, always'] },
        { title: 'Static wick', lines: ['A discharge point that bleeds static electricity', 'into the air — part of lightning and static protection'] },
        { title: 'Bonding jumper', lines: ['A conductive strap that keeps an electrical path', 'between parts that move relative to each other'] },
      ],
      footer: 'The final skin sweep happens at arm’s length — from five metres away, every probe looks serviceable.',
    },
  },
  '4.6': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Pitting', lines: ['Deep, narrow cavities beneath small surface', 'openings — the visible spot understates the depth'] },
        { title: 'Intergranular', lines: ['Attack along the grain boundaries inside the metal,', 'with little surface evidence'] },
        { title: 'Exfoliation', lines: ['That attack advanced: layers forced apart,', 'the surface lifting, swelling and flaking'] },
        { title: 'Galvanic', lines: ['The less noble of two dissimilar metals in contact', 'is consumed, given an electrolyte'] },
      ],
      footer: 'Never grade corrosion through its paint — blistering and powder are the damage reporting itself.',
    },
  },
  '4.7': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Expose', sub: 'Access and cleaning until the full extent is visible' },
        { title: 'Remove', sub: 'Blend out to sound metal, within the task’s allowance' },
        { title: 'Measure', sub: 'Depth and extent of what was lost, against the limits' },
        { title: 'Protect', sub: 'The full protective system restored, as the data specifies' },
        { title: 'Record', sub: 'Form, extent, measured depth, level, treatment, suspected source' },
      ],
      footer: 'Three tasks in one: remove the attack, restore the protection, feed the programme (CPCP).',
    },
  },
  '4.8': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Far side', sub: 'Of the wheel, of the gear — where the missed findings live' },
        { title: 'Inside', sub: 'The intake, read as found before anything is removed' },
        { title: 'Middle hinge', sub: 'Pointed at and cleared, in fixed order' },
        { title: 'Under the paint', sub: 'Open, clean to sound metal, measure — then judge' },
      ],
    },
  },

  // ——— Module 5 ———
  '5.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'What', lines: ['The component and the condition, in plain', 'observable terms — observation, not opinion'] },
        { title: 'Where', lines: ['Zone, side, panel or access, station or', 'reference feature, position within the part'] },
        { title: 'How much', lines: ['Size, length, depth, quantity, play or leakage', 'behaviour — as measured or observed'] },
      ],
      footer: 'A snag is written for two readers who will never see the aircraft as you saw it: the next mechanic, and the auditor.',
    },
  },
  '5.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'As-found condition', lines: ['The state of a defect when first observed,', 'before cleaning, adjustment or removal'] },
        { title: 'Scale reference', lines: ['An object or marker of known size placed in', 'a photograph so size can be judged'] },
        { title: 'Repeatability', lines: ['The quality of a measurement that lets another person,', 'using the same method, obtain the same result'] },
      ],
      footer: 'Record the value and the unit, the method and instrument, the conditions, and the location of the measurement.',
    },
  },
  '5.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Effectivity', lines: ['The stated applicability of data, tasks or parts', 'to particular aircraft, configurations or serial ranges'] },
        { title: 'Supersession', lines: ['The replacement of one part or document revision', 'by an approved successor'] },
        { title: 'Assessment', lines: ['The authorised engineering judgement', 'of a condition against applicable data'] },
      ],
      footer: 'Cite the document you actually used — and check effectivity before you quote it to anyone.',
    },
  },
  '5.4': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Names the discovery task', lines: ['Which inspection, task or check found it'] },
        { title: 'Locates precisely', lines: ['So a stranger can go straight to the defect'] },
        { title: 'Describes extent in observable terms', lines: ['Measured or observed — never an adjective alone'] },
        { title: 'Records relevant negatives', lines: ['What was inspected around it and found without defect'] },
        { title: 'States the disposition or next step', lines: ['Without inventing a cause, or borrowing a limit from memory'] },
      ],
      footer: 'The pattern behind every strong entry in the clinic.',
    },
  },
  '5.5': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'A complete snag first', sub: 'What, where, how much — no deferral rescues a vague entry' },
        { title: 'Assessment by the approved route', sub: 'Eligibility, conditions, time or usage limit, notification and placarding' },
        { title: 'A visible, open record', sub: 'Decision, basis, conditions and deadline — tracked, not closed' },
        { title: 'Managed to closure', sub: 'Rectified and closed with the same quality of entry that opened it' },
      ],
    },
  },
  '5.6': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Life-limited part', lines: ['A mandatory retirement life in hours, cycles or', 'calendar time — removed when the limit is reached'] },
        { title: 'Back-to-birth traceability', lines: ['A complete, certified record of a component’s life', 'from manufacture through every installation'] },
        { title: 'Airworthiness directive (AD)', lines: ['A mandatory regulatory requirement — compliance', 'must be shown in the records'] },
        { title: 'Status list', lines: ['The controlled summary showing the due state of', 'inspections, directives and life-limited items'] },
      ],
      footer: 'Check identity, history, compliance and currency — a missing link in the chain is the finding.',
    },
  },
  '5.7': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Phantom work', lines: ['A record entry for work that physical evidence', 'shows was not performed as described'] },
        { title: 'Orphan work', lines: ['Maintenance physically performed', 'but nowhere recorded'] },
        { title: 'Transparent amendment', lines: ['A correction that leaves the original entry legible', 'and is itself dated, signed and explained'] },
        { title: 'Discrepancy escalation', lines: ['The formal referral of a records conflict to', 'quality, engineering or the authority'] },
      ],
      footer: 'Freeze the state, compare the witnesses, escalate in writing — never reconcile paper to metal in silence.',
    },
  },
  '5.8': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'What', sub: 'The defect, named in observable terms' },
        { title: 'Where', sub: 'In the language of the aircraft' },
        { title: 'How much', sub: 'Quantified, as-found, with photographs that carry a scale' },
        { title: 'Against which data', sub: 'Effectivity checked before a limit is quoted' },
      ],
      footer: 'Write for the reader who is not you, on the night you are not there.',
    },
  },
};
