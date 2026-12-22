// src/lib/fam/ancbas1Media.ts
//
// Registo de media das lições do curso ANAC Básico (ancbas1) no formato
// de página desenhada (molde do HF1/faag1): cada lição tem UMA imagem —
// diagrama exacto desenhado pela casa a partir dos termos-chave da
// própria lição (ancbas1MediaParts/partA–D). Nenhuma fotografia entra
// neste curso: em dúvida sobre direitos, a imagem não entra (regra
// da casa) — os diagramas são 100% da casa.

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './ancbas1MediaParts/partA';
import { PART_B } from './ancbas1MediaParts/partB';
import { PART_C } from './ancbas1MediaParts/partC';
import { PART_D } from './ancbas1MediaParts/partD';

export const ANCBAS1_MEDIA: Record<string, Hf1MediaEntry> = {};

Object.assign(ANCBAS1_MEDIA, PART_A, PART_B, PART_C, PART_D);
