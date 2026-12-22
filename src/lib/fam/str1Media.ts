// src/lib/fam/str1Media.ts
//
// Registo de media das lições do curso Structures (str1) no formato
// de página desenhada (molde do HF1/Balões/REGS, ordem do proprietário
// 21/dez/2026): cada lição tem UMA imagem que mostra o que está a ser
// explicado — fotografia de domínio público com a fonte registada,
// ou diagrama exacto desenhado pela casa a partir dos termos-chave da
// própria lição (str1MediaParts/partA–D). Em dúvida sobre direitos, a
// imagem não entra (regra da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/str1-media-registry-2026-12-21.md.
//
// As fotografias são todas de domínio público (forças armadas dos
// EUA / NARA, verificado na Wikimedia Commons a 21/dez/2026, autor e
// licença registados). Lição da frente FTS/EWIS aplicada: os temas
// centrais (chapa/rebites, compósitos, corrosão, NDT, entelagem,
// soldadura) têm fotografia real, não só diagramas.

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './str1MediaParts/partA';
import { PART_B } from './str1MediaParts/partB';
import { PART_C } from './str1MediaParts/partC';
import { PART_D } from './str1MediaParts/partD';
import { PART_E } from './str1MediaParts/partE';

const CC = 'https://commons.wikimedia.org/wiki/File:';

export const STR1_MEDIA: Record<string, Hf1MediaEntry> = {
  // ——— Fotografias (domínio público) ———
  '3.2': {
    kind: 'photo',
    src: '/figures/str1/cherry-rivet.jpg',
    caption:
      'A CherryMAX blind rivet goes into an EA-6B Prowler: special pin fasteners exist for exactly this problem — a joint you can only reach from one side, closed to the strength the design data demands.',
    credit: 'U.S. Navy photo by Mass Communication Specialist 3rd Class John Suits',
    license: 'Public domain',
    page: CC + 'US Navy 081204-N-2456S-086 Mr. Timothy Kennedy installs a cherry max rivet on an EA-6B Prowler.jpg',
  },
  '3.3': {
    kind: 'photo',
    src: '/figures/str1/band-saw.jpg',
    caption:
      'A band saw at work in an aircraft sheet metal shop: the structures tool kit is a cutting, forming and fastening kit first — the right machine, guarded and set up, before the metal ever reaches the aircraft.',
    credit: 'U.S. Navy photo by Mass Communication Specialist 3rd Class James R. Evans',
    license: 'Public domain',
    page: CC + 'US Navy 071101-N-7981E-023 Aviation Structural Mechanic 3rd Class Christopher Hoard uses a band saw to cut apart a damaged tow bar tongue in the Aviation Intermediate Maintenance Department sheet metal shop aboard Nimitz-class.jpg',
  },
  '3.4': {
    kind: 'photo',
    src: '/figures/str1/measuring.jpg',
    caption:
      'Measuring sheet metal in the shop before it is cut: structural work is measured work — the instrument, its calibration and the reading discipline decide whether the part that arrives at the aircraft actually fits it.',
    credit: 'U.S. Navy photo by Photographer’s Mate Airman Peter Taylor',
    license: 'Public domain',
    page: CC + 'US Navy 041118-N-0246T-013 Aviation Structural Mechanic Airman Christopher Nettles of Delhi, La., measures sheet metal for a quality-of-life project in the Aircraft Intermediate Maintenance Department (AIMD) metal shop aboard.jpg',
  },
  '5.3': {
    kind: 'photo',
    src: '/figures/str1/corrosion-inspect.jpg',
    caption:
      'Inspecting for corrosion while a nacelle heat shield is replaced on a C-2A Greyhound: corrosion is found where panels come off and eyes go in — under shields, in laps and around fasteners, exactly where this lesson teaches you to look.',
    credit: 'U.S. Navy photo by Mass Communication Specialist 1st Class Mario A. Quiroga',
    license: 'Public domain',
    page: CC + 'US Navy 110128-N-0373Q-017 Hoang Danh inspects for corrosion while replacing the engine nacelle heat shield on a C-2A Greyhound Carrier On-Board De.jpg',
  },
  '5.4': {
    kind: 'photo',
    src: '/figures/str1/corrosion-control.jpg',
    caption:
      'Corrosion control work on a KC-135: treatment is a discipline, not an event — clean, remove, convert, protect and record, on the programme the operator’s CPC manual lays down.',
    credit: 'U.S. Air Force photo by Airman 1st Class Viviam Chiu',
    license: 'Public domain',
    page: CC + 'Corrosion control performs KC-135 maintenance (7385453).jpg',
  },
  '6.2': {
    kind: 'photo',
    src: '/figures/str1/penetrant-crack.jpg',
    caption:
      'A fluorescent penetrant indication under ultraviolet light: the crack was invisible in daylight. Penetrant does not find the crack for you — it makes the surface tell the truth, if the process was followed exactly.',
    credit: 'U.S. Air Force photo by Senior Airman Patrick Boyle',
    license: 'Public domain',
    page: CC + '35th MXS Nondestructive Inspection Airmen ensure safety and mission readiness (9240945).jpg',
  },
  '6.3': {
    kind: 'photo',
    src: '/figures/str1/eddy-current.jpg',
    caption:
      'Eddy current inspection on the bench, probe in hand and the flaw detector reading the part: the method reaches cracks the eye and the penetrant cannot — around fastener holes and under the surface — when it is calibrated on the right standard.',
    credit: 'U.S. Air Force photo by Senior Airman Christopher Sparks',
    license: 'Public domain',
    page: CC + 'NDI- It’s all in the details (5918540).jpg',
  },
  '8.1': {
    kind: 'photo',
    src: '/figures/str1/power-shear.jpg',
    caption:
      'An Aviation Structural Mechanic (Structures) feeds sheet metal into a power shear: layout and cutting are where a repair is won or lost — the part is the drawing, cut once, cut right.',
    credit: 'U.S. Department of Defense photo (Defense Visual Information / DPLA)',
    license: 'Public domain',
    page: CC + 'Aviation Structual Mechanic S (Structures) 2nd Class Ralph Scott slides a section of sheet metal into a power shear in an Aircraft Intermediate Maintenance Department (AIMD) shop - DPLA - 71c37b59a948d940223fdabf3ca9a384.jpeg',
  },
  '8.3': {
    kind: 'photo',
    src: '/figures/str1/rivet-patch.jpg',
    caption:
      'A rivet is set into a sheet metal patch: driving a rivet is a controlled upset — head formed, hole filled, sheet drawn up — and the inspection afterwards is by dimension and feel, not by hope.',
    credit: 'U.S. Department of Defense photo (Defense Visual Information / DPLA)',
    license: 'Public domain',
    page: CC + 'A rivet is inserted in a sheet metal aircraft patch during Exercise NIGHT TRAIN-GLOBAL SHIELD ’84 - DPLA - 702991ddaebb620d5511e0825e024ac1.jpeg',
  },
  '9.2': {
    kind: 'photo',
    src: '/figures/str1/tig-welding.jpg',
    caption:
      'TIG welding, torch in one hand and filler rod in the other: on aircraft tube, the weld is the structure — fit-up, heat control and a bead you would sign your name under.',
    credit: 'U.S. Air Force photo by Airman 1st Class Tasi Calip',
    license: 'Public domain',
    page: CC + '100th Maintenance Squadron metals technicians bring the heat (10151788).jpg',
  },
  '10.3': {
    kind: 'photo',
    src: '/figures/str1/fabric-sewing.jpg',
    caption:
      'Sewing wing covers at the Standard Aircraft Corporation: fabric covering is a structural process with a needle in it — the covering, its stitching and its finish carry air loads, and they are inspected like structure, because they are.',
    credit: 'Standard Aircraft Corporation photo, National Archives (NARA)',
    license: 'Public domain',
    page: CC + 'Airplanes - Materials - Fabric Dept., sewing wing covers, etc. From Standard Aircraft Corp. Elizabeth, N.J - NARA - 17340677.jpg',
  },
  '11.2': {
    kind: 'photo',
    src: '/figures/str1/composite-prep.jpg',
    caption:
      'Preparing the surface of a helicopter tip cap for composite repair: composite damage hides, and the repair begins before any material is mixed — with finding the full extent of the damage and preparing a surface the bond can trust.',
    credit: 'U.S. Navy photo by Mass Communication Specialist 2nd Class Steven Khor',
    license: 'Public domain',
    page: CC + 'US Navy 100107-N-4031K-013 viation Structural Mechanic 2nd Class Manuel Escobar, assigned to Aircraft Intermediate Maintenance Detachment, prepares the surface of an SH-60 Sea Hawk helicopter tip cap for composite repair at Nav.jpg',
  },
  '11.3': {
    kind: 'photo',
    src: '/figures/str1/resin-mixing.jpg',
    caption:
      'Mixing resin by weight on a scale for a composite repair: in composites, the ratio is the material. Weigh it, record it, respect the clock — the cure begins the moment the two parts meet.',
    credit: 'U.S. Air Force photo by Senior Airman Alex Lowe (AFCENT)',
    license: 'Public domain',
    page: CC + 'Sheet metal conducts composite repair (8460016).jpg',
  },
};

Object.assign(STR1_MEDIA, PART_A, PART_B, PART_C, PART_D, PART_E);
