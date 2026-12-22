// src/lib/fam/fts1MediaParts/partC.ts
//
// Media das lições dos Módulos 4 e 5 do curso Fuel Tank Safety One
// (fts1), no formato de página desenhada (molde do HF1/Balões/REGS):
// cada lição tem UM diagrama exacto desenhado pela casa a partir do
// texto e dos Key terms da própria lição, ou — desde 21/dez/2026 —
// uma fotografia verificada (domínio público, fonte registada) nas
// lições centrais do tema. Em dúvida sobre direitos, a imagem não
// entra (regra da casa).

import type { Hf1MediaEntry } from '../hf1Media';

const CC = 'https://commons.wikimedia.org/wiki/File:';

export const PART_C: Record<string, Hf1MediaEntry> = {
  // ——— Module 4 ———
  '4.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'CDCCL', lines: ['A feature you may not alter', 'Any change requires approved data through the proper channel'] },
        { title: 'Where it comes from', lines: ['Born in the SFAR 88-era design reviews', 'Written into the airworthiness limitations and the maintenance data'] },
        { title: 'On a real job', lines: ['A specified connector · a minimum separation · a bonding limit', 'The limitation lives in the data for the task'] },
      ],
      footer: 'A normal instruction tells you how to do a job; a CDCCL tells you a boundary inside which every job must stay. The boundary wins.',
    },
  },
  '4.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Separation', lines: ['Removed by re-routing one wire'] },
        { title: 'Energy limitation', lines: ['Removed by fitting a similar pump with different characteristics'] },
        { title: 'Bonding', lines: ['Removed by leaving off one jumper'] },
        { title: 'Flame arrestor', lines: ['Its function removed by fitting a look-alike mesh'] },
      ],
      footer: 'Change is not forbidden — uncontrolled change is. Ask of any change: has this been assessed, or has it merely been made?',
    },
  },
  '4.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The specified pump', lines: ['One part number embodies the electrical and thermal requirements'] },
        { title: 'The specified connector', lines: ['Controls arcing behaviour, sealing and full mating', 'Partial mating attacks the ignition case at its most sensitive point'] },
        { title: 'The 2 a.m. trap', lines: ['Correct part unavailable; a similar part on the shelf', 'The answer is the approved alternatives process — not a substitute'] },
      ],
      footer: 'An aircraft delayed is an inconvenience; an aircraft reconfigured is an unknown.',
    },
  },
  '4.4': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Separation you can measure', lines: ['Minimum distances between FQIS wiring and power feeders — classic CDCCL, checkable with a ruler'] },
        { title: 'How it is lost', lines: ['By accumulation: a clamp moved, a loom dressed back “near enough”, a chafe guard not refitted'] },
        { title: 'Restoration to the drawing', lines: ['The approved wiring data is the standard — not “how it looked before”, which may itself have drifted'] },
        { title: 'Inspection closes the loop', lines: ['Compare against the data, not against the last aircraft or the last check'] },
      ],
    },
  },
  '4.5': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Component type or characteristics in or on a tank' },
        { title: 'Routing, separation, shielding or clamping of tank wiring' },
        { title: 'Bonding provisions or their specified resistance values' },
        { title: 'Vent and flame-arrestor components or geometry' },
        { title: 'Inerting components, settings or distribution' },
        { title: 'Sealants and materials specified for use inside tanks' },
        { title: 'Any dimension, torque or clearance flagged as a limitation' },
      ],
      footer: 'Never change any of these without approved data. “Equivalent” is a conclusion of the approved process, not an impression in the hangar.',
    },
  },

  // ——— Module 5 ———
  '5.1': {
    kind: 'photo',
    src: '/figures/fts1/r11-sump-drain.jpg',
    caption:
      'Draining water from the sump of an R-11 refuelling unit into a sample jar: draining and defuelling are fuel movements like any other — done slowly, with the sample looked at, not just emptied away.',
    credit: 'U.S. Air Force photo by Airman 1st Class Destinee Sweeney',
    license: 'Public domain',
    page: CC + 'POL personnel fuel mission success 160603-F-IW330-005.jpg',
  },
  '5.2': {
    kind: 'photo',
    src: '/figures/fts1/kc135-tank-entrant.jpg',
    caption:
      'The entrant at the access opening of a KC-135 tank, mask on, lit from inside the cell. Everything this module asks for — permit, attendant, ventilation, rescue plan — exists for the person in this opening.',
    credit: 'U.S. Air Force photo by Airman 1st Class Derrick Bole',
    license: 'Public domain',
    page: CC + '379th EMXS Fuel Cell respond to the call (8560602).jpg',
  },
  '5.3': {
    kind: 'photo',
    src: '/figures/fts1/gas-detector-pid.jpg',
    caption:
      'Measured, not guessed: a multi-gas detector reads the air at the job — oxygen at 20.9, fuel vapour at zero. Entry decisions are made on numbers like these, taken with a calibrated instrument at the points the procedure names.',
    credit: 'U.S. Air Force photo by Airman 1st Class Joseph Barron',
    license: 'Public domain',
    page: CC + '100th MXS Fuel Systems shop keeps aircraft flying high (6226781).jpg',
  },
  '5.4': {
    kind: 'photo',
    src: '/figures/fts1/fuel-cell-extraction-exercise.jpg',
    caption:
      'Rescue is rehearsed, not improvised: an extraction exercise at RAF Mildenhall, the mask coming off an Airman simulating collapse inside a fuel cell. The attendant, the equipment and the plan are part of the entry — not an afterthought.',
    credit: 'U.S. Air Force photo by Airman Alvaro Villagomez',
    license: 'Public domain',
    page: CC + '100th Maintenance Squadron fuels systems shop fuel cell extraction exercise (6892692).jpg',
  },
  '5.5': {
    kind: 'photo',
    src: '/figures/fts1/f16-grounding-cable.jpg',
    caption:
      'Bond first, then flow: a crew chief carries the grounding cable to an F-16 about to hot-pit refuel. The lead goes on before fuel moves and comes off only after the flow has stopped and settled.',
    credit: 'U.S. Air Force photo by Staff Sgt. Devin Nothstine',
    license: 'Public domain',
    page: CC + 'Agile Wolf 20-04; Comin\' In Hot (6225946).jpg',
  },
};
