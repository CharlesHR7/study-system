// src/lib/fam/fts1MediaParts/partB.ts
//
// Media das lições dos Módulos 2 e 3 do curso Fuel Tank Safety One
// (fts1), no formato de página desenhada (molde do HF1/Balões/REGS):
// cada lição tem UM diagrama exacto desenhado pela casa a partir do
// texto e dos Key terms da própria lição. Em dúvida sobre direitos, a
// imagem não entra (regra da casa) — aqui são só diagramas de texto
// da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_B: Record<string, Hf1MediaEntry> = {
  // ——— Module 2 ———
  '2.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'FQIS', lines: ['Probes and wiring inside the tank by design', 'Low energy, protected, separated'] },
        { title: 'Arcing', lines: ['Chafed wire · loose connector · damaged probe', 'Energy well above the minimum the mixture needs'] },
        { title: 'Energy from outside', lines: ['A short in wiring outside the tank can feed the in-tank wiring', 'That is why segregation is a protected feature'] },
      ],
      footer: 'Treat every wire that enters a tank as a potential energy path, not just a signal wire.',
    },
  },
  '2.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Lightning', lines: ['Current must cross the structure without sparking inside the tank', 'Danger points: skin and fasteners over a tank, panels, vent outlets'] },
        { title: 'HIRF', lines: ['Strong radiated fields induce currents in wiring', 'Design answers: shielding, separation, energy limitation'] },
        { title: 'After a strike', lines: ['Conditional inspections look at tank boundaries too', 'A small melt mark on a fastener over a tank deserves engineering eyes'] },
      ],
    },
  },
  '2.3': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Bond first', sub: 'Equipment and aircraft at equal potential before fuel moves' },
        { title: 'Connect and flow', sub: 'Charge drains continuously instead of accumulating' },
        { title: 'Stop and settle', sub: 'Charge relaxes over time after flow stops' },
        { title: 'Disconnect last', sub: 'In the order the approved procedure specifies' },
      ],
      footer: 'Flow electrification: fuel in motion makes static. A bonding lead clipped on after fuelling starts is a decoration, not a defence.',
    },
  },
  '2.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Auto-ignition', lines: ['Heat alone can ignite — no spark required', 'Every mixture has an auto-ignition temperature'] },
        { title: 'Failures run hotter', lines: ['Seizing bearing · stalled motor · blocked cooling', 'Analysis considers failure conditions, not just the healthy case'] },
        { title: 'Hot air ducts', lines: ['A leaking duct can wash a tank wall in very hot air', 'Insulation and clamp condition near tanks are tank safety'] },
      ],
      footer: 'Never defeat a thermal protection to keep a component running — a tripping protection is information about a developing ignition source.',
    },
  },
  '2.5': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Dry running', lines: ['A pump without fuel loses its cooling and lubrication', 'Bearings overheat; temperatures climb toward ignition territory'] },
        { title: 'Friction sparks', lines: ['Dropped tools · unauthorised grinding or drilling', 'Anything dropped into a tank is a stop-and-recover event'] },
        { title: 'Debris is evidence', lines: ['Metal in a filter or tank may be a failing bearing announcing itself', 'Record it precisely; never clean the warning away'] },
      ],
      footer: 'Pumps run dry by procedure failures: left on after a tank empties, or switched on to “check” them with no fuel present.',
    },
  },

  // ——— Module 3 ———
  '3.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The idea', lines: ['Starve the fire of oxygen', 'The third side of the triangle, removed'] },
        { title: 'The threshold', lines: ['Around 12% oxygen under the rules', 'Against roughly 21% in ordinary air'] },
        { title: 'NEA', lines: ['Nitrogen-enriched air, generated on board', 'Air separation module strips oxygen from the air'] },
        { title: 'Distribution', lines: ['NEA must sweep the whole ullage', 'Blocked ducting leaves pockets of ordinary air'] },
      ],
      footer: 'Inerting is invisible when it works — defend it procedurally: tasks done fully, deferral rules respected.',
    },
  },
  '3.2': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Layer 1 — Energy limitation', lines: ['In-tank systems designed so even fault energy stays below ignition thresholds'] },
        { title: 'Layer 2 — Temperature control', lines: ['Surfaces kept below ignition temperatures with margin — including under failures'] },
        { title: 'Layer 3 — Fail-safe thinking', lines: ['No single failure, and no foreseeable combination the analysis covers, creates an ignition source'] },
      ],
      footer: 'Every unauthorised change steps outside the analysis, into conditions nobody has shown to be safe.',
    },
  },
  '3.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Venting', lines: ['Tanks must breathe as fuel is used and conditions change', 'The vent is a two-way door in the tank boundary'] },
        { title: 'Flame arrestor', lines: ['Fine passages let gas flow but quench a flame front', 'An external flame must not travel back into the tank'] },
        { title: 'The blocked vent', lines: ['Itself a hazard: pressure or vacuum loads the tank was never meant to carry'] },
      ],
      footer: 'There is no field-modified version of a flame arrestor — replace or repair damaged vent components by the book.',
    },
  },
  '3.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Separation', lines: ['Distance is a safety device', 'FQIS wiring kept apart from power feeders'] },
        { title: 'Shielding', lines: ['Intercepts induced energy and carries it away', 'Works only complete: coverage, terminations, bonding'] },
        { title: 'Clamps and routing', lines: ['Hold the wiring where the design put it', 'Restoration standard is exact: same route, clamps, separation, protection'] },
      ],
      footer: '“Electrically identical” is not the test — a repair wire of the right gauge in the wrong place fails the design.',
    },
  },
  '3.5': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'One network, three hazards', lines: ['The bonding that drains refuelling static also carries lightning current and clears electrical faults'] },
        { title: 'Every joint is a decision', lines: ['Couplings, paint and sealant interrupt the path unless a bonding provision bridges it'] },
        { title: 'A measurement, not a tug', lines: ['Bonding checks compare resistance against a specified value in the data'] },
        { title: 'The quiet enemies', lines: ['Corrosion under a lug · a lead left off after a component change · paint over a bonding surface'] },
      ],
      footer: 'Whenever your job breaks a joint in or near a fuel system, your job includes the bond.',
    },
  },
};
