// src/lib/fam/insp1MediaParts/partD.ts
//
// Media das lições dos Módulos 6 e 7 do curso Aircraft Inspection One
// (insp1), no formato de página desenhada (molde do HF1/Balões/REGS):
// cada lição tem UM diagrama exacto desenhado pela casa a partir dos
// Key terms e do texto da própria lição. Em dúvida sobre direitos, a
// imagem não entra (regra da casa) — aqui são só diagramas de texto da
// casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_D: Record<string, Hf1MediaEntry> = {
  // ——— Module 6 ———
  '6.1': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'What did I actually find?', sub: 'Observation, plain and measurable — no interpretation smuggled in' },
        { title: 'What does the approved data say?', sub: 'A limit, a procedure, an allowable-damage criterion' },
        { title: 'What follows?', sub: 'Return to service, repair, replace, inspect further, defer by an approved process, or ground' },
      ],
      footer: 'Airworthy: conforming to approved design AND in a condition for safe operation. Uncertainty is not airworthiness.',
    },
  },
  '6.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Service limit', lines: ['The maximum wear or damage at which', 'a part may continue in service'] },
        { title: 'Allowable damage', lines: ['Damage the approved data permits to remain,', 'as-is or after a stated action, for a stated period'] },
        { title: 'Borderline result', lines: ['A measurement close enough to a limit that technique', 'and repeat measurement decide the outcome'] },
      ],
      footer: 'Record all three: the limit’s source, the method you used, and the value you found.',
    },
  },
  '6.3': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Is it covered?', sub: 'If the item is not in the approved deferral framework, there is no deferral' },
        { title: 'Are all its provisos met?', sub: 'Maintenance and operational conditions, read to the very end' },
        { title: 'Which repair interval category applies?', sub: 'The clock starts at discovery — expiry grounds the deferral' },
      ],
      footer: 'Stop at the first gate that fails: a deferral that cannot pass all three is a repair, not a debate.',
    },
  },
  '6.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Call NDT', lines: ['When the question is about', 'what you cannot see'] },
        { title: 'Call a second inspector', lines: ['When the risk sits in the judgement,', 'not the visibility — an independent conclusion, formed first'] },
        { title: 'Call MCC', lines: ['Maintenance control: when the decision has grown', 'beyond the aircraft in front of you'] },
      ],
      footer: 'Escalation is cheapest early — and the escalation, and its outcome, are part of the decision trail.',
    },
  },
  '6.5': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Commercial pressure', lines: ['Schedule, cost or operational influence', 'applied to a technical decision'] },
        { title: 'Your sentence', lines: ['“The finding is X, the data requires Y,', 'and that is the disposition I can sign.”'] },
        { title: 'Decision trail', lines: ['The recorded sequence of finding, data,', 'escalation and disposition — defensible later'] },
        { title: 'Release to service', lines: ['The signed attestation that maintenance and', 'inspection meet the required standard'] },
      ],
    },
  },
  '6.6': {
    kind: 'diagram',
    diagram: {
      kind: 'grid',
      items: [
        { n: 1, title: 'Hard landing', here: true },
        { n: 2, title: 'Lightning strike', here: true },
        { n: 3, title: 'Bird strike', here: true },
        { n: 4, title: 'Tail strike' },
        { n: 5, title: 'Severe turbulence / overspeed' },
        { n: 6, title: 'Conditional inspection — graduated scope' },
      ],
      footer: 'Each event writes its own inspection in the approved data: work its scope to the end, including the areas the event never seemed to touch.',
    },
  },
  '6.7': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Repair', lines: ['Work that restores a damaged item to an', 'acceptable condition under approved data'] },
        { title: 'Alteration (modification)', lines: ['A deliberate change to an aircraft from its original', 'or previously approved configuration'] },
        { title: 'Conformity', lines: ['Installed work matches its approved design data', 'in every defined respect'] },
        { title: 'Approved data', lines: ['The manuals, drawings and design documents approved', 'or accepted by the authority'] },
      ],
      footer: 'Two questions together: does the metal match the data, and does the record match the metal?',
    },
  },
  '6.8': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Find', sub: 'What did I find — observed and measured' },
        { title: 'Data', sub: 'What does the approved data say about exactly this' },
        { title: 'Decision', sub: 'What follows — stated in one factual sentence, and signed' },
      ],
      footer: 'Out loud, in that order, every time.',
    },
  },

  // ——— Module 7 ———
  '7.1': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Crew debrief', sub: 'The first inspection tool — listen for the throwaway line' },
        { title: 'Paper state', sub: 'Open deferrals, repeat defects, inspections falling due' },
        { title: 'Walk-around', sub: 'The exterior as a system, in your built sequence' },
        { title: 'Frame each finding', sub: 'Measure, identify, check the data — “do not know yet” keeps the aircraft in inspection' },
      ],
    },
  },
  '7.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Allowable-damage criteria', lines: ['The approved limits and conditions under which', 'structural damage may remain in service'] },
        { title: 'Intermittent defect', lines: ['A fault that appears irregularly and may be', 'absent during ground inspection'] },
        { title: 'Repeat defect', lines: ['The same or related defect recurring across flights,', 'indicating an unresolved cause'] },
      ],
      footer: '“It fixed itself” is not a disposition; it is the absence of one.',
    },
  },
  '7.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Assumed aircraft state', lines: ['The configuration and serviceability the deferral', 'framework presumes when allowing a defect to be deferred'] },
        { title: 'Traceability', lines: ['The documented identity and history that prove a part', 'is what it claims to be and within its approved life'] },
        { title: 'Characterisation', lines: ['Fully describing a finding’s type, extent and measurements', 'so a disposition can be made from the record'] },
      ],
      footer: 'Combined-defect traps are disarmed by reading the provisos all the way to the end.',
    },
  },
  '7.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Active leak', lines: ['Fluid escaping at an observable rate — as distinct', 'from a stain or an allowable weep'] },
        { title: 'Grounding disposition', lines: ['A decision that an aircraft may not fly', 'until a stated condition is rectified'] },
        { title: 'Recovery plan', lines: ['The organisational plan — spares, labour, rebooking —', 'that follows a grounding decision'] },
      ],
      footer: 'Communicate early: said at the start it is information; said at departure time it is an ambush.',
    },
  },
  '7.5': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Acceptance survey', lines: ['The combined records and physical inspection when an', 'aircraft changes operator, owner or lease'] },
        { title: 'Certified summary', lines: ['A signed, authoritative statement of a component’s', 'times and history from an approved organisation'] },
        { title: 'Trend', lines: ['Change in a measured condition across successive inspections,', 'judged from data and images — not descriptions'] },
        { title: 'Vertical-acceleration exceedance', lines: ['A recorded load event beyond defined limits — evidence', 'that a conditional inspection was required'] },
      ],
      footer: 'Accept nothing on adjectives: serial numbers, measurements, images and certified history are the vocabulary of acceptance.',
    },
  },
  '7.6': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Debrief, paper, walk-around', sub: 'The arrival as one inspection, not three errands' },
        { title: 'Characterise', sub: 'Location, character, extent — the finding fully described' },
        { title: 'Measure', sub: 'Against the limit, by the method the data assumes' },
        { title: 'Decide', sub: 'And when story and metal disagree, believe the metal — then do the paperwork honestly' },
      ],
    },
  },
  '7.7': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Release it', lines: ['The condition conforms to the approved data, or sits within', 'its stated limits — measured, and recorded as exactly that'] },
        { title: 'Defer it', lines: ['Only through the approved framework: covered, every proviso', 'met, category known and running from discovery'] },
        { title: 'Ground it', lines: ['Beyond limits, not covered by any approved path, or unknown', 'where the data requires it to be known'] },
      ],
      footer: 'Grounding is not the failure of the system; it is the system working at the exact moment it was built for.',
    },
  },
};
