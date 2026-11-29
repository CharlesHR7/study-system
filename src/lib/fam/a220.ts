// src/lib/fam/a220.ts
//
// FAM One — A220 Familiarization course registry (client-safe).
// Course metadata (titles, lesson lists, counts) lives in
// data/fam/a220/metadata.json and is safe to ship to the client.
//
// The question banks are NOT here anymore (pre-launch audit A2): they are
// served by /api/fam/a220/questions, which checks session + entitlement on
// the server. Lesson texts for paid modules are likewise gated server-side
// by the lessons page.

import metadata from '../../../data/fam/a220/metadata.json';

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

export type FamModule = FamModuleMeta;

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

export const FAM_MODULES: FamModule[] = (metadata as any).modules as FamModuleMeta[];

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
