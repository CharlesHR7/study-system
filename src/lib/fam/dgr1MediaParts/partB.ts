// src/lib/fam/dgr1MediaParts/partB.ts
//
// Media das lições dos Módulos 3, 4 e 5 do curso Dangerous Goods One
// (dgr1), no formato de página desenhada (molde do HF1/Balões/REGS):
// cada lição tem UM diagrama exacto desenhado pela casa a partir dos
// Key terms e do texto da própria lição. Em dúvida sobre direitos, a
// imagem não entra (regra da casa) — aqui são só diagramas de texto
// da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_B: Record<string, Hf1MediaEntry> = {
  // ——— Module 3 ———
  '3.1': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'The specimen — (UN symbol) 4G / Y30 / S / 24 · GB / 1234', lines: ['Shown in the lesson in text form, read group by group, left to right'] },
        { title: 'UN packaging symbol + type code', lines: ['The packaging belongs to the UN performance-tested system; the code names its kind and material'] },
        { title: 'The packing-group letter — X / Y / Z', lines: ['X covers packing groups I, II and III · Y covers II and III · Z covers III only', 'The letter is a ceiling'] },
        { title: 'Test data, year, country, maker', lines: ['What the design withstood — and a certification that can be followed back to a real maker and a real test regime'] },
      ],
      footer: 'The mark certifies a design, tested as a type — not your individual box, and not your packing job. Damage voids the statement.',
    },
  },
  '3.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Single packaging', lines: ['One receptacle that is itself the package — a drum, a jerrican, a cylinder'] },
        { title: 'Combination packaging', lines: ['Inner packagings (receptacles) inside one outer packaging; the outer is the package'] },
        { title: 'Overpack', lines: ['An enclosure holding one or more complete packages as a handling unit', 'Inner packages remain packages — their marks and labels must stay visible or be reproduced outside'] },
      ],
      footer: 'Could the inner object travel on its own, exactly as it is? If yes, it is an overpack; if it needs the outer to be a package at all, it is a combination.',
    },
  },
  '3.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Limited quantity (LQ)', lines: ['Dangerous goods in small inner packagings under a simplified, conditional regime', 'LQ mark — with a centred “Y” for air transport'] },
        { title: 'Excepted quantity (EQ)', lines: ['Very small amounts under a lighter regime earned by strict inner-packaging construction and package performance tests', 'EQ mark'] },
        { title: 'Relief', lines: ['A conditional reduction of requirements', 'Never a removal of the goods from the dangerous-goods system'] },
      ],
      footer: 'Read the mark as a claim, not a conclusion: this package claims a relief, on conditions.',
    },
  },
  '3.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The oxidiser and the flammable', lines: ['The oxidiser does not burn — it feeds burning, supplying the oxygen a fire needs', 'A fire with its own air supply'] },
        { title: 'The acid and the base', lines: ['Both wear the Class 8 diamond — same label, opposite chemistry', 'Segregation cannot be read off class numbers alone'] },
        { title: 'The pairs that make gas, heat or escalation', lines: ['The question to learn: if these two leak into each other, what happens?'] },
      ],
      footer: 'Segregation table: the current binding grid of your region/operator — consulted before loading, never replaced by memory or distance alone.',
    },
  },
  '3.5': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Read his primary', sub: 'The numbered label leads the classification' },
        { title: 'Read his subsidiary', sub: 'The unnumbered label is a full hazard that happens to rank second' },
        { title: 'Read the other’s primary', sub: 'Four readings before any judgement' },
        { title: 'Read the other’s subsidiary', sub: 'Any one of the four can carry the incompatibility' },
        { title: 'Check the current segregation table', sub: 'Of your region and your operator, with all four in hand' },
      ],
      footer: 'Stop condition: a finding — including unresolved doubt — on which work halts and escalation replaces improvisation.',
    },
  },

  // ——— Module 4 ———
  '4.1': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Shipper and consignee', lines: ['Who offers the goods and who is to receive them — who answers at each end'] },
        { title: 'UN number and proper shipping name', lines: ['The identity of the goods — the same marks that must appear on the package itself'] },
        { title: 'Class or division, subsidiary risks, packing group', lines: ['The whole hazard, and the degree of danger the packing decisions were built on'] },
        { title: 'Quantity, type of packing, packing instruction reference', lines: ['The figures acceptance will verify — the packing was performed to a named instruction'] },
        { title: 'The signature', lines: ['The shipper’s signed certification: the moment a named person becomes answerable'] },
      ],
      footer: 'This course teaches you to read the declaration — never to sign it. Signing is the shipper’s own trained, authorised act.',
    },
  },
  '4.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Identity', lines: ['UN numbers, proper shipping names, classes — the regulated vocabulary, now in the crew’s hands'] },
        { title: 'Quantities and loading positions', lines: ['Where in the aircraft each item rests, so the crew knows which hold, which position is involved'] },
        { title: 'The special cases', lines: ['Goods restricted to cargo aircraft, items with subsidiary risks — anything the crew’s response depends on'] },
      ],
      footer: 'NOTOC: information for command — not a loading instruction, and not a copy of the declaration.',
    },
  },
  '4.3': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Document against rules', lines: ['The declaration complete, its fields consistent, its certification signed by the shipper'] },
        { title: 'Document against package', lines: ['UN number, name, class and quantity on the paper match the marks and labels on the packages'] },
        { title: 'Package against rules', lines: ['Labels correct and legible, subsidiary-risk labels present, packaging undamaged, special marks where they belong'] },
        { title: 'Restrictions against the flight', lines: ['State and operator variations respected; a Cargo Aircraft Only package flies cargo only'] },
      ],
      footer: 'Acceptance is binary: a shipment that fails any check is not accepted — performed only by trained, authorised staff.',
    },
  },
  '4.4': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Shipper', sub: 'Classifies, packs, marks, labels and declares — the signature attests all of it' },
        { title: 'Operator', sub: 'Verifies at acceptance and decides whether the shipment flies' },
        { title: 'Loader', sub: 'Loads what was accepted, where the load plan and segregation rules say' },
        { title: 'Crew', sub: 'Informed by the NOTOC, commands the aircraft knowing what is in the holds' },
        { title: 'Technician', sub: 'Prepares parts honestly, describes truthfully, stops the chain at his bench' },
      ],
      footer: 'Responsibility is not diluted by the chain’s length — and no link may borrow another link’s authority.',
    },
  },
  '4.5': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Stop', sub: 'Do not load it, do not move it onward' },
        { title: 'Quarantine', sub: 'Physically separated, identified as held, outside the transport flow' },
        { title: 'Escalate', sub: 'Both statements of the fact, exactly as found, to the trained and authorised person' },
      ],
      footer: 'Never correct the declaration, never re-label the package, never sign to make them agree: a shipment whose identity cannot be verified does not travel.',
    },
  },

  // ——— Module 5 ———
  '5.1': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'The generic description', lines: ['“Aircraft part”, “equipment”, “samples” — a description that could be true of anything tells the reader nothing'] },
        { title: 'The object that is a container', lines: ['Fuel components, engines, torches, refrigeration units — objects built to hold fuel, gas or chemicals may still be holding them'] },
        { title: 'The kit inside the box', lines: ['Chemical kits, survival kits, tool kits with aerosols, adhesives or batteries packed in as an afterthought'] },
        { title: 'The everyday article', lines: ['Paint, aerosols, lighters, dry ice, magnets, lithium batteries inside devices'] },
      ],
      footer: 'A suspicion is enough to stop: the shipment must be shown to be what its description claims before it travels.',
    },
  },
  '5.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Residual fuel', lines: ['Fuel, liquid or vapour, remaining inside a drained component', '“Drained” is a maintenance state, not a transport classification'] },
        { title: 'Kits', lines: ['A bundle of small dangerous goods travelling under one innocent line — declared by its contents, not by its name'] },
        { title: 'Aerosols', lines: ['A pressurised container thrown loose into a toolbox or crate: unlabelled, unprotected, undeclared'] },
        { title: 'Return crates', lines: ['Everything the shift removed, jumbled together — the hazard generated by the work, then hidden by the packing'] },
      ],
      footer: 'If it is in the crate, it is on the paperwork.',
    },
  },
  '5.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Forbidden', lines: ['Not acceptable for transport in the setting named — all air transport, passenger aircraft, checked baggage or mail', 'The setting is part of the meaning'] },
        { title: 'Conditional', lines: ['Acceptable only when every condition of the current rule for that item is satisfied and verified', 'One failed condition closes the door as completely as a prohibition'] },
      ],
      footer: 'This course teaches the principle and never the fine values: the number you may act on lives in the current rule of your region.',
    },
  },
  '5.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Baggage — passenger provisions', lines: ['The defined list of everyday dangerous goods a passenger may carry, each under stated conditions of bag, form and approval', 'Outside that list, the default is no — spare lithium batteries never belong in checked baggage'] },
        { title: 'Air mail', lines: ['Mail carried by air; dangerous goods are prohibited in it except for narrow items admitted under strict conditions', 'The one channel with no acceptance check at all'] },
      ],
      footer: 'Baggage and mail are the two doors with no acceptance desk: the declaration has to happen inside the sender’s head.',
    },
  },
  '5.5': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Paints, solvents and sealants', lines: ['Flammable liquids, many also toxic or corrosive in subsidiary risk'] },
        { title: 'Aerosols and gases', lines: ['Pressurised gases with flammable, toxic or corrosive contents — oxygen with its oxidising subsidiary risk on top'] },
        { title: 'Batteries', lines: ['Aircraft batteries, emergency batteries, and loose lithium cells in test sets, laptops and torches'] },
        { title: 'Composite and cleaning chemicals', lines: ['Resins, hardeners, oxidising treatments, corrosive cleaners — and dry ice, magnets, the fuel in anything that has ever run'] },
      ],
      footer: 'The bench habit: before anything leaves your bench for transport, ask — what is in it, on it, or still inside it?',
    },
  },
};
