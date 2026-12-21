// src/lib/fam/ewis1MediaParts/partB.ts
//
// Media das lições dos Módulos 2 e 3 do curso EWIS One (ewis1), no
// formato de página desenhada (molde do HF1/Balões/REGS): cada lição
// tem UM diagrama exacto desenhado pela casa a partir dos Key terms e
// do texto da própria lição. Só diagramas de texto da casa.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_B: Record<string, Hf1MediaEntry> = {
  // ——— Module 2 ———
  '2.1': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Polished flat on the jacket', lines: ['The wear begins where the bundle rubs'] },
        { title: 'Through the insulation', lines: ['Repeated rubbing at the contact point saws deeper'] },
        { title: 'Conductor exposed', lines: ['Short, arc, or a system taken down without warning'] },
        { title: 'Fix the geometry, not only the wire', lines: ['Edge, clamp, routing, support — the cause is corrected and protected'] },
      ],
      footer: 'Fretting — small-amplitude rubbing wear at a contact or termination. Edge protection keeps structure from cutting wiring.',
    },
  },
  '2.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Fluids', lines: ['Attack insulation selectively:', 'soften, swell, dissolve —', 'and change fire behaviour'] },
        { title: 'Dust and lint', lines: ['Hold moisture against', 'insulation and metal:', 'corrosion and leakage current'] },
        { title: 'Solid debris', lines: ['Swarf, offcuts, dropped', 'hardware: abrade,', 'bridge and cut'] },
        { title: 'The source', lines: ['Contamination is a finding', 'with a source — wipe without', 'finding it and it returns'] },
      ],
      footer: 'Which fluid, on which insulation, for how long — those three facts decide clean, monitor or replace.',
    },
  },
  '2.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Where it starts', lines: ['Low points, unsealed', 'connector backs, under', 'clamps and sleeving, bilges'] },
        { title: 'Signatures', lines: ['Green or white deposits,', 'dull or blackened metal,', 'pitting, powdery residue'] },
        { title: 'What it degrades', lines: ['Resistance at joints,', 'strands and crimps, shield', 'and bonding continuity'] },
        { title: 'Prevention', lines: ['Sealing and drainage:', 'connectors sealed, drip', 'loops shedding, drains open'] },
      ],
      footer: 'Dissimilar-metal (galvanic) corrosion — accelerated attack where different metals meet with moisture between them.',
    },
  },
  '2.4': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Insulation damaged', lines: ['By external heat, overload, a bad termination or a short'] },
        { title: 'The arc strikes', lines: ['Current crosses the gap as plasma — thousands of degrees'] },
        { title: 'Carbonisation feeds it', lines: ['Carbonised insulation conducts, so the arc restrikes and tracks'] },
        { title: 'Protection may not trip', lines: ['An arcing fault can draw less than rated current — breakers protect against overcurrent'] },
      ],
      footer: 'Series arc — in a break within one conductor. Parallel arc — between conductors, or conductor to structure.',
    },
  },
  '2.5': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Stepped on, knelt on', lines: ['Bundles used as handholds;', 'connectors pulled apart', 'by their wires'] },
        { title: 'Tools and access', lines: ['Dropped tools, slipping drills,', 'clamps cut and not replaced,', 'panels closed over pinched looms'] },
        { title: 'Cleaning', lines: ['Unapproved solvents', 'and brushes wound', 'what they clean'] },
        { title: 'Aging beneath it all', lines: ['Embrittlement, perished clamps,', 'faded markings — the older the', 'bundle, the less it tolerates us'] },
      ],
      footer: 'One defence for both: inspect before and after, protect first, disturb little, restore fully, report through the record.',
    },
  },

  // ——— Module 3 ———
  '3.1': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'GVI — General visual inspection', lines: ['Obvious damage, normally available lighting, at a distance', 'Finds: displaced bundle, missing clamp, heavy contamination'] },
        { title: 'DET — Detailed inspection', lines: ['Intensive close examination: light, proximity, mirrors, touch', 'Finds: fine cracking, contact-point chafe, termination condition'] },
        { title: 'SDI — Special detailed inspection', lines: ['Techniques beyond the senses: borescope, measurement, specified test', 'Only as the data specifies, with the circuit state it requires'] },
      ],
      footer: 'The level named on the task defines what the signature promises was done.',
    },
  },
  '3.2': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Enter with the threat list', sub: 'Where fluid falls, heat rises, water collects, traffic goes' },
        { title: 'Look run by run', sub: 'Wiring judged against those threats, interface by interface' },
        { title: 'Check the defences', sub: 'Drains clear, seals intact, protection in place, no pinching' },
        { title: 'Record by zone and item', sub: 'Precisely — reliability and EZAP feed on this data' },
      ],
      footer: 'EZAP — the enhanced zonal analysis procedure that strengthens zonal programmes for EWIS and generates EWIS tasks.',
    },
  },
  '3.3': {
    kind: 'diagram',
    diagram: {
      kind: 'grid',
      items: [
        { n: 1, title: 'Chafing at contact points', here: true },
        { n: 2, title: 'Clamps missing, broken, loose or cutting in', here: true },
        { n: 3, title: 'Contamination — fluid, dust, debris, swarf', here: true },
        { n: 4, title: 'Insulation cracking on aged runs and bends', here: true },
        { n: 5, title: 'Heat discoloration and stiffness' },
        { n: 6, title: 'Corrosion at terminations and bonding points' },
        { n: 7, title: 'Connector seals, contacts, loose backshells' },
        { n: 8, title: 'Sleeving and protection displaced or perished' },
        { n: 9, title: 'Past repairs below the standard' },
      ],
      footer: 'Judge against the standard, not against yesterday: the SWPM limit, not “it flew in like that.”',
    },
  },
  '3.4': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Set up', sub: 'Light charged, mirror in pocket, access as the task specifies' },
        { title: 'Read first', sub: 'Dirt and fluid trails are evidence — note the source' },
        { title: 'Clean', sub: 'By the approved method for the area' },
        { title: 'Judge', sub: 'Only after cleaning does the detailed judgement happen' },
      ],
      footer: 'A limitation is recorded through the approved process — never a full signature on partial sight.',
    },
  },
  '3.5': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Standalone EWIS task', lines: ['Dedicated to EWIS, separate', 'from the zone’s general task:', 'own level, interval, access'] },
        { title: 'The ICA', lines: ['Approved data: inspection', 'tasks, cleaning and protection', 'procedures, cautions'] },
        { title: 'Mandatory content', lines: ['Incorporated into the', 'programme; not deleted', 'without approved process'] },
        { title: 'Configuration control', lines: ['The physical aircraft kept', 'in agreement with its', 'approved design and records'] },
      ],
      footer: 'Fuel-tank wiring is the extreme case: its data package — not general practice — is the authority.',
    },
  },
};
