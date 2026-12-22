// src/lib/fam/ewis1Media.ts
//
// Registo de media das lições do curso EWIS One (ewis1) no formato de
// página desenhada (molde do HF1/Balões/REGS, ordem do proprietário
// 21/dez/2026): cada lição tem UMA imagem que mostra o que está a ser
// explicado — diagrama exacto desenhado pela casa a partir dos termos-
// chave e do texto da própria lição (ewis1MediaParts/partA–D).
// A 21/dez/2026 as lições centrais ganharam fotografias reais
// verificadas uma a uma (autor + licença na página da Commons):
// 9 fotografias (8 de domínio público, 1 CC BY-SA 3.0 creditada) e
// 30 diagramas em 39 lições. Em dúvida sobre direitos, a imagem não
// entra (regra da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/ewis1-media-registry-2026-12-21.md.

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './ewis1MediaParts/partA';
import { PART_B } from './ewis1MediaParts/partB';
import { PART_C } from './ewis1MediaParts/partC';
import { PART_D } from './ewis1MediaParts/partD';

export const EWIS1_MEDIA: Record<string, Hf1MediaEntry> = {};

Object.assign(EWIS1_MEDIA, PART_A, PART_B, PART_C, PART_D);
