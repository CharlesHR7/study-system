// src/lib/fam/ewis1MediaParts/partC.ts
//
// Media das lições dos Módulos 4 e 5 do curso EWIS One (ewis1), no
// formato de página desenhada (molde do HF1/Balões/REGS): cada lição
// tem UM diagrama exacto desenhado pela casa a partir dos Key terms e
// do texto da própria lição. Só diagramas de texto da casa.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_C: Record<string, Hf1MediaEntry> = {
  // ——— Module 4 ———
  '4.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Separation', lines: ['Designed distance or barrier', 'from other systems, structure', 'and redundant wiring'] },
        { title: 'Segregation', lines: ['Redundant channels routed', 'apart; power and signal', 'separated where required'] },
        { title: 'From fluids and motion', lines: ['Above fluid lines where the', 'design allows; clear of control', 'cables and moving mechanisms'] },
        { title: 'From structure', lines: ['Standoffs, grommets and edge', 'protection hold the gap —', 'clearance through all movement'] },
      ],
      footer: 'Every gap between a bundle and its neighbours is a specification.',
    },
  },
  '4.2': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Supports the weight', lines: ['The clamp carries the bundle — not the terminations'] },
        { title: 'Holds routing and separation', lines: ['Position is specified; a clamp position is not a suggestion'] },
        { title: 'Controls movement', lines: ['Correct size and sound cushion — too small crushes, too large lets it saw'] },
        { title: 'Count out, count back', lines: ['Every clamp removed goes back, in its place, at its standard'] },
      ],
      footer: 'Support spacing — the specified maximum distance between adjacent supports on a run.',
    },
  },
  '4.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Bend radius', lines: ['Minimum per wire type, a', 'multiple of outside diameter:', 'swept, never kinked'] },
        { title: 'Slack — deliberate', lines: ['For connector removal,', 'vibration, structural flexing,', 'one re-termination'] },
        { title: 'Too much slack', lines: ['Coils chafe, collect', 'contamination and reach', 'what routing avoided'] },
        { title: 'At terminations', lines: ['Leave straight for the', 'specified distance before', 'bending; support the bend'] },
      ],
      footer: 'A service loop is formed and secured — not stuffed behind the nearest panel.',
    },
  },
  '4.4': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Water lands', sub: 'On the bundle, in the zone' },
        { title: 'Water runs', sub: 'Along the jacket and inside sleeving, downhill' },
        { title: 'The drip loop sheds it', sub: 'Off the loop’s low point — below the connector entry' },
        { title: 'Drainage removes it', sub: 'Drains and holes clear; a blocked drain floods the bay' },
      ],
      footer: 'Sealing completes the system: connector seals, backshell sealing, grommets, penetration seals.',
    },
  },
  '4.5': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Raceway', lines: ['Enclosed channel or tray', 'carrying and protecting', 'the run'] },
        { title: 'Conduit', lines: ['A tube enclosing wiring', 'for mechanical and', 'environmental protection'] },
        { title: 'Sleeving', lines: ['Against abrasion, fluid or', 'heat — specified material,', 'secured against migration'] },
        { title: 'High-risk zones', lines: ['Wheel wells · galley and', 'lavatory · cargo · engine', 'and APU zones'] },
      ],
      footer: 'Protection hardware is never ballast: remove it properly, refit it to standard.',
    },
  },

  // ——— Module 5 ———
  '5.1': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Open the data', sub: 'SWPM first — supplemented by the WDM, the AMM, approved schemes' },
        { title: 'Find your exact case', sub: 'Damage type, wire type, location, method, materials' },
        { title: 'Inside standard limits?', sub: 'A standard repair covers standard damage only' },
        { title: 'Beyond the book', sub: 'Approved engineering disposition before work — a phone call, not a crimp' },
      ],
      footer: 'Substantiation — the evidence that a material or method meets its required performance.',
    },
  },
  '5.2': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Prepare', sub: 'Strip to length without nicking strands' },
        { title: 'Insert fully', sub: 'Conductor fully into the specified splice or terminal' },
        { title: 'Crimp', sub: 'Specified tool and die, calibrated setting — formed and inspected' },
        { title: 'Seal', sub: 'Environmental seal set or shrunk as specified' },
        { title: 'Record', sub: 'Damage, work, materials and data reference' },
      ],
      footer: 'Splice limits live in the data: count, spacing, and never at flex points or inside clamps.',
    },
  },
  '5.3': {
    kind: 'diagram',
    diagram: {
      kind: 'grid',
      items: [
        { n: 1, title: 'Pins straight, none recessed or pushed back', here: true },
        { n: 2, title: 'Sockets clean, undamaged, gripping', here: true },
        { n: 3, title: 'Inserts undamaged', here: true },
        { n: 4, title: 'Seals present', here: true },
        { n: 5, title: 'Keying correct', here: true },
      ],
      footer: 'Mate and unmate by the shell, bundle supported. Socket spread — a socket permanently enlarged by oversized probing — passes today and fails intermittently for life.',
    },
  },
  '5.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Plating', lines: ['Sets the temperature rating —', 'and the corrosion pairing', 'with the terminal'] },
        { title: 'Insulation family', lines: ['Fluid resistance, abrasion,', 'flammability and arc', 'behaviour differ'] },
        { title: 'Stranding', lines: ['Flexibility and', 'fatigue life are', 'part of the specification'] },
        { title: 'Construction', lines: ['Shielded, twisted, bus or', 'coax is never replaced', 'with plain wire'] },
      ],
      footer: 'Not available? Stop and escalate — obtain the specified material or an approved alternative, recorded.',
    },
  },
  '5.5': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'The physical aircraft', lines: ['Wiring as actually installed after the change'] },
        { title: 'The wiring diagram', lines: ['Updated by the approved change — or the views have diverged'] },
        { title: 'The ICA task set', lines: ['Incorporation: new or changed tasks enter the programme formally'] },
      ],
      footer: 'Three views of one truth. Reconciliation — the approved process that resolves a difference between records and physical condition.',
    },
  },
};
