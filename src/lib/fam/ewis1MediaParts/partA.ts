// src/lib/fam/ewis1MediaParts/partA.ts
//
// Media das lições dos Módulos 0 e 1 do curso EWIS One (ewis1), no
// formato de página desenhada (molde do HF1/Balões/REGS): cada lição
// tem UM diagrama exacto desenhado pela casa a partir dos Key terms e
// do texto da própria lição, ou — desde 21/dez/2026 — uma fotografia
// verificada (domínio público / CC com crédito, fonte registada) nas
// lições centrais do tema. Em dúvida sobre direitos, a imagem não
// entra (regra da casa).

import type { Hf1MediaEntry } from '../hf1Media';

const CC = 'https://commons.wikimedia.org/wiki/File:';

export const PART_A: Record<string, Hf1MediaEntry> = {
  // ——— Module 0 ———
  '0.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'EWIS', lines: ['The electrical wiring', 'interconnection system', 'Energy, signals or data', 'between termination points'] },
        { title: 'Termination device', lines: ['A connector, terminal', 'or splice — where a', 'wire ends and connects'] },
        { title: 'Wiring device', lines: ['Any component of the', 'installation: clamp,', 'conduit, backshell'] },
        { title: 'SWPM', lines: ['Standard wiring practices', 'manual — the approved data', 'for wiring work on the type'] },
      ],
      footer: 'Never say “it is only a wire.”',
    },
  },
  '0.2': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: '1996 — fuel-tank explosion', lines: ['Damaged wiring inside a fuel tank', 'could not be excluded as the ignition source'] },
        { title: '1998 — in-flight fire', lines: ['An added entertainment-system cable arcing', 'in the cockpit ceiling; fire spread unseen behind panels'] },
        { title: 'The common thread', lines: ['Wiring treated as fit-and-forget:', 'added without full design discipline,', 'damage accumulating unseen in hidden areas'] },
      ],
      footer: 'Damaged insulation + an energy source + a hidden space = a fire nobody can fight.',
    },
  },
  '0.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Aging', lines: ['Gradual degradation through', 'time, heat, vibration', 'and environment'] },
        { title: 'Embrittlement', lines: ['Insulation loses flexibility', 'and cracks when flexed —', 'handle with care'] },
        { title: 'Contamination', lines: ['Dust, fluids and metal debris', 'collected over a life'] },
        { title: 'Enhanced zonal inspection', lines: ['Zonal programmes strengthened', 'to examine wiring deliberately'] },
      ],
      footer: 'Age changes what your hands are allowed to do.',
    },
  },
  '0.4': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Design — 14 CFR Part 25 Subpart H', lines: ['§§25.1701–25.1739: the EWIS design rulebook', 'for transport aeroplanes'] },
        { title: 'Continued airworthiness — the ICA', lines: ['EWIS inspection tasks, cleaning and protection', 'procedures, developed using EZAP'] },
        { title: 'Europe — AMC 20-21 / AMC 20-22', lines: ['Programmes to enhance EWIS maintenance;', 'the EWIS training programme'] },
        { title: 'Training — Part-145 Appendix IV', lines: ['Target groups set the required', 'depth of EWIS training'] },
      ],
      footer: 'AMC — acceptable means of compliance: one accepted way to satisfy a rule.',
    },
  },
  '0.5': {
    kind: 'photo',
    src: '/figures/ewis1/f16-wiring-replacement.jpg',
    caption:
      'The mechanic\'s daily contact: an electrical-environmental technician replacing wiring inside an F-16 bay, technical data open beside her. On a modern jet, almost every job touches EWIS — whether the task card says so or not.',
    credit: 'U.S. Air Force photo by Airman 1st Class Jovante Johnson',
    license: 'Public domain',
    page: CC + '52nd MXS readies F-16 (4934438).jpg',
  },

  // ——— Module 1 ———
  '1.1': {
    kind: 'photo',
    src: '/figures/ewis1/radar-wires-bay.jpg',
    caption:
      'Conductors in the hand: a technician works individual wires beneath a radar unit. Strip length, strand condition and gauge stop being abstractions when the wire is between your fingers.',
    credit: 'U.S. Navy photo by Mass Communication Specialist Seaman Apprentice Brian Read Castillo',
    license: 'Public domain',
    page: CC + 'US Navy 110919-N-XE109-179 Aviation Electronics Technician Airman Christina N. Mace strips aircraft radar wires aboard the aircraft carrier USS Geo.jpg',
  },
  '1.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Temperature rating', lines: ['The first limit: maximum', 'continuous temperature for', 'insulation and plating'] },
        { title: 'Chemical limits', lines: ['Fluids soften, swell or', 'dissolve some families —', 'and leave others unharmed'] },
        { title: 'Cut-through resistance', lines: ['Ability to resist being', 'sliced by an edge', 'under pressure'] },
        { title: 'Arc tracking', lines: ['A conductive carbon path', 'across damaged insulation', 'sustains arcing'] },
      ],
      footer: 'Insulation families: PVC compounds · cross-linked polyolefin · ETFE · PTFE · silicone and glass-braid.',
    },
  },
  '1.3': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Identify it', sub: 'Read the wire number printed on the jacket or sleeve' },
        { title: 'Prove it', sub: 'Confirm against the wiring diagram manual — the two must agree' },
        { title: 'Work', sub: 'Only then cut, splice or replace' },
        { title: 'Restore the name', sub: 'Identification reapplied as the SWPM specifies for that wire type' },
      ],
      footer: 'An unidentified wire is an unrepairable wire. Hot stamping is restricted on some insulation types.',
    },
  },
  '1.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Shield', lines: ['Braid or foil around the', 'conductor or bundle,', 'grounded by design'] },
        { title: 'Twisted pair', lines: ['Interference cancels by', 'symmetry; the receiver', 'keeps the signal'] },
        { title: 'Coaxial cable', lines: ['Geometry sets a controlled', 'impedance — crushing or', 'kinking degrades the signal'] },
        { title: 'Pigtail', lines: ['Short conductor that', 'terminates a shield', 'to its ground point'] },
      ],
      footer: 'A shield works only as terminated: pigtail length, backshell bonding, grounding end — all by the data.',
    },
  },
  '1.5': {
    kind: 'photo',
    src: '/figures/ewis1/control-stick-wiring-test.jpg',
    caption:
      'Testing the internal wiring of an F/A-18 control stick adapter in the avionics shop: connectors and backshells are where circuits begin and end — and where a large share of wiring faults live.',
    credit: 'U.S. Navy photo by Photographer\'s Mate Airman Dominique V. Brown',
    license: 'Public domain',
    page: CC + 'US Navy 050814-N-4843B-053 Aviation Electrician\'s Mate Airman Victoria Benson, and Aviation Electrician\'s Mate 3rd Class Brian McCraven, test the internal wiring of a control stick adapter for an F-A-18E Super Hornet.jpg',
  },
};
