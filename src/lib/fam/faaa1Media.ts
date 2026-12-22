// src/lib/fam/faaa1Media.ts
//
// Registo de media das lições do curso FAA Airframe (faaa1) no formato
// de página desenhada (molde do HF1/faag1): cada lição tem UMA imagem —
// diagrama exacto desenhado pela casa a partir dos termos-chave da
// própria lição (faaa1MediaParts/partA–D). Nenhuma fotografia entra
// neste curso: em dúvida sobre direitos, a imagem não entra (regra
// da casa) — os diagramas são 100% da casa.

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './faaa1MediaParts/partA';
import { PART_B } from './faaa1MediaParts/partB';
import { PART_C } from './faaa1MediaParts/partC';
import { PART_D } from './faaa1MediaParts/partD';

export const FAAA1_MEDIA: Record<string, Hf1MediaEntry> = {};

Object.assign(FAAA1_MEDIA, PART_A, PART_B, PART_C, PART_D);
