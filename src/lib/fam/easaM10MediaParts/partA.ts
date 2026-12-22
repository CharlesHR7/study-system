// src/lib/fam/easaM10MediaParts/partA.ts
//
// Media das lições dos Módulos 0, 1 e 2 do curso EASA Module 10
// (easa-m10) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_A: Record<string, Hf1MediaEntry> = {
  // ——— Module 0 ———
  '0.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Layer 1 — Lessons', lines: ['Read first, in sequence:', 'the syllabus, taught'] },
        { title: 'Layer 2 — Quick tests', lines: ['Three per lesson:', 'did the lesson land?'] },
        { title: 'Layer 3 — The M10 bank', lines: ['Exam-style questions:', 'rehearse the real paper'] },
        { title: 'Knowledge level', lines: ['The syllabus sets the depth', 'each lesson must reach'] },
      ],
    },
  },
  '0.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Category A paper', lines: ['32 multiple-choice', 'questions · 40 minutes'] },
        { title: 'Category B paper', lines: ['44 multiple-choice', 'questions · 55 minutes'] },
        { title: 'Pass mark', lines: ['75 percent —', 'Appendix II to Part-66'] },
        { title: 'No essay', lines: ['The Module 10 essay was', 'removed by Reg. 2023/989'] },
      ],
    },
  },

  // ——— Module 1 (10.1) ———
  '1.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'European Commission', lines: ['Proposes and adopts', 'the regulations'] },
        { title: 'EASA', lines: ['Drafts the rules, certifies,', 'standardises the States'] },
        { title: 'Member States', lines: ['Licence, approve and', 'oversee through their NAAs'] },
        { title: 'Bilateral agreements', lines: ['The Commission concludes', 'them with third countries'] },
      ],
    },
  },
  '1.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Regulation (EU) 2018/1139', lines: ['The Basic Regulation:', 'essential requirements'] },
        { title: 'Regulation (EU) 748/2012', lines: ['Initial airworthiness:', 'Part 21 lives here'] },
        { title: 'Regulation (EU) 1321/2014', lines: ['Continuing airworthiness:', 'Parts M, 145, 66, 147…'] },
        { title: 'Implementing acts', lines: ['The annexes (Parts) that', 'the hangar works to'] },
      ],
    },
  },
  '1.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Hard law', lines: ['Regulations and their', 'annexes: binding on all'] },
        { title: 'AMC', lines: ['Acceptable Means of', 'Compliance: one way to comply'] },
        { title: 'GM', lines: ['Guidance Material:', 'explains, never obliges'] },
        { title: 'CS', lines: ['Certification Specifications:', 'the design yardsticks'] },
      ],
    },
  },

  // ——— Module 2 (10.2) ———
  '2.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Category A', lines: ['Line maintenance:', 'minor scheduled tasks'] },
        { title: 'B1 / B2 / B2L / B3', lines: ['Base and line certifying', 'staff, by technology'] },
        { title: 'Category C', lines: ['Releases the aircraft', 'after base maintenance'] },
        { title: 'Category L', lines: ['The light-aircraft licence', 'of Part-66'] },
      ],
    },
  },
  '2.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Licence validity', lines: ['5 years (66.A.40):', 'renewed, not re-earned'] },
        { title: 'Recent experience', lines: ['6 months in the preceding', '2 years (66.A.20(b))'] },
        { title: 'Type ratings', lines: ['Endorsed on the licence', 'after training and OJT'] },
        { title: 'Group ratings', lines: ['Where the rule allows,', 'a group instead of a type'] },
      ],
    },
  },
};
