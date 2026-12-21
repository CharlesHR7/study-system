// src/lib/fam/wops1MediaParts/partA.ts
//
// Media das lições dos Módulos 0 a 3 do curso Winter Operations One
// (wops1), no formato de página desenhada (molde do HF1/Balões/REGS):
// cada lição tem UM diagrama exacto desenhado pela casa a partir dos
// Key terms e do texto da própria lição, ou uma fotografia verificada
// na Wikimedia Commons (autor e licença registados). Em dúvida sobre
// direitos, a imagem não entra (regra da casa).

import type { Hf1MediaEntry } from '../hf1Media';

const CC = 'https://commons.wikimedia.org/wiki/File:';

export const PART_A: Record<string, Hf1MediaEntry> = {
  // ——— Module 0 ———
  '0.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Contamination', lines: ['Frost, ice, snow or slush', 'adhering to a surface'] },
        { title: 'Cold-soaked', lines: ['Chilled to the ambient', 'temperature after standing'] },
        { title: 'Ground icing', lines: ['Ice forming while the', 'aircraft is on the ground'] },
        { title: 'Margin', lines: ['The spare capacity — time,', 'performance, attention —', 'each procedure assumes'] },
      ],
      footer: 'The hazards stack, they do not queue — each one eats a margin the others were counting on.',
    },
  },
  '0.2': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'What you cannot see can still kill', lines: ['Clear ice under snow · frost in flat light · ice formed in a long taxi', 'A casual glance is not a check — feel it, or use the representative surface'] },
        { title: 'Time is a contaminant too', lines: ['De-iced correctly — then waited, until the protection expired', 'Expired holdover or a failed final check: return, re-treat, start the clock again'] },
        { title: 'Pressure was present in every story', lines: ['The system protects the decision: clear rules, defined checks', 'The explicit right — and duty — of any crew member to stop the departure'] },
      ],
    },
  },
  '0.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Flight crew', lines: ['Owns the final decision', 'to depart, and the', 'contamination check', 'where assigned'] },
        { title: 'De-ice crew', lines: ['Owns the treatment:', 'fluid, method, coverage', '— and the report of', 'when the clock started'] },
        { title: 'Maintenance', lines: ['Owns the technical state:', 'cold-weather servicing,', 'inspections, winter', 'snag rectification'] },
        { title: 'Dispatch / operations', lines: ['Owns the plan: routing,', 'timing and the', 'honest schedule'] },
      ],
      footer: 'The handoffs are where winter duties fail — every handoff closes the loop: passed, repeated back, next owner named.',
    },
  },
  '0.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Intensity runs it', lines: ['How fast contamination', 'is arriving on the surface', 'Visibility in falling snow:', 'the field-expedient gauge'] },
        { title: 'Near zero is hardest', lines: ['Snow wettest, stickiest,', 'fastest to defeat a fluid', 'Freezing rain and drizzle', 'live in this band'] },
        { title: 'Forecast vs window', lines: ['The forecast sets the plan', 'The window decides the', 'departure — what is falling', 'now, at what rate'] },
      ],
      footer: 'When report and window disagree, the approved programme says which sources govern — never the more convenient one.',
    },
  },
  '0.5': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Assume contamination', sub: 'Until inspection — visual, and tactile where required — proves clean' },
        { title: 'Slow is fast', sub: 'Every shortcut has a longer version of itself waiting' },
        { title: 'Say it early, say it plainly', sub: 'What, where, how much — at the moment of seeing' },
        { title: 'Routine professionalism', sub: 'The same standard on the fortieth storm as on the first' },
      ],
      footer: 'Contaminated until proven clean — the whole mindset in one sentence.',
    },
  },

  // ——— Module 1 ———
  '1.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Cold soak', lines: ['The aircraft chilled', 'throughout to ambient', 'Metals contract · seals', 'stiffen · lubricants thicken'] },
        { title: 'Brittle behaviour', lines: ['Loss of toughness at', 'low temperature', 'Unusual resistance is', 'information, not an obstacle'] },
        { title: 'Condensation', lines: ['Cold metal meets warm,', 'moist air — water deposits', 'on and inside the aircraft', 'Freezes later · corrodes later'] },
      ],
      footer: 'Cold soak follows the aircraft indoors and uphill — the cold is a property of the aircraft, not of the parking spot.',
    },
  },
  '1.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Batteries', lines: ['A smaller battery in', 'deep cold — least power', 'available, most demanded', 'Preheat · external power ·', 'counted start attempts'] },
        { title: 'Oil', lines: ['Viscosity rises steeply', 'Cranks hard, circulates', 'slowly at the first start', 'Preheat makes it a', 'lubricant again'] },
        { title: 'Hydraulics', lines: ['Fluid thickens, actuators', 'slow, cold seals weep', 'Judge the weep against', 'the manual’s limits'] },
      ],
      footer: 'Everything with a fluid in it has a cold limit — never substitute a ‘similar’ fluid whose cold rating nobody has checked.',
    },
  },
  '1.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Freeze point', lines: ['Wax crystals begin to', 'form — filters and lines', 'restrict before the fuel', 'ever looks solid'] },
        { title: 'Water is the problem', lines: ['Condensation · refuelling', 'in snow · open vents', 'In the cold, water', 'becomes ice'] },
        { title: 'Cold fuel, frosty wing', lines: ['Chilled fuel cools the', 'skin above the tanks', 'Frost forms with the air', 'above zero'] },
        { title: 'Uplift', lines: ['How much, and when,', 'is a winter decision', 'Caps closed, sumps', 'drained, samples read'] },
      ],
    },
  },
  '1.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Hoar frost', lines: ['White, crystalline, opaque', 'Visible — and honest', 'about being there'] },
        { title: 'Clear ice', lines: ['Smooth and transparent', 'Nearly invisible,', 'especially under snow', 'The traitor: feel for it'] },
        { title: 'Cold-soaked fuel frost', lines: ['Forms over cold tanks,', 'air above freezing', 'Permitted only within', 'the written conditions', 'of the approved data'] },
      ],
      footer: 'Frost under fluid is still frost — the surface is clean before fluid protects it, never after.',
    },
  },
  '1.5': {
    kind: 'photo',
    src: '/figures/wops1/snow-removal-kc135.jpg',
    caption:
      'Airmen clearing storm snow from around a KC-135: snow is not one substance, and removing it starts with naming what is actually on the aircraft — dry, wet or slush.',
    credit: 'Air National Guard photo by Master Sgt. Mark C. Olsen',
    license: 'Public domain',
    page: CC + '108th Wing removes snow from Winter Storm Nemo 130209-Z-AL508-005.jpg',
  },

  // ——— Module 2 ———
  '2.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The shape is the lift', lines: ['Leading edge and forward', 'upper surface do the work', 'Roughness trips the flow', 'into separation'] },
        { title: 'The numbers', lines: ['Sandpaper roughness on', 'the leading edge:', 'maximum lift cut by', 'roughly a third'] },
        { title: 'Drag and weight', lines: ['Drag eats the engine-out', 'climb margin', 'Wet snow: hundreds of', 'kilograms on a large wing'] },
      ],
      footer: 'Rotation is where the bill arrives — the industry does not manage contamination, it prohibits it.',
    },
  },
  '2.2': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Critical surfaces — the defined list', lines: ['Wings · stabilisers · control surfaces — and, by type, propellers, inlets and other named areas', 'The list comes from the manufacturer and the approved programme; it is not debated on the ramp'] },
        { title: 'Control surfaces — the double risk', lines: ['Aerodynamic loss, plus ice in hinge gaps and balance bays restricting movement and changing balance'] },
        { title: 'The tail — its own respect', lines: ['A small wing in the downwash, often stalling first when contaminated — high, far, easy to under-inspect'] },
        { title: 'Representative surfaces', lines: ['Stand in for what cannot be reached — honest only if exposed the same way and actually examined'] },
      ],
    },
  },
  '2.3': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'The rule, one sentence', lines: ['No person shall take off, or attempt to take off, in an aircraft that has frost, ice or snow adhering to any of its critical surfaces'] },
        { title: '‘Adhering’ is the operative word', lines: ['Bonded or stuck to the surface — decided by the programme and the check, never by hope'] },
        { title: 'No de minimis', lines: ['Thin frost is contamination; the only exceptions are written ones, spelled out in the approved data'] },
        { title: 'It binds the whole chain', lines: ['Checker, treatment crew, dispatcher, flight crew — each can break it by omission, each has standing to enforce it'] },
      ],
    },
  },
  '2.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Upper wing', lines: ['Foreshortening hides', 'the coat; clear ice sits', 'invisible under snow', 'Platforms, rigs, touch'] },
        { title: 'Lower wing', lines: ['The forgotten surface:', 'fuel frost over the tanks,', 'slush frozen under flaps', 'and gear doors'] },
        { title: 'Leading edge wrap', lines: ['Upper curves into lower', 'Coverage and checks must', 'wrap it fully — the most', 'sensitive strip of all'] },
        { title: 'Light lies', lines: ['Glare, floodlight, flat', 'overcast, blowing snow', 'Change angle, change', 'distance, use the hand'] },
      ],
      footer: 'An uncheckable surface is not a clean surface — it is an unanswered question.',
    },
  },
  '2.5': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Engines', lines: ['Ice in the intake sheds', 'into the fan; snow starves', 'the APU inlet; ice on the', 'radome blinds the radar'] },
        { title: 'Probes and sensors', lines: ['Pitot, static, angle-of-', 'attack, temperature:', 'wrong airspeed, altitude,', 'stall cues'] },
        { title: 'Gear and brakes', lines: ['Snow packs wheel wells', 'and gear gaps; brakes', 'freeze after parking', 'in slush'] },
        { title: 'Covers', lines: ['The twin trap: contamination', 'in an uncovered probe —', 'or a cover left installed', 'Verify both, every time'] },
      ],
      footer: 'Hidden means scheduled, not lucky — every area here is on the approved winter check.',
    },
  },

  // ——— Module 3 ———
  '3.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Type I — the cleaner', lines: ['Thin, low-viscosity,', 'usually applied hot', 'Melts and flushes', 'contamination off', 'Endurance: minutes'] },
        { title: 'Type III — the middle', lines: ['Thickened, for aircraft', 'with lower rotation speeds', 'More endurance than I,', 'earlier shear-off', 'than II and IV'] },
        { title: 'Types II & IV — the protectors', lines: ['Thickened films that cling', 'and absorb precipitation', 'Type IV: the longest', 'endurance of the four', 'Shear off cleanly at takeoff'] },
      ],
      footer: 'Two jobs — de-icing removes, anti-icing protects. The tables choose the fluid, never station habit.',
    },
  },
  '3.2': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'One-step', sub: 'One fluid cleans and protects — light contamination, short taxi; the cleaning dilutes the protection' },
        { title: 'Two-step — step one: remove', sub: 'Heated Type I until the surface is verifiably clean' },
        { title: 'Two-step — step two: protect', sub: 'A fresh, undiluted Type II, III or IV film over the clean surface' },
        { title: 'The clock starts', sub: 'At the START of the final application — the first surface treated is the oldest' },
      ],
    },
  },
  '3.3': {
    kind: 'photo',
    src: '/figures/wops1/deicing-germanwings.jpg',
    caption:
      'A de-icing application in progress at Cologne/Bonn: fluid only works where it actually lands — complete, even coverage, leading edge wrap included, is the technique this lesson grades.',
    credit: 'Photo by Superbass',
    license: 'CC BY-SA 3.0',
    page: CC + 'Enteisung Germanwings 2013.jpg',
  },
  '3.4': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Glossy film', sub: 'Healthy — precipitation melting into the fluid on contact' },
        { title: 'Dullness', sub: 'The film is diluting, layer by layer' },
        { title: 'Snow sits on the surface', sub: 'No longer absorbed — failure announcing itself' },
        { title: 'Slush and ice bridging', sub: 'Protection over: the surface, not the clock, has spoken' },
      ],
      footer: 'Re-application means starting over — remove, verify clean, fresh film, new clock. Never top up a failed treatment.',
    },
  },
  '3.5': {
    kind: 'photo',
    src: '/figures/wops1/deice-rig-boom.jpg',
    caption:
      'A technician climbs into the bucket of a de-ice rig boom at Offutt AFB: a vehicle, a crane and a chemical plant in one moving machine — worked as a live work site, with the aircraft’s state agreed before spraying starts.',
    credit: 'U.S. Air Force photo by Delanie Stafford',
    license: 'Public domain',
    page: CC + 'Out of the snow, into the sky 150203-F-KS317-005.jpg',
  },
};
