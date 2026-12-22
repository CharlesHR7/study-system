// src/lib/fam/tcm1Media.ts
//
// Registo de media das lições do curso Licence M (tcm1) no formato de
// página desenhada (molde do HF1/Balões/REGS/Structures): cada lição
// tem UMA imagem — diagrama exacto desenhado pela casa a partir dos
// termos-chave da própria lição (tcm1MediaParts/partA–D). Nenhuma
// fotografia entra neste curso: em dúvida sobre direitos, a imagem
// não entra (regra da casa) — os diagramas são 100% da casa.

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './tcm1MediaParts/partA';
import { PART_B } from './tcm1MediaParts/partB';
import { PART_C } from './tcm1MediaParts/partC';
import { PART_D } from './tcm1MediaParts/partD';

export const TCM1_MEDIA: Record<string, Hf1MediaEntry> = {};

Object.assign(TCM1_MEDIA, PART_A, PART_B, PART_C, PART_D);
