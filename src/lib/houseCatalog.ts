// src/lib/houseCatalog.ts
//
// CATÁLOGO DAS CASAS — hierarquia de TRÊS/QUATRO níveis do dono
// (21/dez/2026, 01:23–01:26): CASA → LICENÇA → MATÉRIA → MÓDULOS.
// A Student Home apresenta as CASAS como cartões de entrada; a página
// de cada casa apresenta as suas LICENÇAS/PROVAS/CURSOS como cartões
// visuais ("os seus módulos" — enquadramento de POSSE, como o "YOUR
// MODULES" da referência: mesmo bloqueado, é apresentado como do
// aluno, com o estado por cartão — nunca linguagem de montra no
// cabeçalho da grelha); a página da licença apresenta as MATÉRIAS em
// cartões; dentro da matéria, os MÓDULOS são a lista da guia oficial
// que já vive nos dados da casa (motor AdvancedEngine, separador
// Curso) — esta camada NÃO inventa módulos.
//
// Contagens: SÓ de registos reais — questões de lib/families
// (auditadas contra os bancos servidos; EASA usa uniqueQuestions nos
// agregados), folhas de estudo de lib/compassSheetsIndex (tronco ALL
// partilhado + específicas da agência: AME 56 · FAA 58 · ANAC 53 ·
// EASA 50), módulos/lições/questões dos cursos de lib/fam/courses.
// Estados de acesso vivem em lib/houseCatalogServer (read-model).

import { getFamily, getProduct, familyUniqueQuestions } from './families';
import { COMPASS_SHEETS } from './compassSheetsIndex';
import { FAM_COURSES, type FamCourse } from './fam/courses';
import { LICENCE_SPACE_DEFS, type SpaceFamily } from './spaces';
import { ROUTES } from './routes';
import { HOUSE_ART, cardArtFor } from './cardArt';
import type { DictKey } from './i18n';

export type HouseFamily = SpaceFamily;

export interface HouseInfo {
  family: HouseFamily;
  /** Nome próprio da casa (marca de produto, não traduzido). */
  name: string;
  emblem: string;
  /** Arte do cartão da casa (public/card-art, gerada em casa). */
  art: string;
  /** Rota da página da casa (um clique a partir da home). */
  homeRoute: string;
  /** Título de posse da grelha da casa. */
  gridTitleKey: DictKey;
  /** Rótulo da contagem de itens da casa no cartão da home. */
  itemsKey: DictKey;
  /** Nº de licenças/provas/cursos da casa. */
  items: number;
  /** Questões reais da casa (únicas, no caso EASA). */
  questions: number;
  /** Folhas de estudo da casa (0 = a casa não tem folhas). */
  sheets: number;
}

export interface HouseEntry {
  /** Id do espaço (def) ou, nas provas FAA, o id sintético da prova. */
  id: string;
  name: string;
  meta: string;
  metaKey: string | null;
  emblem: string;
  home: string;
  /** Produto principal (estado de acesso e destino de compra). */
  productKey: string;
  questions: number | null;
  modules: number | null;
  lessons: number | null;
  /** Curso livre para registados na fundação (Alternative F) — nunca vendido. */
  freeAccess: boolean;
  /**
   * Arte do cartão para a faixa visual (frente da arte dos cartões,
   * 21/dez/2026): SÓ arte gerada em casa (public/card-art, mapa em
   * lib/cardArt, registada no card-art-registry) — null = faixa
   * blueprint com o emblema, nunca foto sem direitos verificados.
   */
  art: string | null;
}

const AGENCY_BY_FAMILY: Partial<Record<HouseFamily, string>> = {
  ame: 'TC',
  faa: 'FAA',
  anac: 'ANAC',
  easa: 'EASA',
};

/** Folhas da casa = tronco comum ALL + específicas da agência. */
export function houseSheets(family: HouseFamily): number {
  const agency = AGENCY_BY_FAMILY[family];
  if (!agency) return 0;
  return COMPASS_SHEETS.filter((s) => s.agency === 'ALL' || s.agency === agency).length;
}

function productQuestions(productKey: string): number | null {
  return getProduct(productKey)?.product.questions ?? null;
}

function licenceEntries(family: HouseFamily): HouseEntry[] {
  return LICENCE_SPACE_DEFS.filter((d) => d.family === family).map((d) => ({
    id: d.id,
    name: d.name,
    meta: d.meta,
    metaKey: d.metaKey ?? null,
    emblem: d.emblem,
    home: d.home,
    productKey: d.productKeys[0],
    questions: d.productKeys.reduce<number | null>((acc, k) => {
      const q = productQuestions(k);
      return q === null ? acc : (acc ?? 0) + q;
    }, null),
    modules: null,
    lessons: null,
    freeAccess: false,
    art: cardArtFor(d.id),
  }));
}

/** As três provas FAA como entradas próprias (a def agregada faa-ap é só a portaria). */
const FAA_EXAM_ENTRIES: HouseEntry[] = [
  { id: 'faa-general', name: 'FAA — General (AMG)', meta: 'FAA · Mechanic General written exam', metaKey: null, emblem: '/emblems/faa.png', home: '/app/faa-general', productKey: 'faa-general', questions: productQuestions('faa-general'), modules: null, lessons: null, freeAccess: false, art: cardArtFor('faa-general') },
  { id: 'faa-airframe', name: 'FAA — Airframe (AMA)', meta: 'FAA · Mechanic Airframe written exam', metaKey: null, emblem: '/emblems/faa.png', home: '/app/faa-airframe', productKey: 'faa-airframe', questions: productQuestions('faa-airframe'), modules: null, lessons: null, freeAccess: false, art: cardArtFor('faa-airframe') },
  { id: 'faa-powerplant', name: 'FAA — Powerplant (AMP)', meta: 'FAA · Mechanic Powerplant written exam', metaKey: null, emblem: '/emblems/faa.png', home: '/app/faa-powerplant', productKey: 'faa-powerplant', questions: productQuestions('faa-powerplant'), modules: null, lessons: null, freeAccess: false, art: cardArtFor('faa-powerplant') },
];

function courseEntries(category: 'fam' | 'training'): HouseEntry[] {
  return FAM_COURSES.filter((c: FamCourse) => c.category === category).map((c) => ({
    id: `course-${c.slug}`,
    name: category === 'training' ? c.title : `${c.aircraft} Familiarization`,
    meta: category === 'training' ? 'Continuing Training course' : 'Aircraft Familiarization course',
    metaKey: category === 'training' ? 'spMetaTrainingCourse' : 'spMetaFamCourse',
    emblem: category === 'training' ? '/emblems/training.png' : '/emblems/fam.png',
    home: ROUTES.famCourse(c.slug),
    productKey: c.product,
    questions: c.questionCount,
    modules: c.moduleCount,
    lessons: c.lessonCount,
    freeAccess: c.accessModel === 'founding-free',
    art: cardArtFor(`course-${c.slug}`),
  }));
}

export function houseEntries(family: HouseFamily): HouseEntry[] {
  switch (family) {
    case 'faa':
      return FAA_EXAM_ENTRIES;
    case 'fam':
      return courseEntries('fam');
    case 'training':
      return courseEntries('training');
    default:
      return licenceEntries(family);
  }
}

const HOUSE_META: Record<HouseFamily, { name: string; emblem: string; homeRoute: string; gridTitleKey: DictKey; itemsKey: DictKey }> = {
  ame: { name: 'AME One', emblem: '/emblems/ame.png', homeRoute: '/app/hub', gridTitleKey: 'hsYourLicences', itemsKey: 'hsCountLicences' },
  faa: { name: 'FAA One', emblem: '/emblems/faa.png', homeRoute: '/app/faa', gridTitleKey: 'hsYourExams', itemsKey: 'hsCountExams' },
  anac: { name: 'ANAC One', emblem: '/emblems/anac.png', homeRoute: '/app/anac', gridTitleKey: 'hsYourLicences', itemsKey: 'hsCountLicences' },
  easa: { name: 'EASA One', emblem: '/emblems/easa.png', homeRoute: '/app/easa', gridTitleKey: 'hsYourLicences', itemsKey: 'hsCountTracks' },
  fam: { name: 'FAM One', emblem: '/emblems/fam.png', homeRoute: '/app/fam', gridTitleKey: 'hsYourCourses', itemsKey: 'hsCountCourses' },
  training: { name: 'Continuing Training', emblem: '/emblems/training.png', homeRoute: '/app/training', gridTitleKey: 'hsYourCourses', itemsKey: 'hsCountCourses' },
};

/** As casas na ordem canónica de apresentação (a de SPACE_HOUSES). */
export const HOUSES: HouseInfo[] = (Object.keys(HOUSE_META) as HouseFamily[]).map((family) => {
  const meta = HOUSE_META[family];
  const entries = houseEntries(family);
  // Licenças: agregado do registo (únicas na EASA). Cursos: soma das
  // entradas da própria casa (o registo FAM mistura fam+training).
  const questions =
    family === 'fam' || family === 'training'
      ? entries.reduce((s, e) => s + (e.questions ?? 0), 0)
      : familyUniqueQuestions(getFamily(family));
  return {
    family,
    name: meta.name,
    emblem: meta.emblem,
    art: HOUSE_ART[family],
    homeRoute: meta.homeRoute,
    gridTitleKey: meta.gridTitleKey,
    itemsKey: meta.itemsKey,
    items: entries.length,
    questions,
    sheets: houseSheets(family),
  };
});
