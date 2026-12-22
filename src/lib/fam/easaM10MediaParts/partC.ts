// src/lib/fam/easaM10MediaParts/partC.ts
//
// Media das lições dos Módulos 7 e 8 do curso EASA Module 10
// (easa-m10) que ficam com diagrama (o Módulo 6 é todo fotografias):
// cada lição tem UM diagrama exacto desenhado pela casa a partir dos
// Key terms da própria lição. Em dúvida sobre direitos, a imagem não
// entra (regra da casa) — aqui são só diagramas de texto da casa.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_C: Record<string, Hf1MediaEntry> = {
  // ——— Module 7 (10.7) ———
  '7.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Part-M', lines: ['The standard regime for', 'continuing airworthiness'] },
        { title: 'Part-ML', lines: ['The lighter regime for', 'the lighter fleet'] },
        { title: 'Part-CAMO', lines: ['The managing organisation:', 'plans, reviews, controls'] },
        { title: 'Owner responsibility', lines: ['M.A.201 / ML.A.201:', 'the owner always answers'] },
      ],
    },
  },
  '7.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'AMP (M.A.302)', lines: ['Built on the instructions', 'for continuing airworthiness'] },
        { title: 'ICA', lines: ['The design holder’s', 'maintenance instructions'] },
        { title: 'Airworthiness limitations', lines: ['Mandatory: never', 'escalated away'] },
        { title: 'ML.A.302', lines: ['The proportionate AMP', 'of the light fleet'] },
      ],
    },
  },
  '7.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'ARC validity', lines: ['12 months — the rhythm', 'of the review (M.A.901)'] },
        { title: 'Extension', lines: ['Twice, 12 months each,', 'in a controlled environment'] },
        { title: 'Controlled environment', lines: ['Same CAMO, approved', 'maintenance, throughout'] },
        { title: 'Review staff', lines: ['Authorised persons issue', 'or recommend the ARC'] },
      ],
    },
  },

  // ——— Module 8 (10.8) ———
  '8.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'EASA standardisation', lines: ['Inspects the authorities', 'so one rule means one thing'] },
        { title: 'Competent authorities', lines: ['Certify and oversee', 'in their State'] },
        { title: 'Risk-based oversight', lines: ['Effort follows', 'the risk profile'] },
        { title: 'Regulation (EU) 2018/1139', lines: ['The frame that assigns', 'every watcher a watch'] },
      ],
    },
  },
  '8.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Level 1 finding', lines: ['Significant non-compliance:', 'immediate action required'] },
        { title: 'Level 2 finding', lines: ['Corrective action within', 'the period set'] },
        { title: 'Root cause', lines: ['Correct the cause,', 'not only the symptom'] },
        { title: 'Enforcement', lines: ['Limitation, suspension,', 'revocation — in that order'] },
      ],
    },
  },
  '8.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'SAFA', lines: ['Ramp inspections of', 'third-country operators'] },
        { title: 'SACA', lines: ['Operators from another', 'EU Member State'] },
        { title: 'SANA', lines: ['National programme for', 'the authority’s own operators'] },
        { title: 'Part-ARO RAMP', lines: ['The shared rules of', 'Regulation (EU) 965/2012'] },
      ],
    },
  },
  '8.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Occurrence reporting', lines: ['Regulation (EU) 376/2014:', 'report, learn, prevent'] },
        { title: 'Just culture', lines: ['Honest reports are', 'protected, not punished'] },
        { title: 'Mandatory reporting', lines: ['The listed occurrences', 'must be reported'] },
        { title: 'Protection limits', lines: ['Gross negligence and wilful', 'misconduct stay outside'] },
      ],
    },
  },
};
