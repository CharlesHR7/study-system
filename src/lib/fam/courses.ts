// src/lib/fam/courses.ts
//
// FAM One — course registry (client-safe). Every course's metadata
// (titles, lesson lists, counts) lives in data/fam/<slug>/metadata.json
// and is safe to ship to the client.
//
// The question banks are NOT here: they are served by
// /api/fam/<slug>/questions, which checks session + entitlement on the
// server. Lesson texts for paid modules are likewise gated server-side
// by the lessons page.

import a220Meta from '../../../data/fam/a220/metadata.json';
import b767Meta from '../../../data/fam/b767/metadata.json';
import a320Meta from '../../../data/fam/a320/metadata.json';
import a330Meta from '../../../data/fam/a330/metadata.json';
import b727Meta from '../../../data/fam/b727/metadata.json';
import a350Meta from '../../../data/fam/a350/metadata.json';
import hf1Meta from '../../../data/fam/hf1/metadata.json';

export type FamModuleMeta = {
  num: number;
  id: string; // "00"..
  slug: string; // "module-00"..
  title: string;
  lessons: string[];
  lessonCount: number;
  questionCount: number;
  free: boolean;
};

export type FamModule = FamModuleMeta;

export type FamCourse = {
  /** URL segment under /app/fam/ — "a220", "b767", ... */
  slug: string;
  /** Entitlement / checkout product key — "fam-a220", ... */
  product: string;
  line: string;
  aircraft: string;
  title: string;
  subtitle: string;
  price: string;
  foundingPrice: string;
  moduleCount: number;
  lessonCount: number;
  questionCount: number;
  /** Modules open to any logged-in account (public sample). */
  freeModules: number[];
  modules: FamModuleMeta[];
};

function toCourse(slug: string, meta: any): FamCourse {
  return {
    slug,
    product: meta.product as string,
    line: meta.line as string,
    aircraft: meta.aircraft as string,
    title: meta.title as string,
    subtitle: meta.subtitle as string,
    price: meta.price as string,
    foundingPrice: meta.foundingPrice as string,
    moduleCount: meta.moduleCount as number,
    lessonCount: meta.lessonCount as number,
    questionCount: meta.questionCount as number,
    freeModules: (meta.freeModules ?? [0, 1]) as number[],
    modules: meta.modules as FamModuleMeta[],
  };
}

export const FAM_COURSES: FamCourse[] = [
  toCourse('a220', a220Meta),
  toCourse('b767', b767Meta),
  toCourse('a320', a320Meta),
  toCourse('a330', a330Meta),
  toCourse('b727', b727Meta),
  toCourse('a350', a350Meta),
  // Human Factors One (preview branch hf-one-pilot-preview): pilot pair
  // (Modules 0 + 3) at full standard; remaining modules carry their
  // designed scope only until full production. NOT purchasable — no
  // Stripe price mapping exists for 'fam-hf1' and none is created
  // before the owner's production approval.
  toCourse('hf1', hf1Meta),
];

export function getFamCourse(slug: string): FamCourse | undefined {
  return FAM_COURSES.find((c) => c.slug === slug);
}

export function getFamModule(course: FamCourse, num: number): FamModule | undefined {
  return course.modules.find((m) => m.num === num);
}

/** Parse a route segment ("00".."12") into a module number, or null. */
export function parseFamModuleParam(course: FamCourse, raw: string): number | null {
  if (!/^\d{1,2}$/.test(raw)) return null;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 0 || n >= course.modules.length) return null;
  return n;
}

export function isFamModuleFree(course: FamCourse, num: number): boolean {
  return course.freeModules.includes(num);
}
