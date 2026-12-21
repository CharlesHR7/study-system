// src/lib/fam/wops1MediaParts/partB.ts
//
// Media das lições dos Módulos 4 a 7 do curso Winter Operations One
// (wops1), no formato de página desenhada (molde do HF1/Balões/REGS):
// cada lição tem UM diagrama exacto desenhado pela casa a partir dos
// Key terms e do texto da própria lição. Só diagramas de texto da casa
// nesta parte — sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_B: Record<string, Hf1MediaEntry> = {
  // ——— Module 4 ———
  '4.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'What it is', lines: ['An ESTIMATE from testing', 'and tables — for specified', 'conditions only', 'The moment formation', 'begins, the time is over'] },
        { title: 'What it is not', lines: ['Not an extension,', 'not a target, not a', 'permission', 'The conservative end is', 'the planning number'] },
        { title: 'What it assumes', lines: ['A clean start, the stated', 'concentration, the full', 'quantity — a diluted mix', 'or a skipped area voids', 'it before the clock starts'] },
      ],
      footer: 'The surface check — not the clock — is the proof of cleanliness.',
    },
  },
  '4.2': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Fluid and concentration', sub: 'The fluid actually applied, at the mixture actually used' },
        { title: 'Outside air temperature', sub: 'Now — and watched, because a falling temperature crosses cells' },
        { title: 'Precipitation type', sub: 'Snow, drizzle, rain, pellets — each its own part of the table' },
        { title: 'Intensity', sub: 'From the approved source — visibility in snow, not how it feels on the ramp' },
        { title: 'Read the cell', sub: 'Where the four facts meet — for this departure, every time' },
      ],
      footer: 'Some weather has no cell: no holdover time exists is a complete operational answer.',
    },
  },
  '4.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The check', lines: ['Critical — or approved', 'representative — surfaces,', 'within the time the', 'programme specifies', 'Prediction ends;', 'observation begins'] },
        { title: 'Who, and from where', lines: ['Written down in the', 'programme: the person,', 'the place, the surfaces,', 'the lighting, the window', 'Wrong person or too', 'early is not the check'] },
        { title: 'Tactile settles it', lines: ['Where clear ice is the', 'threat, the hand feels', 'what floodlights hide:', 'the edge of an ice sheet'] },
        { title: 'A failed check', lines: ['One outcome: no takeoff', 'Return, re-treat, and the', 'whole cycle begins again', 'No partial credit'] },
      ],
    },
  },
  '4.4': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Expired', lines: ['The holdover time has run out before takeoff — even by a minute, even at the runway'] },
        { title: 'Contaminated', lines: ['The check finds adhering contamination, or cannot confirm the surfaces clean'] },
        { title: 'Failed', lines: ['The fluid shows visible failure at any point, whatever the clock says'] },
        { title: 'Out-of-category', lines: ['The weather has moved outside the category, or below the fluid’s limits, the treatment assumed'] },
        { title: 'In doubt', lines: ['Jet blast, shed snow, slush spray, a long unexplained delay — any event that puts the treated state in doubt'] },
      ],
      footer: 'A short, closed list — not a judgement call. After re-treatment, nothing carries over: new clock, new report, new check.',
    },
  },
  '4.5': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'The de-ice report — fixed content', lines: ['Fluid type · concentration or mixture · the time the FINAL application began · the post-treatment check result'] },
        { title: 'One agreed language', lines: ['The clock reference and phraseology the programme specifies — a number without its reference is a riddle'] },
        { title: 'The anti-icing code must not drift', lines: ['‘Type IV, standard mix, just now’ is not a report — ‘just now’ is not a time'] },
        { title: 'Until the wheels leave the ground', lines: ['Failure seen in taxi-out, weather thickening, slush sprayed — reported by the fastest channel, before rotation'] },
      ],
    },
  },

  // ——— Module 5 ———
  '5.1': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Brief the start', sub: 'Preheat done · power source · attempt limits · abort criteria · who calls the abort' },
        { title: 'Protect the APU first', sub: 'Inlet and exhaust cleared, doors proven — it carries the morning: heat, power, air' },
        { title: 'Crank within limits', sub: 'Defined cranking limits and rest periods — extra attempts spend the battery and the starter' },
        { title: 'Watch the parameters', sub: 'Slow acceleration, a hung start, odd temperatures — abort at the agreed line' },
        { title: 'Warm up, then prove', sub: 'Oil in band, hydraulics exercised, controls through full travel — no ice bridging the gaps' },
      ],
    },
  },
  '5.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'A low-friction world', lines: ['Compacted snow and ice:', 'a fraction of summer grip', 'Slower, earlier, gentler —', 'plan the stop first'] },
        { title: 'Blast becomes a weapon', lines: ['Whiteout, ice chunks,', 'contamination blown onto', 'a treated aircraft', 'Never in the blast path'] },
        { title: 'Equipment loosens', lines: ['Chocks skate, cones blow', 'over, cables stiffen', 'Re-secure what the', 'season loosens'] },
        { title: 'Walking is an operation', lines: ['More injuries from falls', 'than from any machine', 'Footwear, short steps,', 'hands free, loads safe'] },
      ],
    },
  },
  '5.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The runway report', lines: ['Contamination type and', 'depth, treated state,', 'braking action — inputs', 'to a decision'] },
        { title: 'Words with meanings', lines: ['Good, medium, poor are', 'standardised assessments', '‘Poor’ is data, not a', 'challenge to skill'] },
        { title: 'Reports age', lines: ['An hour-old report in', 'worsening snow describes', 'a runway that no', 'longer exists'] },
        { title: 'Your surfaces too', lines: ['Taxiway slush, apron ice,', 'the snowbank at the turn', 'Reported honestly — a', 'departure can be lost there'] },
      ],
      footer: 'An open runway is not a promise — the type’s performance and limitation data makes the call, with the report as its input.',
    },
  },
  '5.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Traction first', lines: ['Cleared paths, the right', 'equipment, lower speeds,', 'wider turns — every stop', 'started early, finished gently'] },
        { title: 'Turns and slopes', lines: ['Where tows are lost:', 'jackknife, gear stress,', 'the slide steering', 'cannot correct'] },
        { title: 'One channel', lines: ['Driver, brake operator,', 'wing walkers — agreed', 'stop signals, because ice', 'allows no last metre'] },
        { title: 'After the move', lines: ['Spray, packed snow, slush', 'on brakes: re-check, and', 'retell the holdover story', 'Treat after final positioning'] },
      ],
    },
  },
  '5.5': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Water is the saboteur', lines: ['Potable, drains, lavatory,', 'grey water: drain it,', 'service it, verify the', 'heaters — by the procedure'] },
        { title: 'Proven, not assumed', lines: ['Ice plugs hide at outlets', 'and low points', 'Verify flow: water runs,', 'air moves, mast clear'] },
        { title: 'Servicing close-out', lines: ['Right fluid for the', 'temperature; panels kept', 'shut against the snow;', 'a physical pull on each'] },
        { title: 'Fuel traps', lines: ['Snow at open caps,', 'sumps drained after', 'fuelling in precipitation,', 'a cloudy sample is a stop'] },
      ],
      footer: 'Close every servicing task with proof: flow seen, panel pulled, sample clear, drain verified.',
    },
  },

  // ——— Module 6 ———
  '6.1': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Discomfort', sub: 'Heat leaving faster than the body replaces it' },
        { title: 'Clumsiness', sub: 'Hands cool — numb fingers cannot perform a tactile check' },
        { title: 'Shivering', sub: 'The body fighting back, attention already spent' },
        { title: 'Hypothermia · frostnip · frostbite', sub: 'At the core and at the extremities — reportable, like any other unfitness' },
      ],
      footer: 'PPE is specified like equipment: the wrong glove is a hazard in both directions — too thin, the hand fails; too thick, the task fails.',
    },
  },
  '6.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The schedule trap', lines: ['Winter delay recovered', 'from the safety steps:', 'the shortened check, the', 'optimistic holdover'] },
        { title: 'Invisible rushing', lines: ['Small efficiencies that', 'feel like professionalism', 'The defence is procedural:', 'fixed steps, fixed criteria'] },
        { title: 'The ordering', lines: ['The flight can be late;', 'the aircraft cannot be', 'contaminated', '‘The aircraft is not ready,', 'because…’ — then the fact'] },
      ],
      footer: 'Leaders set the exchange rate: what a supervisor praises in January is what the ramp does in February.',
    },
  },
  '6.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'One picture', lines: ['Fluid and clock, snag and', 'servicing, slot and limits', '— fragments in different', 'heads, assembled by talk'] },
        { title: 'Phraseology', lines: ['Compression with a', 'checksum: the fixed format', 'carries the elements that', 'feel obvious — and the', 'readback catches the rest'] },
        { title: 'Bad news first', lines: ['The message that changes', 'a decision outranks the', 'one that confirms a plan', 'Sent when seen, flat', 'and fast'] },
        { title: 'Silence is a message', lines: ['An expected report that', 'does not arrive is itself', 'an alarm — chase it;', 'never assume it favourable'] },
      ],
    },
  },
  '6.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Darkness', lines: ['Frost’s sparkle vanishes;', 'clear ice reflects the', 'floodlights like clean,', 'wet skin'] },
        { title: 'Blowing snow', lines: ['The far wing and the tail', 'leave the visible world', 'Approved alternatives —', 'never extrapolation'] },
        { title: 'People vanish too', lines: ['Walkers, equipment, path', 'edges: lighting, hi-vis,', 'defined routes, positive', 'communication first'] },
        { title: 'The small hours', lines: ['Circadian low, the coldest', 'temperatures, the thinnest', 'staffing — counters sized', 'for this shift'] },
      ],
      footer: 'At night, upgrade the check, never the confidence.',
    },
  },
  '6.5': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'They multiply', lines: ['The body spends reserves', 'on staying warm, leaving', 'less for staying alert —', 'and the tired worker is', 'the last to know'] },
        { title: 'Omission errors', lines: ['The step skipped, the', 'message not chased, the', 'second wing not walked,', 'the wrong row of the table'] },
        { title: 'Declare it', lines: ['Fatigue reported like a', 'snag — early, factually,', 'without penalty — or the', 'system gets silence', 'and the errors'] },
      ],
      footer: 'Protect the last departure like the first: the 05:40 standard is the 17:40 standard.',
    },
  },

  // ——— Module 7 ———
  '7.1': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: '05:10 — Arrive and assess', sub: 'Minus fourteen, snow since 04:00: frost, fresh snow, cold-soaked fuel, a battery that will need help — a list, planned from' },
        { title: '05:40 — Service in the cold order', sub: 'Water verified flowing · APU early for heat and power · fuel with caps disciplined, sumps clear · the weep judged against the manual' },
        { title: '06:15 — Treat, clock told honestly', sub: 'Snow over frost: two-step — heated Type I to clean, then Type IV; fluid, concentration and start time reported and read back' },
        { title: '06:35 — Check, taxi, decide', sub: 'Representative surfaces glossy, snow still melting in; elapsed time inside the conservative holdover, margin named' },
      ],
      footer: 'Arrive, assess, service, treat, report, check, decide — an uneventful takeoff is the entire point.',
    },
  },
  '7.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The case', lines: ['Treated correctly in', 'moderate snow — then the', 'flow breaks: four minutes', 'of holdover, three', 'aircraft ahead'] },
        { title: 'Option one', lines: ['Depart inside the minutes:', 'impossible — or after', 'expiry on ‘it looked fine’,', 'which replaces the system', 'with hope'] },
        { title: 'Option two', lines: ['Return for re-treatment:', 'a real cost, honestly', 'counted — and the only', 'option the rules offer'] },
      ],
      footer: 'Decided early, in the rule’s own words, returning is a taxi instruction — the cure for normalisation of deviance.',
    },
  },
  '7.3': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Power and heat first', sub: 'Preheat and external power arranged before the start attempts, not after the failures' },
        { title: 'The APU early', sub: 'Inlet cleared, unit started — heat and power for the rest of the recovery' },
        { title: 'Frost last, and late', sub: 'On a frost-point morning the wing re-frosts as it sits — treatment and departure are one event' },
        { title: 'Every call with its data', sub: 'Weeps measured against cold limits · battery proven by test · fuel frost against the written permission, area by area' },
      ],
      footer: 'Minus twenty-eight is a procedure, not a surprise.',
    },
  },
  '7.4': {
    kind: 'diagram',
    diagram: {
      kind: 'grid',
      items: [
        { n: 1, title: 'Clean aircraft — departs clean, or does not depart', here: true },
        { n: 2, title: 'Honest clocks — the surface is the truth', here: true },
        { n: 3, title: 'Closed loops — every handoff, or it did not happen', here: true },
        { n: 4, title: 'Fit people — the human is part of the aircraft’s state', here: true },
      ],
      footer: 'Four rules, in that order, for every winter departure of your career — the whole course fits in a coat pocket.',
    },
  },
};
