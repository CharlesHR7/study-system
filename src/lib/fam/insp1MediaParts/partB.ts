// src/lib/fam/insp1MediaParts/partB.ts
//
// Media das lições dos Módulos 2 e 3 do curso Aircraft Inspection One
// (insp1), no formato de página desenhada (molde do HF1/Balões/REGS):
// cada lição tem UM diagrama exacto desenhado pela casa a partir dos
// Key terms e do texto da própria lição. Em dúvida sobre direitos, a
// imagem não entra (regra da casa) — aqui são só diagramas de texto da
// casa, sem fontes externas. (A fotografia da lição 2.7 está registada
// em insp1Media.ts.)

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_B: Record<string, Hf1MediaEntry> = {
  // ——— Module 2 ———
  '2.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'General Visual Inspection (GVI)', lines: ['Examination for obvious damage, failure', 'or irregularity — a surveillance task'] },
        { title: 'Touching distance', lines: ['Close enough to reach the surface', 'being examined'] },
        { title: 'Normally available lighting', lines: ['The light the environment ordinarily provides,', 'supplemented by a torch where shadows hide detail'] },
      ],
      footer: 'Distance, lighting and access define what you may honestly sign for.',
    },
  },
  '2.2': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Detailed Inspection (DET)', lines: ['An intensive, close visual examination of a specific item against criteria'] },
        { title: 'Access procedure', lines: ['The opening, removal or displacement the task specifies so the item can be examined — and the close-out after it'] },
        { title: 'Criteria', lines: ['The written accept, repair or reject standards against which a finding is judged'] },
      ],
      footer: 'Specific means specific: inspecting the wrong fitting carefully is still inspecting the wrong fitting.',
    },
  },
  '2.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Special Detailed Inspection (SDI)', lines: ['An intensive examination of a specific item', 'using special techniques or equipment'] },
        { title: 'Non-destructive testing (NDT)', lines: ['Examination methods that assess', 'condition without damaging the part'] },
        { title: 'Indication', lines: ['A signal or response from a technique,', 'evaluated against acceptance criteria'] },
      ],
      footer: 'Before starting: procedure, technique, equipment, qualified person — calibration checked up front.',
    },
  },
  '2.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Operational check', lines: ['Does it work?', 'An item fulfils its purpose — no quantitative measurement'] },
        { title: 'Functional check', lines: ['How well does it work?', 'A quantitative check against specified limits'] },
        { title: 'As-found result', lines: ['The value or behaviour recorded', 'before any adjustment or repair'] },
      ],
    },
  },
  '2.5': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Zone', lines: ['A defined, bounded area used', 'to organise inspection tasks'] },
        { title: 'CPCP', lines: ['Corrosion Prevention and Control Programme:', 'find, treat, protect and report, on a cycle'] },
        { title: 'EWIS', lines: ['Electrical Wiring Interconnection System —', 'wiring treated as a system in its own right'] },
        { title: 'Fuel tank safety', lines: ['Protecting the design features that keep', 'fuel vapour and ignition apart'] },
      ],
      footer: 'Three questions before you start: what level, what subject or zone, what theme rules?',
    },
  },
  '2.6': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Penetrant (PT)', lines: ['Capillary action and a developer reveal', 'defects open to the surface — any non-porous material'] },
        { title: 'Magnetic particle (MT)', lines: ['Flux leakage at a flaw collects particles', 'into an indication — ferromagnetic materials only'] },
        { title: 'Eddy current (ET)', lines: ['Disturbances in induced currents find cracks,', 'thickness and material-condition change'] },
      ],
      footer: 'An indication is data — and so is its absence, if the method was given a fair chance to find something.',
    },
  },
  '2.8': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Level', sub: 'GVI, DET or SDI — how close, what technique' },
        { title: 'Subject', sub: 'The named item, or the bounded zone' },
        { title: 'Theme', sub: 'Structural, CPCP, EWIS or fuel-tank rules' },
        { title: 'Technique', sub: 'Confirmed, with the qualified person and calibration, before you start' },
      ],
      footer: 'Read the task’s grammar before you touch the aircraft.',
    },
  },

  // ——— Module 3 ———
  '3.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Directed light', lines: ['Aimed light from a torch or lamp', 'used to examine a specific surface'] },
        { title: 'Raking light', lines: ['Light at a low, oblique angle, so surface', 'defects cast shadows and stand out'] },
        { title: 'Contrast', lines: ['The difference in brightness or colour that lets', 'the eye separate a defect from its background'] },
      ],
      footer: 'First pass general light to learn the area; second pass low and raking to interrogate it.',
    },
  },
  '3.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Inspection mirror', lines: ['Views surfaces outside the direct line of sight —', 'orient on a known feature first'] },
        { title: 'Magnification', lines: ['Optical enlargement that resolves what a mark is:', 'crack, scratch, stain or casting mark'] },
        { title: 'Access', lines: ['The positioning, opening and removal that make', 'an item genuinely available to inspect'] },
      ],
      footer: 'Clean before you magnify — enlarging dirt only enlarges doubt.',
    },
  },
  '3.3': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Hands off, torch on', sub: 'The dirt is evidence — read it before anything is wiped' },
        { title: 'Walk the trail', sub: 'To its highest, furthest-forward origin' },
        { title: 'Compare sides', sub: 'And with the area’s own appearance at the last look' },
        { title: 'Note colour and wetness', sub: 'Wet or dry, fresh or old, single or repeated' },
        { title: 'Photograph the significant ones', sub: 'The as-found condition, preserved before the rag erases it' },
      ],
    },
  },
  '3.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Controlled cleaning', lines: ['Cleaning in a planned sequence that reveals', 'sources and condition instead of redistributing contamination'] },
        { title: 'Fretting', lines: ['Wear at a contacting interface under small relative', 'movement — first visible as fine debris at the joint'] },
        { title: 'Maintenance-induced damage', lines: ['Damage caused by maintenance activity itself,', 'including incorrect cleaning methods'] },
      ],
      footer: 'Read it, clean it, then inspect it — in that order, and only in that order.',
    },
  },
  '3.5': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Close visual', lines: ['Examination at short range, aids as required,', 'where condition is assessed feature by feature'] },
        { title: 'Allowable damage', lines: ['Damage the applicable data permits to remain', 'in service, within stated type, size and location limits'] },
        { title: 'Disposition', lines: ['The recorded decision on a finding — always', 'per the approved data'] },
      ],
      footer: 'Distance to find, close visual to judge, touch to confirm — then the criteria decide.',
    },
  },
  '3.6': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Depth gauge', lines: ['Reads the depth of a depression or recess', 'against a straight reference edge'] },
        { title: 'Comparator', lines: ['A graduated scale used to size fine features', 'such as crack width or pit diameter'] },
        { title: 'Sound metal', lines: ['Undamaged, uncorroded material — the surface', 'from which true remaining dimensions are measured'] },
        { title: 'Foreshortening', lines: ['The apparent shortening of a feature in a', 'photograph taken at an angle instead of square-on'] },
      ],
      footer: 'The three numbers: length, depth, location — and count and spread where they apply.',
    },
  },
  '3.7': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Sound', lines: ['Judged against the known-normal of that aircraft', 'and that system — a growl is a finding in audio form'] },
        { title: 'Smell', lines: ['Adaptation fades it within minutes:', 'the first breath at the door is the most valuable one'] },
        { title: 'Touch and movement', lines: ['Lost motion: free movement in a control path before', 'the driven surface responds — felt, then measured'] },
      ],
      footer: 'Every sense’s finding is promoted to the eye’s standard: located, measured where it can be, written down.',
    },
  },
  '3.8': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Distance, close, touch', sub: 'Wide net, judgement look, confirming hand' },
        { title: 'Read', sub: 'The dirt first — trails point to sources' },
        { title: 'Clean', sub: 'In controlled sequence, by approved methods only' },
        { title: 'Inspect', sub: 'The clean surface, as a fresh act' },
        { title: 'Measure', sub: 'In the grammar of the data, from sound metal' },
        { title: 'Judge and record', sub: 'Against written criteria — number, criteria, record' },
      ],
    },
  },
};
