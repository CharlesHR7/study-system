// src/lib/fam/ewis1MediaParts/partA.ts
//
// Media das lições dos Módulos 0 e 1 do curso EWIS One (ewis1), no
// formato de página desenhada (molde do HF1/Balões/REGS): cada lição
// tem UM diagrama exacto desenhado pela casa a partir dos Key terms e
// do texto da própria lição. Em dúvida sobre direitos, a imagem não
// entra (regra da casa) — aqui são só diagramas de texto da casa, sem
// fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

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
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Look before', sub: 'Thirty seconds on the wiring in any zone you open' },
        { title: 'Protect', sub: 'Bundles covered before you drill, grind or clean' },
        { title: 'Support', sub: 'Anything you disconnect stays supported' },
        { title: 'Report', sub: 'Damage you find — even when it is not your task' },
        { title: 'Look again after', sub: 'Clamps, sleeving and separation restored' },
      ],
      footer: 'Maintenance-induced damage — damage caused by maintenance activity, not by operation or environment.',
    },
  },

  // ——— Module 1 ———
  '1.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Gauge (AWG)', lines: ['Lower number =', 'larger conductor,', 'more current capacity'] },
        { title: 'Stranding', lines: ['Many fine strands twisted', 'for flexibility and', 'fatigue resistance'] },
        { title: 'Voltage drop', lines: ['Lost along the run:', 'grows with current,', 'length and small size'] },
        { title: 'Ampacity', lines: ['Current carried within', 'temperature limits,', 'as installed — bundle,', 'ambient, altitude, rating'] },
      ],
      footer: 'The SWPM and the AC 43.13-1B Chapter 11 tables decide — not memory or habit.',
    },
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
    kind: 'diagram',
    diagram: {
      kind: 'grid',
      items: [
        { n: 1, title: 'Pins straight and fully seated', here: true },
        { n: 2, title: 'Sockets gripping', here: true },
        { n: 3, title: 'Seals present and supple', here: true },
        { n: 4, title: 'Backshell strain relief gripping the bundle', here: true },
      ],
      footer: 'Data buses: controlled impedance, stub lengths and termination. Fibre optics carry light — bend and end-face contamination are their failure modes.',
    },
  },
};
