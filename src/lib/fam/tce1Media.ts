// src/lib/fam/tce1Media.ts
//
// Registo de media das lições do curso Licence E (tce1) no formato de
// página desenhada (molde do HF1/Balões/REGS/Structures/M): cada lição
// tem UMA imagem — diagrama exacto desenhado pela casa a partir dos
// termos-chave da própria lição (tce1MediaParts/partA–D). A ponte de
// Práticas Padrão (partE, módulos 12–14, 23/dez/2026) usa o mesmo
// molde e, em três lições de procedimento, figuras oficiais da FAA
// em domínio público com crédito registado — a única excepção, e só
// com fonte oficial verificada: em dúvida sobre direitos, a imagem
// não entra (regra da casa).

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './tce1MediaParts/partA';
import { PART_B } from './tce1MediaParts/partB';
import { PART_C } from './tce1MediaParts/partC';
import { PART_D } from './tce1MediaParts/partD';
import { PART_E } from './tce1MediaParts/partE';

export const TCE1_MEDIA: Record<string, Hf1MediaEntry> = {};

Object.assign(TCE1_MEDIA, PART_A, PART_B, PART_C, PART_D, PART_E);
