// src/lib/fam/easaM1Media.ts
//
// Registo de media das lições do curso EASA Module 1 (easa-m1) no
// formato de página desenhada (molde do HF1/Balões/REGS/M10/M9/M7/M6/
// M11, ordem do proprietário 21/dez/2026): cada lição tem UMA imagem
// que mostra o que está a ser explicado — neste módulo a media
// natural é o diagrama exacto desenhado pela casa a partir dos Key
// terms da própria lição (figuras geométricas, gráficos, triângulos
// e vectores são o assunto do módulo), em easaM1MediaParts/partA–B.
// Nenhuma fotografia externa entra neste módulo: nenhuma foi
// necessária para mostrar o assunto, e em dúvida sobre direitos a
// imagem não entra (regra da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/easa-m1-media-registry-2026-12-21.md.

import type { Hf1MediaEntry } from './hf1Media';
import { PARTA } from './easaM1MediaParts/partA';
import { PARTB } from './easaM1MediaParts/partB';

export const EASA_M1_MEDIA: Record<string, Hf1MediaEntry> = {
  ...PARTA,
  ...PARTB,
};
