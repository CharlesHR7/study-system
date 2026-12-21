// src/lib/checkoutGroups.ts
//
// BLOCOS DO SELETOR DA REVISÃO DE COMPRA (decisão do proprietário,
// 15/dez/2026): a lista plana de produtos do /app/checkout misturava
// as cinco famílias numa lista só e ele achou-a confusa. O seletor
// passa a agrupar por família, nesta ordem — AME (Transport Canada),
// A&P (FAA), ANAC, EASA One, FAM One — derivada do REGISTRO ÚNICO
// (lib/families): a ordem dentro de cada bloco é a ordem do registro,
// que no AME é exactamente a que o proprietário ditou (M · E · S ·
// REGS · Balloons · All Licences Bundle · Logbook avulso).
//
// FAM One: os cursos de aeronaves NÃO passavam por esta revisão —
// compravam-se directo ao Stripe a partir da página do curso
// (FamBuyButton). Entram agora no seletor como o quinto bloco, com o
// MESMO /api/checkout por trás (compra única, 6 meses).
// Training (21/dez/2026): os 6 cursos Training ganham bloco próprio
// + o pacote — rota de compra pela primeira vez (antes abriam com o
// acesso do curso; a Alternativa F fechou a 21/dez). O HF1 NÃO
// entra: é a demo da casa, não se vende.
//
// Ajustes do veredicto de UX (15/dez/2026, aprovados pelo
// proprietário): sub-grupos visuais (Licenças / Pacote / Logbook —
// o Bundle nunca é "mais uma licença"), descrição de uma linha por
// família (descKey) e a seleção sempre visível no cabeçalho do bloco
// fechado que a contém (na página).

import { FAMILIES, type FamilyId } from './families';
import {
  FAM_COURSES,
  isDemoCourse,
  isFoundingFreeCourse,
  isTrainingCourse,
} from './fam/courses';
import type { DictKey } from './i18n';

export interface CheckoutGroup {
  /** Chave i18n do rótulo do sub-grupo (só renderizada com 2+ grupos). */
  labelKey?: DictKey;
  /** Ids de produto na ordem de exibição. */
  products: string[];
}

export interface CheckoutBlock {
  family: FamilyId | 'courses' | 'training';
  /** Chave i18n do cabeçalho do bloco. */
  headerKey: DictKey;
  /** Chave i18n da descrição de uma linha sob o cabeçalho. */
  descKey: DictKey;
  /** Ids de produto na ordem de exibição (licenças ou 'fam-<aeronave>'). */
  products: string[];
  /**
   * Sub-grupos visuais (ajuste do veredicto de UX, 15/dez/2026): o
   * Bundle nunca se apresenta como "mais uma licença" — divisor com
   * rótulo antes dele em todas as famílias de licenças — e o Logbook
   * fica separado como produto independente. FAM tem um grupo só.
   */
  groups: CheckoutGroup[];
}

export const CHECKOUT_BLOCK_HEADERS: Record<FamilyId, DictKey> = {
  ame: 'coBlockAme',
  faa: 'coBlockFaa',
  anac: 'coBlockAnac',
  easa: 'coBlockEasa',
  fam: 'coBlockFam',
};

export const CHECKOUT_BLOCK_DESCS: Record<FamilyId, DictKey> = {
  ame: 'coBlockAmeDesc',
  faa: 'coBlockFaaDesc',
  anac: 'coBlockAnacDesc',
  easa: 'coBlockEasaDesc',
  fam: 'coBlockFamDesc',
};

type RegistryProductLike = { id: string; bundleOf?: string[] };

function groupsFor(products: RegistryProductLike[]): CheckoutGroup[] {
  const main: string[] = [];
  const bundle: string[] = [];
  const logbook: string[] = [];
  for (const p of products) {
    if (p.bundleOf) bundle.push(p.id);
    else if (p.id === 'logbook') logbook.push(p.id);
    else main.push(p.id);
  }
  const groups: CheckoutGroup[] = [];
  if (main.length) groups.push({ labelKey: 'coGroupLicences', products: main });
  if (bundle.length) groups.push({ labelKey: 'coGroupBundle', products: bundle });
  if (logbook.length) groups.push({ labelKey: 'coGroupLogbook', products: logbook });
  // Um grupo só (FAM) não leva rótulo — não há nada para separar.
  if (groups.length === 1) delete groups[0].labelKey;
  return groups;
}

/** Cursos FAM compráveis: aeronaves, fora do modelo gratuito da fundação.
 *  Só categoria 'fam' (21/dez/2026): o curso de Balões (bal1) é curso de
 *  LICENÇA (categoria 'licence') e vende-se pelo passe Balloons do bloco
 *  AME — o mesmo produto 'balloons', exactamente um bloco, sem duplicar
 *  no seletor FAM nem na etiqueta "desde" da família FAM. */
export function purchasableFamProducts(): string[] {
  return FAM_COURSES.filter(
    (c) => c.category === 'fam' && !isFoundingFreeCourse(c),
  ).map((c) => c.product);
}

const COURSE_PRODUCTS = ['english', 'math', 'metrology', 'english-bundle', 'licence-math-bundle', 'math-bundle'];

/** Cursos Training compráveis: os 6 pagos (o HF1 é demo, fora). */
export function purchasableTrainingProducts(): string[] {
  return FAM_COURSES.filter(
    (c) => isTrainingCourse(c) && !isDemoCourse(c),
  ).map((c) => c.product);
}

const TRAINING_PRODUCTS = [...purchasableTrainingProducts(), 'training-bundle'];

export const CHECKOUT_BLOCKS: CheckoutBlock[] = [
  ...FAMILIES.map((family) => {
  const products =
    family.id === 'fam'
      ? purchasableFamProducts()
      : family.products.map((p) => p.id);
  return {
    family: family.id,
    headerKey: CHECKOUT_BLOCK_HEADERS[family.id],
    descKey: CHECKOUT_BLOCK_DESCS[family.id],
    products,
    groups:
      family.id === 'fam'
        ? [{ products }]
        : groupsFor(family.products),
  };
  }),
  {
    family: 'training',
    headerKey: 'coBlockTraining',
    descKey: 'coBlockTrainingDesc',
    products: TRAINING_PRODUCTS,
    groups: [
      { labelKey: 'coGroupCourses', products: purchasableTrainingProducts() },
      { labelKey: 'coGroupBundle', products: ['training-bundle'] },
    ],
  },
  {
    family: 'courses',
    headerKey: 'coBlockCourses',
    descKey: 'coBlockCoursesDesc',
    products: COURSE_PRODUCTS,
    groups: [
      { labelKey: 'coGroupCourses', products: ['english', 'math', 'metrology'] },
      { labelKey: 'coGroupBundle', products: ['english-bundle', 'licence-math-bundle', 'math-bundle'] },
      // Study Sheets: os packs avulsos SAÍRAM DE VENDA a 21/dez/2026
      // (decisão do dono) — as folhas vivem dentro do passe da
      // licença; nenhum produto sheets-* é selecionável no checkout.
    ],
  },
];

/** Todos os ids selecionáveis na revisão, na ordem dos blocos. */
export const CHECKOUT_SELECTABLE: string[] = CHECKOUT_BLOCKS.flatMap(
  (b) => b.products,
);

/** O bloco a que um produto pertence (undefined = não selecionável). */
export function blockForProduct(product: string): CheckoutBlock | undefined {
  return CHECKOUT_BLOCKS.find((b) => b.products.includes(product));
}

export function isCheckoutSelectable(product: string): boolean {
  return !!blockForProduct(product);
}

/** É um produto FAM (linha de produto, não passe de licença)? */
export function isFamProduct(product: string): boolean {
  return product.startsWith('fam-');
}
