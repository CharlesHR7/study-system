// src/lib/fam/easaM17Media.ts
//
// Registo de media das lições do curso EASA Module 17 (easa-m17) no
// formato de página desenhada (molde do HF1/Balões/REGS/M10/M9/M7/
// M6/M11/M12/M13/M14/M15/M16, ordem do proprietário 21/dez/2026):
// cada lição tem UMA imagem que mostra o que está a ser explicado —
// fotografia de direitos limpos verificada uma a uma na Wikimedia
// Commons (autor e licença lidos nos metadados do ficheiro;
// easaM17Photos.ts), ou diagrama exacto desenhado pela casa a
// partir dos Key terms da própria lição (easaM17MediaParts/
// partA–D). Em dúvida sobre direitos, a imagem não entra (regra
// da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/easa-m17-media-registry-2026-12-21.md.
//
// As fotografias entram DEPOIS das partes de diagramas no objecto
// final, por isso vencem o diagrama da mesma lição. Temas centrais
// com fotografia real verificada: hélice de madeira laminada,
// hélice composta de passo variável (Dowty R391), cubo em corte,
// instalação/spinner (C-47), governador (PCU5000) e embandeiramento
// (Chanute Field, 1944). Tracking e ensaio em terra sem fotografia
// de licença limpa verificável nesta sessão — diagrama da casa.

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './easaM17MediaParts/partA';
import { PART_B } from './easaM17MediaParts/partB';
import { PART_C } from './easaM17MediaParts/partC';
import { PART_D } from './easaM17MediaParts/partD';
import { EASA_M17_PHOTOS } from './easaM17Photos';

export const EASA_M17_MEDIA: Record<string, Hf1MediaEntry> = {
  ...PART_A,
  ...PART_B,
  ...PART_C,
  ...PART_D,
  ...EASA_M17_PHOTOS,
};
