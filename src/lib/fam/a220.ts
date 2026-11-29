// src/lib/fam/a220.ts
//
// FAM One — A220 Familiarization course registry (client-safe).
// Question banks live in data/fam/a220/module-XX/questions.json and are
// statically imported here, the same way licence pages import their banks.
// Course metadata (titles, lesson lists, counts) lives in
// data/fam/a220/metadata.json.

import type { RawQuestion } from '@/components/study/AdvancedEngine';

import metadata from '../../../data/fam/a220/metadata.json';

import q00 from '../../../data/fam/a220/module-00/questions.json';
import q01 from '../../../data/fam/a220/module-01/questions.json';
import q02 from '../../../data/fam/a220/module-02/questions.json';
import q03 from '../../../data/fam/a220/module-03/questions.json';
import q04 from '../../../data/fam/a220/module-04/questions.json';
import q05 from '../../../data/fam/a220/module-05/questions.json';
import q06 from '../../../data/fam/a220/module-06/questions.json';
import q07 from '../../../data/fam/a220/module-07/questions.json';
import q08 from '../../../data/fam/a220/module-08/questions.json';
import q09 from '../../../data/fam/a220/module-09/questions.json';
import q10 from '../../../data/fam/a220/module-10/questions.json';
import q11 from '../../../data/fam/a220/module-11/questions.json';
import q12 from '../../../data/fam/a220/module-12/questions.json';

export const FAM_PRODUCT_KEY = 'fam-a220';

/** Modules open to everyone (public sample). */
export const FAM_FREE_MODULES: number[] = (metadata as any).freeModules ?? [0, 1];

export type FamModuleMeta = {
  num: number;
  id: string; // "00".."12"
  slug: string; // "module-00"..
  title: string;
  lessons: string[];
  lessonCount: number;
  questionCount: number;
  free: boolean;
};

export type FamModule = FamModuleMeta & {
  questions: RawQuestion[];
};

const QUESTIONS_BY_NUM: Record<number, RawQuestion[]> = {
  0: q00 as RawQuestion[],
  1: q01 as RawQuestion[],
  2: q02 as RawQuestion[],
  3: q03 as RawQuestion[],
  4: q04 as RawQuestion[],
  5: q05 as RawQuestion[],
  6: q06 as RawQuestion[],
  7: q07 as RawQuestion[],
  8: q08 as RawQuestion[],
  9: q09 as RawQuestion[],
  10: q10 as RawQuestion[],
  11: q11 as RawQuestion[],
  12: q12 as RawQuestion[],
};

export const FAM_COURSE = {
  product: FAM_PRODUCT_KEY,
  line: (metadata as any).line as string,
  aircraft: (metadata as any).aircraft as string,
  title: (metadata as any).title as string,
  subtitle: (metadata as any).subtitle as string,
  price: (metadata as any).price as string,
  foundingPrice: (metadata as any).foundingPrice as string,
  moduleCount: (metadata as any).moduleCount as number,
  lessonCount: (metadata as any).lessonCount as number,
  questionCount: (metadata as any).questionCount as number,
};

export const FAM_MODULES: FamModule[] = ((metadata as any).modules as FamModuleMeta[]).map(
  (m) => ({
    ...m,
    questions: QUESTIONS_BY_NUM[m.num] ?? [],
  }),
);

export function getFamModule(num: number): FamModule | undefined {
  return FAM_MODULES.find((m) => m.num === num);
}

/** Parse a route segment ("00".."12") into a module number, or null. */
export function parseFamModuleParam(raw: string): number | null {
  if (!/^\d{1,2}$/.test(raw)) return null;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 0 || n >= FAM_MODULES.length) return null;
  return n;
}

export function isFamModuleFree(num: number): boolean {
  return FAM_FREE_MODULES.includes(num);
}
