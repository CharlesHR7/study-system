// src/lib/fam/easaM14Media.ts
//
// Registo de media das lições do curso EASA Module 14 (easa-m14) no
// formato de página desenhada (molde do HF1/Balões/REGS/M10/M9/M7/
// M6/M11/M12/M13, ordem do proprietário 21/dez/2026): cada lição tem
// UMA imagem que mostra o que está a ser explicado — fotografia de
// direitos limpos verificada uma a uma na Wikimedia Commons (autor
// e licença lidos nos metadados do ficheiro; easaM14Photos.ts), ou
// diagrama exacto desenhado pela casa a partir dos Key terms da
// própria lição (easaM14MediaParts/partA–D). Em dúvida sobre
// direitos, a imagem não entra (regra da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/easa-m14-media-registry-2026-12-21.md.
//
// As fotografias entram DEPOIS das partes de diagramas no objecto
// final, por isso vencem o diagrama da mesma lição. Temas centrais
// pedidos pelo proprietário com fotografia real: turbinas, sensores
// EGT (termopar) e instrumentos/displays de motor — com foto
// verificada. FADEC e sensores N1 ficaram com diagrama da casa por
// falta de fotografia de direitos verificáveis à altura do tema.

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './easaM14MediaParts/partA';
import { PART_B } from './easaM14MediaParts/partB';
import { PART_C } from './easaM14MediaParts/partC';
import { PART_D } from './easaM14MediaParts/partD';
import { EASA_M14_PHOTOS } from './easaM14Photos';

export const EASA_M14_MEDIA: Record<string, Hf1MediaEntry> = {
  ...PART_A,
  ...PART_B,
  ...PART_C,
  ...PART_D,
  ...EASA_M14_PHOTOS,
};
