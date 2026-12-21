// src/lib/fam/fts1MediaParts/partA.ts
//
// Media das lições dos Módulos 0 e 1 do curso Fuel Tank Safety One
// (fts1), no formato de página desenhada (molde do HF1/Balões/REGS):
// cada lição tem UM diagrama exacto desenhado pela casa a partir do
// texto e dos Key terms da própria lição. Em dúvida sobre direitos, a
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
        { title: 'The liquid fuel', lines: ['What the tank is described by', 'Hard to ignite in itself'] },
        { title: 'The ullage', lines: ['The space above the liquid', 'Fuel vapour mixed with air — the real concern'] },
        { title: 'Prevention philosophy', lines: ['Stop ignition and control flammability', 'Not containment of an explosion'] },
      ],
      footer: 'Ask two questions every time: what is in the ullage, and what ignition sources could reach it?',
    },
  },
  '0.2': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'The old assumption', lines: ['Vapour usually too rich to burn; ignition designed out; explosions treated as freak events'] },
        { title: '1996 — the centre-tank explosion', lines: ['A nearly empty, warm centre tank; ignition energy most probably via FQIS wiring'] },
        { title: 'The pattern', lines: ['Ground and in-flight explosions, plus near-misses: chafed wires, dry-running pumps, arcing damage'] },
        { title: 'The uncomfortable finding', lines: ['Safety rested on one assumption — that ignition sources would never appear. In service, they did'] },
      ],
      footer: 'The industry response worked on both sides at once: reduce flammability, and keep ignition energy out.',
    },
  },
  '0.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'SFAR 88', lines: ['The special FAA regulation', 'Systematic safety reviews of existing fuel tank designs'] },
        { title: '14 CFR 25.981', lines: ['The US certification rule behind it', 'No ignition source where a flammable mixture may exist — even considering failures'] },
        { title: 'CDCCL', lines: ['Critical features the reviews identified', 'Protected so maintenance cannot quietly undo the design'] },
        { title: 'Part-145', lines: ['The European framework in parallel', 'Fuel tank safety training: required and recurrent'] },
      ],
    },
  },
  '0.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Defence 1 — Ignition prevention', lines: ['Keep ignition energy out of the tank', 'The old baseline, alone, proved fragile'] },
        { title: 'Defence 2 — Flammability reduction', lines: ['Inerting: nitrogen-enriched air lowers ullage oxygen', 'The atmosphere cannot burn even if energy appears'] },
      ],
      footer: 'An accident now needs both lines to fail together. Flammability exposure is measured, not guessed.',
    },
  },
  '0.5': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Familiarisation', sub: 'Initial awareness for staff who may encounter the subject' },
        { title: 'Detailed training', sub: 'For those who work on or inspect fuel systems' },
        { title: 'Continuation training', sub: 'At intervals, to keep the knowledge current' },
      ],
      footer: 'This course is study and professional development — not approved training, and it grants no certification.',
    },
  },

  // ——— Module 1 ———
  '1.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Fuel', lines: ['Vapour in the ullage', 'Permanently present — the tank’s purpose'] },
        { title: 'Oxygen', lines: ['Roughly one-fifth of ordinary air', 'Lower it far enough and combustion cannot be sustained'] },
        { title: 'Ignition energy', lines: ['Smaller than you think', 'A small arc or static discharge is a fully credible source'] },
      ],
      footer: 'Remove any one side and combustion cannot start. Design and maintenance work on the oxygen and ignition sides.',
    },
  },
  '1.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Kerosene-type fuel', lines: ['Relatively high flash point', 'Produces vapour slowly at ordinary temperatures'] },
        { title: 'Wide-cut fuel', lines: ['Blended with lighter fractions', 'Flammable mixtures at far lower temperatures'] },
        { title: 'Piston-engine gasoline', lines: ['More volatile still'] },
      ],
      footer: 'Flash point is a guide, not a guarantee — sloshing, misting and warm surfaces can ignite around and below it.',
    },
  },
  '1.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Too lean', lines: ['Too little fuel vapour', 'The mixture cannot burn'] },
        { title: 'The flammable range', lines: ['Between the lean and rich limits', 'Where the ullage can burn'] },
        { title: 'Too rich', lines: ['So much vapour that combustion cannot be sustained', 'The small ullage of a full tank, often'] },
      ],
      footer: 'The nearly empty tank — large ullage, plenty of air — is the classic dangerous state. Averages do not ignite; local mixtures do.',
    },
  },
  '1.4': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Temperature — the strongest everyday lever', lines: ['Warm fuel evaporates faster; heat soaks in from sun, warm uplift and equipment beneath the tank'] },
        { title: 'Altitude — the pressure side', lines: ['Pressure falls in a vented tank; vapour behaviour and the flammable range change with it'] },
        { title: 'Fuel grade — moves the whole picture', lines: ['The same tank can be outside the range on kerosene-type fuel and inside it on wide-cut fuel'] },
      ],
      footer: 'The hazardous cases are combinations: warm day, nearly empty tank, volatile fuel, long ground soak.',
    },
  },
  '1.5': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Flammable', lines: ['Mixture inside the flammable range', 'Enough oxygen present to support combustion'] },
        { title: 'Not flammable', lines: ['Too rich · too lean', 'Or oxygen held below the threshold by an operating inerting system'] },
        { title: 'The working rule', lines: ['Every state is conditional', 'Treat the ullage as flammable unless an approved procedure establishes otherwise'] },
      ],
      footer: 'States must be measured, not assumed — that is why gas testing exists.',
    },
  },
};
