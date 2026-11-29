// src/lib/fam/questions.server.ts
//
// SERVER-ONLY: the FAM One A220 question banks. Imported only by API
// routes / server code so the banks (answers included) never ship in a
// client bundle (pre-launch audit A2).

import 'server-only';

import type { RawQuestion } from '@/components/study/AdvancedEngine';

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

export function getFamQuestions(num: number): RawQuestion[] {
  return QUESTIONS_BY_NUM[num] ?? [];
}
