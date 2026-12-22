// src/lib/fam/easaM11Media.ts
//
// Registo de media das lições do curso EASA Module 11 (easa-m11) no
// formato de página desenhada (molde do HF1/Balões/REGS/M10/M9/M7/M6,
// ordem do proprietário 21/dez/2026): cada lição tem UMA imagem que
// mostra o que está a ser explicado — fotografia de direitos limpos
// verificada uma a uma na Wikimedia Commons (autor e licença lidos
// nos metadados do ficheiro; easaM11Photos.ts), ou diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição
// (easaM11MediaParts/partA–F). Em dúvida sobre direitos, a imagem
// não entra (regra da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/easa-m11-media-registry-2026-12-21.md.
//
// As fotografias entram DEPOIS das partes de diagramas no objecto
// final, por isso vencem o diagrama da mesma lição. Temas centrais
// pedidos pelo proprietário com fotografia real: estrutura,
// comandos de voo, hidráulica, trem, pneumática (bota de degelo),
// combustível, protecção ao gelo/fogo, cabine/AC, oxigénio, luzes —
// com foto verificada em estrutura, comandos (flaps e equilíbrio de
// massa), AC/cabine, hidráulica, gelo (bota), trem/travões e
// oxigénio; combustível, fogo e luzes ficaram com diagrama da casa
// por falta de fotografia de direitos verificáveis à altura do tema.

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './easaM11MediaParts/partA';
import { PART_B } from './easaM11MediaParts/partB';
import { PART_C } from './easaM11MediaParts/partC';
import { PART_D } from './easaM11MediaParts/partD';
import { PART_E } from './easaM11MediaParts/partE';
import { PART_F } from './easaM11MediaParts/partF';
import { EASA_M11_PHOTOS } from './easaM11Photos';

export const EASA_M11_MEDIA: Record<string, Hf1MediaEntry> = {
  ...PART_A,
  ...PART_B,
  ...PART_C,
  ...PART_D,
  ...PART_E,
  ...PART_F,
  ...EASA_M11_PHOTOS,
};
