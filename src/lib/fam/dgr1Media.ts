// src/lib/fam/dgr1Media.ts
//
// Registo de media das lições do curso Dangerous Goods One (dgr1) no
// formato de página desenhada (molde do HF1/Balões/REGS, ordem do
// proprietário 21/dez/2026): cada lição tem UMA imagem que mostra o
// que está a ser explicado — fotografia de domínio público com a
// fonte registada, ou diagrama exacto desenhado pela casa a partir
// dos termos-chave da própria lição (dgr1MediaParts/partA–C). Em
// dúvida sobre direitos, a imagem não entra (regra da casa). Registo
// espelhado em ~/workspace/hangar101/auditoria/
// dgr1-media-registry-2026-12-21.md.
//
// A fotografia é de domínio público (força aérea dos EUA, verificado
// na Wikimedia Commons a 21/dez/2026, autor e licença registados).

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './dgr1MediaParts/partA';
import { PART_B } from './dgr1MediaParts/partB';
import { PART_C } from './dgr1MediaParts/partC';

const CC = 'https://commons.wikimedia.org/wiki/File:';

export const DGR1_MEDIA: Record<string, Hf1MediaEntry> = {
  // ——— Fotografia (domínio público) ———
  '2.1': {
    kind: 'photo',
    src: '/figures/dgr1/aviation-gas-placard.jpg',
    caption:
      'An aviation-gasoline placard on a tank car: the enlarged form of the label of this lesson — one shape, one colour, one number, read the same way in every country. On the package the diamond is 100 mm; on the vehicle it grows into this.',
    credit: 'U.S. Air Force photo by Staff Sgt. Jeffrey M. Schultze',
    license: 'Public domain',
    page: CC + 'USAF aviation gas placard 160120-F-GU448-011.jpg',
  },
};

Object.assign(DGR1_MEDIA, PART_A, PART_B, PART_C);
