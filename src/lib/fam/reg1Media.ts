// src/lib/fam/reg1Media.ts
//
// Registo de media das lições do curso REGS (reg1) no formato de
// página desenhada (molde do HF1/Balões, ordem do proprietário
// 21/dez/2026): cada lição tem UMA imagem que mostra o que está a ser
// explicado — fotografia de domínio público com a fonte registada,
// ou diagrama exacto desenhado pela casa a partir dos termos-chave da
// própria lição (reg1MediaParts/partA–D). Em dúvida sobre direitos, a
// imagem não entra (regra da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/reg1-media-registry-2026-12-21.md.
//
// As fotografias são todas de domínio público (forças armadas dos
// EUA, verificado na Wikimedia Commons a 21/dez/2026, autor e licença
// registados).

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './reg1MediaParts/partA';
import { PART_B } from './reg1MediaParts/partB';
import { PART_C } from './reg1MediaParts/partC';
import { PART_D } from './reg1MediaParts/partD';
import { PART_E } from './reg1MediaParts/partE';

const CC = 'https://commons.wikimedia.org/wiki/File:';

export const REG1_MEDIA: Record<string, Hf1MediaEntry> = {
  // ——— Fotografias (domínio público) ———
  '8.2': {
    kind: 'photo',
    src: '/figures/reg1/preflight-check.jpg',
    caption:
      'Pre-flight checks on an F-15C: the work is only as good as the data and the method behind it. Standard 571.02 is where the regulation fixes that — manufacturer’s instructions or equivalent approved data, executed with the methods the industry accepts.',
    credit: 'U.S. Air Force photo by Airman 1st Class John Crawford',
    license: 'Public domain',
    page: CC + '493rd Fighter Squadron training sorties (4520137).jpg',
  },
  '10.1': {
    kind: 'photo',
    src: '/figures/reg1/iso-inspection.jpg',
    caption:
      'An isochronal inspection on a C-130J: a scheduled inspection is the maintenance schedule made visible — the aircraft is opened, examined and returned to service because the approved schedule said so, at the interval the schedule fixed.',
    credit: 'U.S. Air Force photo by Airman 1st Class David S. Calcote',
    license: 'Public domain',
    page: CC + '374 MXS Checks off mission readiness with ISO inspections (9019577).jpg',
  },
  '10.4': {
    kind: 'photo',
    src: '/figures/reg1/brake-job.jpg',
    caption:
      'A brake unit comes off after a post-flight inspection found a crack in the heat shield: a defect found is a defect recorded and controlled until rectification — that chain, not the wrench work, is what this lesson is about.',
    credit: 'U.S. Air Force photo by Tech. Sgt. Michael Boquette',
    license: 'Public domain',
    page: CC + 'Brake Job DVIDS119868.jpg',
  },
  '11.1': {
    kind: 'photo',
    src: '/figures/reg1/hangar-crew.jpg',
    caption:
      'Maintenance inside a hangar bay: an approved maintenance organization is this scene turned into a system — certificate, ratings, facilities, people and procedures, all of it written down in the maintenance policy manual.',
    credit: 'U.S. Navy photo by Mass Communication Specialist 2nd Class John Philip Wagner Jr.',
    license: 'Public domain',
    page: CC + 'Sailors conduct aircraft maintenance aboard USS Carl Vinson 150216-N-TP834-467.jpg',
  },
};

Object.assign(REG1_MEDIA, PART_A, PART_B, PART_C, PART_D, PART_E);
