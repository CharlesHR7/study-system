// src/lib/fam/questions.server.ts
//
// SERVER-ONLY: the FAM One question banks, read from
// data/fam/<slug>/module-NN/questions.json. Imported only by API routes /
// server code so the banks (answers included) never ship in a client
// bundle (pre-launch audit A2). Same fs pattern as lessons.ts, with an
// in-memory cache per (course, module).

import 'server-only';

import fs from 'fs/promises';
import path from 'path';

import type { RawQuestion } from '@/components/study/AdvancedEngine';
import { getFamCourse } from '@/lib/fam/courses';

const cache = new Map<string, RawQuestion[]>();

export async function getFamQuestions(
  courseSlug: string,
  num: number,
): Promise<RawQuestion[]> {
  const course = getFamCourse(courseSlug);
  if (!course) return [];
  const mod = course.modules.find((m) => m.num === num);
  if (!mod) return [];

  const key = `${courseSlug}:${num}`;
  const hit = cache.get(key);
  if (hit) return hit;

  const file = path.join(
    process.cwd(),
    'data',
    'fam',
    courseSlug,
    `module-${mod.id}`,
    'questions.json',
  );
  const raw = await fs.readFile(file, 'utf-8');
  const questions = JSON.parse(raw) as RawQuestion[];
  cache.set(key, questions);
  return questions;
}
