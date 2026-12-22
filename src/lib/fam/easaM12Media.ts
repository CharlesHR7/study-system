// src/lib/fam/easaM12Media.ts
//
// Registo de media das lições do curso EASA Module 12 (easa-m12) no
// formato de página desenhada (molde do HF1/Balões/REGS/M10/M9/M7/
// M6/M11, ordem do proprietário 21/dez/2026): cada lição tem UMA
// imagem que mostra o que está a ser explicado — fotografia de
// direitos limpos verificada uma a uma na Wikimedia Commons (autor
// e licença lidos nos metadados do ficheiro; easaM12Photos.ts), ou
// diagrama exacto desenhado pela casa a partir dos Key terms da
// própria lição (easaM12MediaParts/partA–C). Em dúvida sobre
// direitos, a imagem não entra (regra da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/easa-m12-media-registry-2026-12-21.md.
//
// As fotografias entram DEPOIS das partes de diagramas no objecto
// final, por isso vencem o diagrama da mesma lição. Temas centrais
// pedidos pelo proprietário com fotografia real: rotor principal/
// cauda, swashplate, transmissão, vibração, comandos — com foto
// verificada em autorotação, swashplate, fenestron (rotor de
// cauda), cabeça do rotor, painel, guincho e trem; transmissão e
// vibração ficaram com diagrama da casa por falta de fotografia de
// direitos verificáveis à altura do tema.

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './easaM12MediaParts/partA';
import { PART_B } from './easaM12MediaParts/partB';
import { PART_C } from './easaM12MediaParts/partC';
import { EASA_M12_PHOTOS } from './easaM12Photos';

export const EASA_M12_MEDIA: Record<string, Hf1MediaEntry> = {
  ...PART_A,
  ...PART_B,
  ...PART_C,
  ...EASA_M12_PHOTOS,
};
