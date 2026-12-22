// src/lib/fam/faag1Media.ts
//
// Registo de media das lições do curso FAA General (faag1) no formato
// de página desenhada (molde do HF1/tcm1): cada lição tem UMA imagem —
// diagrama exacto desenhado pela casa a partir dos termos-chave da
// própria lição (faag1MediaParts/partA–D). Nenhuma fotografia entra
// neste curso: em dúvida sobre direitos, a imagem não entra (regra
// da casa) — os diagramas são 100% da casa.

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './faag1MediaParts/partA';
import { PART_B } from './faag1MediaParts/partB';
import { PART_C } from './faag1MediaParts/partC';
import { PART_D } from './faag1MediaParts/partD';

export const FAAG1_MEDIA: Record<string, Hf1MediaEntry> = {};

Object.assign(FAAG1_MEDIA, PART_A, PART_B, PART_C, PART_D);
