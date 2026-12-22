// src/lib/fam/easaM3Media.ts
//
// Registo de media das lições do curso EASA Module 3 (easa-m3) no
// formato de página desenhada (molde do HF1/Balões/REGS/M10/M9/M7/
// M6/M11/M1/M2, ordem do proprietário 21/dez/2026): cada lição tem
// UMA imagem que mostra o que está a ser explicado — fotografia de
// direitos limpos verificada uma a uma na Wikimedia Commons (autor
// e licença lidos nos metadados do ficheiro; easaM3Photos.ts), ou
// diagrama exacto desenhado pela casa a partir dos Key terms da
// própria lição (easaM3MediaParts/partA–D). Em dúvida sobre
// direitos, a imagem não entra (regra da casa). Registo espelhado
// em ~/workspace/hangar101/auditoria/easa-m3-media-registry-2026-12-21.md.
//
// As fotografias entram DEPOIS das partes de diagramas no objecto
// final, por isso vencem o diagrama da mesma lição. Temas com
// fotografia real: baterias, termopar, multímetro, condensadores,
// íman, motor DC e transformadores.

import type { Hf1MediaEntry } from './hf1Media';
import { PARTA } from './easaM3MediaParts/partA';
import { PARTB } from './easaM3MediaParts/partB';
import { PARTC } from './easaM3MediaParts/partC';
import { PARTD } from './easaM3MediaParts/partD';
import { EASA_M3_PHOTOS } from './easaM3Photos';

export const EASA_M3_MEDIA: Record<string, Hf1MediaEntry> = {
  ...PARTA,
  ...PARTB,
  ...PARTC,
  ...PARTD,
  ...EASA_M3_PHOTOS,
};
