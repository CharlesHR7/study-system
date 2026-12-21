// src/lib/fam/dgr1MediaParts/partA.ts
//
// Media das lições dos Módulos 0, 1 e 2 do curso Dangerous Goods One
// (dgr1), no formato de página desenhada (molde do HF1/Balões/REGS):
// cada lição tem UM diagrama exacto desenhado pela casa a partir dos
// Key terms e do texto da própria lição. Em dúvida sobre direitos, a
// imagem não entra (regra da casa) — aqui são só diagramas de texto
// da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_A: Record<string, Hf1MediaEntry> = {
  // ——— Module 0 ———
  '0.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Dangerous goods (DG)', lines: ['Articles or substances capable of posing a risk to health, safety, property or the environment when transported'] },
        { title: 'HAZMAT', lines: ['The United States term for the same matter', 'Hazardous materials, 49 CFR'] },
        { title: 'CBTA', lines: ['Competency-based training and assessment', 'The framework of regulated dangerous-goods training'] },
      ],
      footer: 'This course is study and professional development — it is not that regulated training, and it issues no certificate.',
    },
  },
  '0.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'State variation', lines: ['A binding difference a country adds to the international baseline'] },
        { title: 'Operator variation', lines: ['An additional restriction an individual operator imposes'] },
        { title: 'Review stamp', lines: ['The date on this course recording when its content was last checked against the official sources'] },
      ],
      footer: 'Universal first, regional always: check the current rule for your region, then your operator’s page on it.',
    },
  },
  '0.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Hidden dangerous goods', lines: ['Dangerous goods not declared or not recognisable as such from the description of the shipment', 'The paperwork says “aircraft part” — the object says otherwise'] },
        { title: 'Subsidiary risk', lines: ['An additional hazard class a substance meets besides its primary class', 'Oxygen: primary 2.2, subsidiary 5.1'] },
      ],
      footer: 'Before anything leaves your bench for transport, ask what is in it, on it, or still inside it.',
    },
  },
  '0.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Orange Book', lines: ['The UN Recommendations on the Transport of Dangerous Goods', 'Origin of the nine-class system'] },
        { title: 'Technical Instructions (ICAO Doc 9284)', lines: ['The international air-transport baseline, transposed into national law'] },
        { title: 'ERG', lines: ['The Emergency Response Guidebook (PHMSA), free of charge', 'The first-response reference of Module 6'] },
      ],
      footer: 'One system, many laws, named sources — on the day it matters, the primary text is the only version that counts.',
    },
  },

  // ——— Module 1 ———
  '1.1': {
    kind: 'diagram',
    diagram: {
      kind: 'grid',
      items: [
        { n: 1, title: 'Explosives' },
        { n: 2, title: 'Gases' },
        { n: 3, title: 'Flammable liquids' },
        { n: 4, title: 'Flammable solids; spontaneous combustion; dangerous when wet' },
        { n: 5, title: 'Oxidising substances and organic peroxides' },
        { n: 6, title: 'Toxic and infectious substances' },
        { n: 7, title: 'Radioactive material' },
        { n: 8, title: 'Corrosive substances' },
        { n: 9, title: 'Miscellaneous dangerous substances and articles' },
      ],
      footer: 'The number is an address, not a ranking: Class 1 is not “more dangerous” than Class 9 by virtue of its number.',
    },
  },
  '1.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Class 1 — Explosives', lines: ['Orange diamond, exploding-bomb symbol', 'Divisions 1.1 to 1.6', 'Recognition level only in this course'] },
        { title: 'Class 2 — Gases', lines: ['2.1 Flammable — red, flame', '2.2 Non-flammable, non-toxic — green, gas cylinder', '2.3 Toxic — white, skull and crossbones', 'No packing group'] },
        { title: 'Class 3 — Flammable liquids', lines: ['Red diamond, flame symbol', 'Classified principally by flash point'] },
      ],
      footer: 'Flash point: the lowest temperature at which a liquid gives off vapour that can be ignited by a test flame.',
    },
  },
  '1.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Class 4 — Solids family', lines: ['4.1 Flammable solids — red-and-white stripes, flame', '4.2 Liable to spontaneous combustion — red below, white above', '4.3 Dangerous when wet — blue, flame'] },
        { title: 'Class 5 — Oxygen family', lines: ['5.1 Oxidisers — yellow, flame over circle: yield oxygen, feed combustion', '5.2 Organic peroxides — red above, yellow below: thermally unstable'] },
        { title: 'Class 6 — Toxic family', lines: ['6.1 Toxic substances — white, skull and crossbones', '6.2 Infectious substances — white, biohazard symbol: contain pathogens'] },
      ],
    },
  },
  '1.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Class 7 — Radioactive material', lines: ['Trefoil symbol, yellow or white label', 'Recognition level only in this course'] },
        { title: 'Class 8 — Corrosives', lines: ['White top half, black bottom half', 'Severely damage living tissue, or materially damage goods or the aircraft, by chemical action'] },
        { title: 'Class 9 — Miscellaneous', lines: ['White diamond, black vertical stripes in the upper half', 'Dangers not covered by Classes 1 to 8 — lithium batteries, dry ice, magnetised material'] },
      ],
    },
  },
  '1.5': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Packing group', lines: ['I — great danger', 'II — medium danger', 'III — minor danger', 'Not used by Classes 1, 2 and 7'] },
        { title: 'UN number / proper shipping name', lines: ['The four-digit identifier and the regulated name of a substance or article', 'An identity and a cross-reference — it carries no quantity limits in this course'] },
        { title: 'GHS pictogram', lines: ['Red-bordered workplace/supply symbol of the Globally Harmonized System', 'Related to transport labels, never a substitute for them'] },
      ],
      footer: 'How dangerous, within its class? The packing group. Which substance, exactly? The UN number and proper shipping name.',
    },
  },

  // ——— Module 2 ———
  '2.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Primary risk', lines: ['The assigned class of the substance', 'Shown on the label WITH its class or division number in the bottom corner'] },
        { title: 'Subsidiary risk', lines: ['An additional hazard the substance also meets', 'Shown on its own diamond WITHOUT a class number — the missing number is the code'] },
        { title: 'The working example — UN 1072', lines: ['Compressed oxygen: primary 2.2, green, gas cylinder', 'Subsidiary 5.1 oxidiser, yellow, flame over circle, no number'] },
      ],
      footer: 'Both labels are real. The numbered one leads; the unnumbered one warns.',
    },
  },
  '2.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Identity marks', lines: ['Proper shipping name and UN number on the package', 'The UN number is the index key of the whole system'] },
        { title: 'Specification marks', lines: ['The coded mark certifying a packaging’s tested performance', 'A packaging with no mark where one is required silently voids the certification'] },
        { title: 'Handling marks', lines: ['Two arrows pointing up, on opposite vertical faces: this side up', 'Keep dry, temperature limits — small instructions that cost a great deal to ignore'] },
      ],
      footer: 'Name, number, arrows — check the three in one glance before a package moves.',
    },
  },
  '2.4': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Lithium battery mark', lines: ['Rectangular mark, red hatched border, battery pictogram and a space for the UN number(s)'] },
        { title: 'Limited-quantity mark', lines: ['Square-on-point, black above and below, white in the middle', 'The centred “Y” is the air-transport variant — without the Y, it does not fly'] },
        { title: 'Magnetized-material label', lines: ['Blue-and-white: a compass deflected by a magnet — the contents can disturb the aircraft’s compass systems'] },
        { title: 'Cargo Aircraft Only label', lines: ['Orange, aircraft silhouette: forbidden on passenger aircraft', 'It does not describe the contents; it restricts the aircraft'] },
      ],
    },
  },
  '2.5': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'The inherited label', lines: ['A reused box or drum still wearing the labels of its previous contents'] },
        { title: 'The silent label', lines: ['Faded, torn, oil-soaked, painted over, or hidden — a label that cannot be read is absent'] },
        { title: 'The lone label', lines: ['The primary diamond present, the subsidiary-risk label missing — half the hazard declared'] },
        { title: 'The wrong aircraft', lines: ['A Cargo Aircraft Only package routed toward a passenger flight'] },
        { title: 'The naked package', lines: ['A correct label, no proper shipping name, no UN number — a warning without an address'] },
      ],
      footer: 'The response to every finding: stop, do not accept or move the package as identified, and escalate.',
    },
  },
};
