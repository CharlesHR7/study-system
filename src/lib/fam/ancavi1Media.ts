// src/lib/fam/ancavi1Media.ts
//
// Registo de media das lições do curso ANAC Aviônicos
// (ancavi1) no formato de página desenhada (molde do HF1/ancgmp1):
// cada lição tem UMA imagem — diagrama exacto desenhado pela casa a
// partir dos termos-chave da própria lição (ancavi1MediaParts/
// partA–D). Nenhuma fotografia entra neste curso: em dúvida sobre
// direitos, a imagem não entra (regra da casa) — os diagramas são
// 100% da casa.

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './ancavi1MediaParts/partA';
import { PART_B } from './ancavi1MediaParts/partB';
import { PART_C } from './ancavi1MediaParts/partC';
import { PART_D } from './ancavi1MediaParts/partD';

export const ANCAVI1_MEDIA: Record<string, Hf1MediaEntry> = {};

Object.assign(ANCAVI1_MEDIA, PART_A, PART_B, PART_C, PART_D);
