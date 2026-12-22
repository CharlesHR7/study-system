// src/lib/fam/easaM8Media.ts
//
// Registo de media das lições do curso EASA Module 8 (easa-m8) no
// formato de página desenhada (molde do HF1/Balões/REGS/M10/M9/M7/
// M6/M11/M1/M2/M3/M4/M5, ordem do proprietário 21/dez/2026): cada
// lição tem UMA imagem que mostra o que está a ser explicado —
// fotografia de direitos limpos verificada uma a uma na Wikimedia
// Commons (autor e licença lidos nos metadados do ficheiro;
// easaM8Photos.ts), ou diagrama exacto desenhado pela casa a
// partir dos Key terms da própria lição (easaM8MediaParts/
// partA–B). Em dúvida sobre direitos, a imagem não entra (regra
// da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/easa-m8-media-registry-2026-12-21.md.
//
// As fotografias entram DEPOIS das partes de diagramas no objecto
// final, por isso vencem o diagrama da mesma lição. Temas com
// fotografia real: vórtice de ponta de asa (NASA) e cone de vapor
// transónico (U.S. Navy).

import type { Hf1MediaEntry } from './hf1Media';
import { PARTA } from './easaM8MediaParts/partA';
import { PARTB } from './easaM8MediaParts/partB';
import { EASA_M8_PHOTOS } from './easaM8Photos';

export const EASA_M8_MEDIA: Record<string, Hf1MediaEntry> = {
  ...PARTA,
  ...PARTB,
  ...EASA_M8_PHOTOS,
};
