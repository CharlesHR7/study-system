// src/lib/fam/tce1Media.ts
//
// Registo de media das lições do curso Licence E (tce1) no formato de
// página desenhada (molde do HF1/Balões/REGS/Structures/M): cada lição
// tem UMA imagem — diagrama exacto desenhado pela casa a partir dos
// termos-chave da própria lição (tce1MediaParts/partA–D). Nenhuma
// fotografia entra neste curso: em dúvida sobre direitos, a imagem
// não entra (regra da casa) — os diagramas são 100% da casa.

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './tce1MediaParts/partA';
import { PART_B } from './tce1MediaParts/partB';
import { PART_C } from './tce1MediaParts/partC';
import { PART_D } from './tce1MediaParts/partD';

export const TCE1_MEDIA: Record<string, Hf1MediaEntry> = {};

Object.assign(TCE1_MEDIA, PART_A, PART_B, PART_C, PART_D);
