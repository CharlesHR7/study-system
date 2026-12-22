// src/lib/fam/easaM15Media.ts
//
// Registo de media das lições do curso EASA Module 15 (easa-m15) no
// formato de página desenhada (molde do HF1/Balões/REGS/M10/M9/M7/
// M6/M11/M12/M13/M14, ordem do proprietário 21/dez/2026): cada lição
// tem UMA imagem que mostra o que está a ser explicado — fotografia
// de direitos limpos verificada uma a uma na Wikimedia Commons
// (autor e licença lidos nos metadados do ficheiro; easaM15Photos.ts),
// ou diagrama exacto desenhado pela casa a partir dos Key terms da
// própria lição (easaM15MediaParts/partA–D). Em dúvida sobre
// direitos, a imagem não entra (regra da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/easa-m15-media-registry-2026-12-21.md.
//
// As fotografias entram DEPOIS das partes de diagramas no objecto
// final, por isso vencem o diagrama da mesma lição. Temas centrais
// pedidos pelo proprietário com fotografia real: compressor
// (impeller centrífugo), câmara de combustão (núcleo seccionado),
// turbina (pás Trent), fan (SaM146), bancada de ensaio (F100) e
// rolamentos (rolamento de esferas) — todos com foto verificada,
// mais a elevação de um motor (instalação).

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './easaM15MediaParts/partA';
import { PART_B } from './easaM15MediaParts/partB';
import { PART_C } from './easaM15MediaParts/partC';
import { PART_D } from './easaM15MediaParts/partD';
import { EASA_M15_PHOTOS } from './easaM15Photos';

export const EASA_M15_MEDIA: Record<string, Hf1MediaEntry> = {
  ...PART_A,
  ...PART_B,
  ...PART_C,
  ...PART_D,
  ...EASA_M15_PHOTOS,
};
