// src/lib/cardArt.ts
//
// ARTE DOS CARTÕES (frente do dono, 21/dez/2026 14:00): "Em todos de
// todos os materiais, pode criar a arte que representa o cartão."
// Cada cartão do site ganha UMA imagem forte que o representa — arte
// fotográfica gerada em casa (public/card-art, registada em
// ~/workspace/hangar101/auditoria/card-art-registry-2026-12-21.md),
// estilo consistente (mundo do hangar/rampa, luz natural, paleta
// navy/âmbar), SEM texto, logótipos ou marcas dentro da imagem — os
// textos vivem em código, por cima.
//
// ESTADO DE ACESSO (adenda do dono, 21/dez/2026 14:01, padrão da
// referência): o cartão NÃO escreve o estado ("LIBERADO" / "NÃO
// ADQUIRIDO" saem dos cartões). Lê-se visualmente: cartão bloqueado
// = arte a preto e branco, sem vida + cadeado visível; cartão do
// aluno = arte a cores, viva. O estado continua dito ao abrir a
// página da casa/licença/curso — só o cartão deixa de o escrever.
//
// Este módulo é o mapa único id → arte, sem imports (folha da
// árvore): casas por família, licenças/provas por id de espaço e
// cursos por `course-<slug>` — os mesmos ids de LICENCE_SPACE_DEFS
// e das HouseEntry do catálogo.

import type { HouseFamily } from './houseCatalog';

/** Arte do cartão de CASA (Student Home), por família. */
export const HOUSE_ART: Record<HouseFamily, string> = {
  ame: '/card-art/house-ame.jpg',
  faa: '/card-art/house-faa.jpg',
  anac: '/card-art/house-anac.jpg',
  easa: '/card-art/house-easa.jpg',
  fam: '/card-art/house-fam.jpg',
  training: '/card-art/house-training.jpg',
};

/** Arte por entrada de catálogo / espaço (id canónico). */
export const ENTRY_ART: Record<string, string> = {
  // AME (Transport Canada)
  'ame-m': '/card-art/ame-m.jpg',
  'ame-e': '/card-art/ame-e.jpg',
  'ame-s': '/card-art/ame-s.jpg',
  'ame-balloons': '/card-art/ame-balloons.jpg',
  'ame-balloons-logbook': '/card-art/ame-balloons-logbook.jpg',
  'ame-regs': '/card-art/ame-regs.jpg',
  // FAA
  'faa-general': '/card-art/faa-general.jpg',
  'faa-airframe': '/card-art/faa-airframe.jpg',
  'faa-powerplant': '/card-art/faa-powerplant.jpg',
  // ANAC
  'anac-basico': '/card-art/anac-basico.jpg',
  'anac-cel': '/card-art/anac-cel.jpg',
  'anac-gmp': '/card-art/anac-gmp.jpg',
  'anac-avi': '/card-art/anac-avi.jpg',
  // EASA
  'easa-a': '/card-art/easa-a.jpg',
  'easa-b1': '/card-art/easa-b1.jpg',
  'easa-b2': '/card-art/easa-b2.jpg',
  'easa-b3': '/card-art/easa-b3.jpg',
  // FAM One — uma aeronave por cartão
  'course-a220': '/card-art/fam-a220.jpg',
  'course-a320': '/card-art/fam-a320.jpg',
  'course-a330': '/card-art/fam-a330.jpg',
  'course-a350': '/card-art/fam-a350.jpg',
  'course-atr72': '/card-art/fam-atr72.jpg',
  'course-b727': '/card-art/fam-b727.jpg',
  'course-b737': '/card-art/fam-b737.jpg',
  'course-b767': '/card-art/fam-b767.jpg',
  // Continuing Training
  'course-hf1': '/card-art/training-hf1.jpg',
  'course-dgr1': '/card-art/training-dgr1.jpg',
  'course-cs1': '/card-art/training-cs1.jpg',
  'course-insp1': '/card-art/training-insp1.jpg',
  'course-fts1': '/card-art/training-fts1.jpg',
  'course-ewis1': '/card-art/training-ewis1.jpg',
  'course-wops1': '/card-art/training-wops1.jpg',
};

/** Arte de um cartão por id canónico; null = sem arte (faixa blueprint). */
export function cardArtFor(id: string): string | null {
  return ENTRY_ART[id] ?? null;
}

/** Arte dos cartões da prateleira de Habilidades, por código do cartão. */
export const SKILL_ART: Record<string, string> = {
  EN: '/card-art/skill-english.jpg',
  MATH: '/card-art/skill-math.jpg',
  MET: '/card-art/skill-metrology.jpg',
};
