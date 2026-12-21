// src/lib/fam/bal1Media.ts
//
// Registo de media das lições do curso de Balões (bal1) no formato de
// página desenhada (molde do HF1, ordem do proprietário 21/dez/2026):
// cada lição tem UMA imagem que mostra o que está a ser explicado —
// fotografia de domínio público com a fonte registada, ou diagrama
// exacto desenhado pela casa a partir do texto da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa).
// Registo espelhado em ~/workspace/hangar101/auditoria/
// bal1-media-registry-2026-12-21.md.
//
// As fotografias são todas de domínio público (verificado na
// Wikimedia Commons a 21/dez/2026, autor e licença registados).

import type { Hf1MediaEntry } from './hf1Media';

const CC = 'https://commons.wikimedia.org/wiki/File:';

export const BAL1_MEDIA: Record<string, Hf1MediaEntry> = {
  // ——— Module 0 ———
  '0.1': {
    kind: 'photo',
    src: '/figures/bal1/mass-ascent.jpg',
    caption:
      'A mass ascent at a balloon festival: every aircraft in this picture is a complete aircraft — envelope, basket, burner and crew — with no engine and no steering wheel. This course is about how that works, and how it is kept airworthy.',
    credit: 'Photo by Juliancolton',
    license: 'Public domain',
    page: CC + '2010 Mid-Hudson balloon festival.JPG',
  },

  // ——— Module 2 ———
  '2.1': {
    kind: 'photo',
    src: '/figures/bal1/inflation-1910s.jpg',
    caption:
      'Inflating a balloon before a crowd in St. Louis, in the early years of ballooning: the aircraft has changed less than almost any other in aviation — the principles in this module are the ones being used in this photograph.',
    credit: 'Unknown author (Library of Congress)',
    license: 'Public domain',
    page: CC + 'Crowd watching the inflation of a hot-air balloon on the grounds of St. Louis City Hall.jpg',
  },
  '2.3': {
    kind: 'photo',
    src: '/figures/bal1/basket.jpg',
    caption:
      'The wicker basket: the balloon’s fuselage, flight deck and cargo hold in one woven structure. Wicker is not nostalgia — it flexes on landing instead of breaking, and it is inspected like any other primary structure.',
    credit: 'Photo by Arpingstone (Adrian Pingstone)',
    license: 'Public domain',
    page: CC + 'Wicker.balloon.basket.bath.arp.jpg',
  },
  '2.5': {
    kind: 'photo',
    src: '/figures/bal1/night-glow.jpg',
    caption:
      'A special-shape balloon (the pirate parrot) lit by its burner at a night glow: a special shape is still an envelope with the same certification basis — the shape changes the aerodynamics and the handling, not the rules.',
    credit: 'Photo by Pseudopanax',
    license: 'Public domain',
    page: CC + 'Night Glow at 2015 Wairarapa Balloon Festival (with Peg Leg Pete the Pirate Parrot special shape balloon).jpg',
  },

  // ——— Module 3 ———
  '3.1': {
    kind: 'photo',
    src: '/figures/bal1/burner-flame.jpg',
    caption:
      'The burner at work: a controlled flame heats the air inside the envelope through the mouth. Everything in this lesson — valves, hoses, tanks and vapour pressure — exists to make this flame available on demand and shut off on command.',
    credit: 'Photo by Arpingstone (Adrian Pingstone)',
    license: 'Public domain',
    page: CC + 'Flame.inflates.balloon.bath.arp.jpg',
  },
  '3.2': {
    kind: 'photo',
    src: '/figures/bal1/basket-top.jpg',
    caption:
      'Looking down into the basket: burner block, fuel cylinders and instruments in one compact installation. The top view is the working view — it is what the pilot and the ground crew actually check before flight.',
    credit: 'Photo by Arpingstone (Adrian Pingstone)',
    license: 'Public domain',
    page: CC + 'Top.view.of.basket.bath.arp.jpg',
  },

  // ——— Module 8 ———
  '8.4': {
    kind: 'photo',
    src: '/figures/bal1/layout-field.jpg',
    caption:
      'Envelopes laid out on the field in the early stage of inflation: this is the layout this lesson teaches — the envelope stretched downwind, the basket at the crown, the fan at the mouth.',
    credit: 'Photo by W. C. Persons',
    license: 'Public domain',
    page: CC + 'Hot air balloons in early stage of inflation at a field in South St. Louis.jpg',
  },
  '8.5': {
    kind: 'photo',
    src: '/figures/bal1/cold-inflation.jpg',
    caption:
      'Cold inflation: the fan fills the envelope with ambient air before any flame is lit. The envelope takes its shape cold — the burner only enters the story once the mouth is open and the envelope is standing.',
    credit: 'Wikimedia Commons contributor',
    license: 'Public domain',
    page: CC + 'Yellow.balloon.inflation.arp.jpg',
  },

  // ——— Module 13 ———
  '13.1': {
    kind: 'photo',
    src: '/figures/bal1/gas-history.jpg',
    caption:
      'Thaddeus Lowe’s Civil War balloon operations: gas ballooning is the older discipline — the hot air balloon is the newcomer. The net over the envelope is the mark of the classic netted system.',
    credit: 'Photo by Brady & Co.',
    license: 'Public domain',
    page: CC + 'Thaddeus Lowe balloon test.jpg',
  },
  '13.2': {
    kind: 'photo',
    src: '/figures/bal1/gas-filling.jpg',
    caption:
      'Filling a gas balloon from barrels of lifting gas through the filling apparatus: no burner, no fan — the gas itself is the lift, and handling it is the central skill of this module.',
    credit: 'Library of Congress',
    license: 'Public domain',
    page: CC + 'Inflated balloon with filling apparatus attached to barrels of gas LCCN2002736260.tif',
  },
};

import { DIAGRAMS } from './bal1Diagrams';
Object.assign(BAL1_MEDIA, DIAGRAMS);
