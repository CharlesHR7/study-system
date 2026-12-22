// src/lib/fam/anccel1Media.ts
//
// Registo de media das lições do curso ANAC Célula (anccel1) no formato
// de página desenhada (molde do HF1/ancbas1): cada lição tem UMA imagem —
// diagrama exacto desenhado pela casa a partir dos termos-chave da
// própria lição (anccel1MediaParts/partA–D). Nenhuma fotografia entra
// neste curso: em dúvida sobre direitos, a imagem não entra (regra
// da casa) — os diagramas são 100% da casa.

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './anccel1MediaParts/partA';
import { PART_B } from './anccel1MediaParts/partB';
import { PART_C } from './anccel1MediaParts/partC';
import { PART_D } from './anccel1MediaParts/partD';

export const ANCCEL1_MEDIA: Record<string, Hf1MediaEntry> = {};

Object.assign(ANCCEL1_MEDIA, PART_A, PART_B, PART_C, PART_D);
