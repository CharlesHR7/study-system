// src/lib/fam/ancgmp1Media.ts
//
// Registo de media das lições do curso ANAC Grupo Motopropulsor
// (ancgmp1) no formato de página desenhada (molde do HF1/anccel1):
// cada lição tem UMA imagem — diagrama exacto desenhado pela casa a
// partir dos termos-chave da própria lição (ancgmp1MediaParts/
// partA–D). Nenhuma fotografia entra neste curso: em dúvida sobre
// direitos, a imagem não entra (regra da casa) — os diagramas são
// 100% da casa.

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './ancgmp1MediaParts/partA';
import { PART_B } from './ancgmp1MediaParts/partB';
import { PART_C } from './ancgmp1MediaParts/partC';
import { PART_D } from './ancgmp1MediaParts/partD';

export const ANCGMP1_MEDIA: Record<string, Hf1MediaEntry> = {};

Object.assign(ANCGMP1_MEDIA, PART_A, PART_B, PART_C, PART_D);
