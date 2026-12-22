// src/lib/fam/ewis1MediaParts/partC.ts
//
// Media das lições dos Módulos 4 e 5 do curso EWIS One (ewis1), no
// formato de página desenhada (molde do HF1/Balões/REGS): cada lição
// tem UM diagrama exacto desenhado pela casa a partir dos Key terms e
// do texto da própria lição, ou — desde 21/dez/2026 — uma
// fotografia verificada (fonte registada) nas lições centrais.

import type { Hf1MediaEntry } from '../hf1Media';

const CC = 'https://commons.wikimedia.org/wiki/File:';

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
    kind: 'photo',
    src: '/figures/ewis1/a320-wire-raceways.jpg',
    caption:
      'Raceways done right: laced bundles carried in open raceways behind an A320 cockpit during a heavy check — supported, separated and inspectable along the whole run. This is what Module 4 is asking for.',
    credit: 'Photo by Ikiwaner',
    license: 'CC BY-SA 3.0',
    page: CC + 'Kabelbaum A320.jpeg',
  },

  // ——— Module 5 ———
  '5.1': {
    kind: 'photo',
    src: '/figures/ewis1/wire-repair-data-laptop.jpg',
    caption:
      'Approved data at the aircraft: a technician reads out the wire-repair instructions on a rugged laptop at the jet. The repair she makes is the one the data describes — not the one that merely fits.',
    credit: 'U.S. Navy photo by Mass Communication Specialist 3rd Class Nichelle Noelle Whitfield',
    license: 'Public domain',
    page: CC + 'US Navy 091224-N-7939W-003 viation Electronics Technician 3rd Class Marlana Keller, assigned to the Tophatters of Strike Fighter Squadron (VFA) 14, reads out instructions for wire repair on an F-A-18E Super Hornet.jpg',
  },
  '5.2': {
    kind: 'photo',
    src: '/figures/ewis1/connector-termination-bay.jpg',
    caption:
      'Termination work in the bay: a technician repairs a wire at its connector, sleeved and identified bundles all around him. Splices and terminations are made to the standard wiring practices — or they are findings waiting for vibration.',
    credit: 'U.S. Navy photo by Mass Communication Specialist 3rd Class John Suits',
    license: 'Public domain',
    page: CC + 'US Navy 081024-N-2456S-143 Aviation Electronics Technician 3rd Class Jason Franks repairs a wire on an electrical unit.jpg',
  },
  '5.3': {
    kind: 'photo',
    src: '/figures/ewis1/esd-strap-lru.jpg',
    caption:
      'Care you can see: an avionics technician wearing an ESD wrist strap, working inside a line-replaceable unit. Connector care starts before the first pin — ground yourself, handle the shell, never the contacts.',
    credit: 'U.S. Air Force photo by Senior Airman Sarah Williams',
    license: 'Public domain',
    page: CC + 'Avionics Airmen- back shop behind the scenes keeping Aircraft mission capable (8228712).jpg',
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
