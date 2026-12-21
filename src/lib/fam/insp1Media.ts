// src/lib/fam/insp1Media.ts
//
// Registo de media das lições do curso Aircraft Inspection One (insp1)
// no formato de página desenhada (molde do HF1/Balões/REGS, ordem do
// proprietário 21/dez/2026): cada lição tem UMA imagem que mostra o que
// está a ser explicado — fotografia de domínio público com a fonte
// registada, ou diagrama exacto desenhado pela casa a partir dos termos-
// chave da própria lição (insp1MediaParts/partA–D). Em dúvida sobre
// direitos, a imagem não entra (regra da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/insp1-media-registry-2026-12-21.md.
//
// As fotografias são de domínio público (forças armadas dos EUA,
// verificado na Wikimedia Commons a 21/dez/2026, autor e licença
// registados).

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './insp1MediaParts/partA';
import { PART_B } from './insp1MediaParts/partB';
import { PART_C } from './insp1MediaParts/partC';
import { PART_D } from './insp1MediaParts/partD';

const CC = 'https://commons.wikimedia.org/wiki/File:';

export const INSP1_MEDIA: Record<string, Hf1MediaEntry> = {
  // ——— Fotografias (domínio público) ———
  '1.1': {
    kind: 'photo',
    src: '/figures/insp1/photo-preflight-check-f15e.jpg',
    caption:
      'Pre-flight checks on an F-15E Strike Eagle at RAF Lakenheath: the arrival and transit check at work — the record reviewed first, the same route walked every time, and reported events expanding the task beyond the walk-around.',
    credit: 'U.S. Air Force photo by Senior Airman Madeline Herzog',
    license: 'Public domain',
    page: CC + 'Liberty Wing finishes WHM strong (6569198).jpg',
  },
  '2.7': {
    kind: 'photo',
    src: '/figures/insp1/photo-borescope-jet-engine.jpg',
    caption:
      'A machinist’s mate borescopes a jet engine aboard USS Harry S. Truman, checking for internal damage after foreign object damage: the borescope carries the eye where the head cannot go — remote visual inspection, with all of Module 3’s discipline at the end of the probe.',
    credit: 'U.S. Navy photo by Photographer’s Mate Airman Justin S. Osborne',
    license: 'Public domain',
    page: CC + 'US Navy 021230-N-0382O-002 borescoping a jet engine.jpg',
  },
};

Object.assign(INSP1_MEDIA, PART_A, PART_B, PART_C, PART_D);
