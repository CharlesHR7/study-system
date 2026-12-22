// src/lib/fam/easaM6Media.ts
//
// Registo de media das lições do curso EASA Module 6 (easa-m6) no
// formato de página desenhada (molde do HF1/Balões/REGS/M10/M9/M7,
// ordem do proprietário 21/dez/2026): cada lição tem UMA imagem que
// mostra o que está a ser explicado — fotografia de direitos limpos
// verificada uma a uma na Wikimedia Commons (autor e licença lidos
// nos metadados do ficheiro; easaM6Photos.ts), ou diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição
// (easaM6MediaParts/partA–F). Em dúvida sobre direitos, a imagem
// não entra (regra da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/easa-m6-media-registry-2026-12-21.md.
//
// As fotografias entram DEPOIS das partes de diagramas no objecto
// final, por isso vencem o diagrama da mesma lição. Temas centrais
// pedidos pelo proprietário com fotografia real: fixadores,
// cabos de comando, molas, rolamentos, tubagens e materiais
// compósitos.

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './easaM6MediaParts/partA';
import { PART_B } from './easaM6MediaParts/partB';
import { PART_C } from './easaM6MediaParts/partC';
import { PART_D } from './easaM6MediaParts/partD';
import { PART_E } from './easaM6MediaParts/partE';
import { PART_F } from './easaM6MediaParts/partF';
import { EASA_M6_PHOTOS } from './easaM6Photos';

export const EASA_M6_MEDIA: Record<string, Hf1MediaEntry> = {
  ...PART_A,
  ...PART_B,
  ...PART_C,
  ...PART_D,
  ...PART_E,
  ...PART_F,
  ...EASA_M6_PHOTOS,
};
