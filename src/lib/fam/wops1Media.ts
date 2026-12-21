// src/lib/fam/wops1Media.ts
//
// Registo de media das lições do curso Winter Operations One (wops1)
// no formato de página desenhada (molde do HF1/Balões/REGS, ordem do
// proprietário 21/dez/2026): cada lição tem UMA imagem que mostra o
// que está a ser explicado — fotografia verificada na Wikimedia
// Commons (autor e licença registados), ou diagrama exacto desenhado
// pela casa a partir dos Key terms e do texto da própria lição
// (wops1MediaParts/partA–B). Em dúvida sobre direitos, a imagem não
// entra (regra da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/wops1-media-registry-2026-12-21.md.
//
// Fotografias: 3 (1.5 domínio público, 3.3 CC BY-SA 3.0, 3.5 domínio
// público), verificadas nas páginas-fonte da Wikimedia Commons a
// 21/dez/2026. As restantes 36 lições são diagramas da casa.

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './wops1MediaParts/partA';
import { PART_B } from './wops1MediaParts/partB';

export const WOPS1_MEDIA: Record<string, Hf1MediaEntry> = {
  ...PART_A,
  ...PART_B,
};
