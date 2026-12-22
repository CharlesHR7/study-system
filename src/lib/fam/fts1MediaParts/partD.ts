// src/lib/fam/fts1MediaParts/partD.ts
//
// Media das lições dos Módulos 6 e 7 do curso Fuel Tank Safety One
// (fts1), no formato de página desenhada (molde do HF1/Balões/REGS):
// cada lição tem UM diagrama exacto desenhado pela casa a partir do
// texto e dos Key terms da própria lição, ou — desde 21/dez/2026 —
// uma fotografia verificada (domínio público, fonte registada) nas
// lições centrais do tema. Em dúvida sobre direitos, a imagem não
// entra (regra da casa).

import type { Hf1MediaEntry } from '../hf1Media';

const CC = 'https://commons.wikimedia.org/wiki/File:';

export const PART_D: Record<string, Hf1MediaEntry> = {
  // ——— Module 6 ———
  '6.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Probes', lines: ['Damage, contamination, correct mounting'] },
        { title: 'Wiring', lines: ['Chafing, separation, shielding, clamp condition'] },
        { title: 'Connectors', lines: ['Full mating, locking, sealing'] },
        { title: 'Functional checks', lines: ['Indications compared against known quantities', 'A discrepancy is a finding with a cause to find'] },
      ],
      footer: 'FQIS is two systems in one: does it measure truly, and is it still the low-energy, separated, shielded system the design approved?',
    },
  },
  '6.2': {
    kind: 'photo',
    src: '/figures/fts1/filter-separator-sample.jpg',
    caption:
      'Draining the filter separator into a sample jar and reading what comes out: water, rust or metal in this jar is the fuel system confessing. The filter caught it — the finding is reported, not just emptied.',
    credit: 'U.S. Air Force photo by Airman 1st Class Colby Hardin',
    license: 'Public domain',
    page: CC + 'Fuel filtering 140423-F-NG595-010.jpg',
  },
  '6.3': {
    kind: 'photo',
    src: '/figures/fts1/leak-detection-cup.jpg',
    caption:
      'A pressurised leak-detection cup sealed against the underside of a KC-135 wing, beside a tank access panel: leak hunting is method — clean, dry, pressurise, observe — until the source is proven, not guessed.',
    credit: 'U.S. Air Force photo by Airman 1st Class Joseph Barron',
    license: 'Public domain',
    page: CC + '100th MXS Airman innovates leak detection technology (6098711).jpg',
  },
  '6.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The panel', lines: ['A door in a pressure vessel that holds fuel', 'Structural and sealing duties together'] },
        { title: 'Sealing is a system', lines: ['Specified materials, preparation, application, cure time', 'The cure time is part of the aircraft’s schedule'] },
        { title: 'Fasteners', lines: ['Part of the lightning path at the tank boundary', 'Counted out and in like tools'] },
        { title: 'Closure', lines: ['Internal inspection, counts reconciled, nothing left inside', 'A panel is closed when the tank behind it has been inspected, sealed and recorded'] },
      ],
    },
  },
  '6.5': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'EWIS as a system', lines: ['Wires, clamps, shields, sleeves, connectors — one system, its own degradation modes', 'Fuel-soaked wiring is never “just dirty”'] },
        { title: 'Records — the tank’s memory', lines: ['What was inspected, found, done, and what remains', '“Checked OK” is a rumour with a signature'] },
        { title: 'Sign-off', lines: ['Attests the work, the restored CDCCL features, the completed counts', 'Sign only for the tank as it truly is'] },
      ],
    },
  },

  // ——— Module 7 ———
  '7.1': {
    kind: 'photo',
    src: '/figures/fts1/ventilation-duct-tank.jpg',
    caption:
      'The planned job, rigged: the ventilation duct connected at the tank opening, the entrant masked and gloved, before the work inside begins. Preparation, defuel, purge, test, enter — in that order, every time.',
    credit: 'U.S. Air Force photo by Airman 1st Class Joseph Barron',
    license: 'Public domain',
    page: CC + '100th MXS Fuel Systems shop keeps aircraft flying high (6226780).jpg',
  },
  '7.2': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Trace it', sub: 'The source, not the stain — here, a panel disturbed two days earlier' },
        { title: 'Measure and classify', sub: 'Against the table in the data — not against the departure time' },
        { title: 'Let the classification decide', sub: 'Rectification before further flight; any deferral runs through the approved route' },
        { title: 'Rectify and record', sub: 'Pinched seal renewed, panel refitted and leak-checked — and the record tells the truth' },
      ],
      footer: 'The moment you let the clock classify a leak, you have stopped doing maintenance and started doing gambling.',
    },
  },
  '7.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The offer', lines: ['Same mounting, same connector pattern, same flow on the bench', '“Fit it, note it as equivalent, swap it later”'] },
        { title: 'Why it is a trap', lines: ['Fault energy, temperature rise, arcing and sealing appear on no bench test', 'Unassessed, beside a fuel tank, means unsafe by definition'] },
        { title: 'The professional ending', lines: ['The approved alternatives process runs', 'No equivalent — so an authorised plan: controlled deferral, specified part expedited'] },
      ],
      footer: '“It works” answers a question nobody in the investigation reports ever asked.',
    },
  },
  '7.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Atmosphere controlled', lines: ['Flammability understood', 'Reduced by design where the aircraft is so equipped'] },
        { title: 'Ignition energy excluded', lines: ['By design, by configuration control', 'And by the discipline of everyone who works on or in the tank'] },
        { title: 'People protected', lines: ['Preparation, ventilation, measurement', 'And a rescue plan that exists before it is needed'] },
      ],
      footer: 'Respect the tank, keep the configuration, measure the atmosphere, and sign the truth.',
    },
  },
};
