// src/lib/fam/fts1Media.ts
//
// Registo de media das lições do curso Fuel Tank Safety One (fts1) no
// formato de página desenhada (molde do HF1/Balões/REGS, ordem do
// proprietário 21/dez/2026): cada lição tem UMA imagem que mostra o
// que está a ser explicado — fotografia de domínio público / CC com a
// fonte registada, ou diagrama exacto desenhado pela casa a partir do
// texto e dos Key terms da própria lição (fts1MediaParts/partA–D).
// Na conversão entraram diagramas da casa; a 21/dez/2026 as lições
// centrais ganharam fotografias reais verificadas (11 fotografias de
// domínio público, fontes registadas entrada a entrada): 28 diagramas
// e 11 fotografias em 39 lições. Em dúvida sobre direitos, a imagem
// não entra (regra da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/fts1-media-registry-2026-12-21.md.

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './fts1MediaParts/partA';
import { PART_B } from './fts1MediaParts/partB';
import { PART_C } from './fts1MediaParts/partC';
import { PART_D } from './fts1MediaParts/partD';

export const FTS1_MEDIA: Record<string, Hf1MediaEntry> = {};

Object.assign(FTS1_MEDIA, PART_A, PART_B, PART_C, PART_D);
