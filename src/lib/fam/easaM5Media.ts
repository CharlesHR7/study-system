// src/lib/fam/easaM5Media.ts
//
// Registo de media das lições do curso EASA Module 5 (easa-m5) no
// formato de página desenhada (molde do HF1/Balões/REGS/M10/M9/M7/
// M6/M11/M1/M2/M3/M4, ordem do proprietário 21/dez/2026): cada
// lição tem UMA imagem que mostra o que está a ser explicado —
// fotografia de direitos limpos verificada uma a uma na Wikimedia
// Commons (autor e licença lidos nos metadados do ficheiro;
// easaM5Photos.ts), ou diagrama exacto desenhado pela casa a
// partir dos Key terms da própria lição (easaM5MediaParts/
// partA–B). Em dúvida sobre direitos, a imagem não entra (regra
// da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/easa-m5-media-registry-2026-12-21.md.
//
// As fotografias entram DEPOIS das partes de diagramas no objecto
// final, por isso vencem o diagrama da mesma lição. Temas com
// fotografia real: cockpit de vidro, fibra óptica, pulseira
// antiestática e satélite GPS.

import type { Hf1MediaEntry } from './hf1Media';
import { PARTA } from './easaM5MediaParts/partA';
import { PARTB } from './easaM5MediaParts/partB';
import { EASA_M5_PHOTOS } from './easaM5Photos';

export const EASA_M5_MEDIA: Record<string, Hf1MediaEntry> = {
  ...PARTA,
  ...PARTB,
  ...EASA_M5_PHOTOS,
};
