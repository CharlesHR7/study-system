// src/lib/fam/easaM10MediaParts/partB.ts
//
// Media das lições dos Módulos 3, 4 e 5 do curso EASA Module 10
// (easa-m10) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_B: Record<string, Hf1MediaEntry> = {
  // ——— Module 3 (10.3) ———
  '3.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Accountable manager', lines: ['Answers for the whole', 'organisation (145.A.30)'] },
        { title: 'Facilities & equipment', lines: ['145.A.25 and 145.A.40:', 'fit for the scope of work'] },
        { title: 'Certifying staff', lines: ['Authorised by the company;', 'records kept 3 years (145.A.35)'] },
        { title: 'Maintenance data', lines: ['Current and available', 'before the work (145.A.45)'] },
      ],
    },
  },
  '3.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Certification (145.A.50)', lines: ['The CRS closes', 'the maintenance event'] },
        { title: 'Records (145.A.55)', lines: ['Kept 3 years from', 'the release of the aircraft'] },
        { title: 'Management system', lines: ['145.A.200: safety and', 'compliance monitoring'] },
        { title: 'MOE (145.A.70)', lines: ['The exposition: the', 'organisation written down'] },
      ],
    },
  },
  '3.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Part-CAO', lines: ['For non-complex aircraft', 'outside commercial transport'] },
        { title: 'Combined functions', lines: ['Maintenance + continuing', 'airworthiness in one house'] },
        { title: 'CAE', lines: ['Combined airworthiness', 'exposition, not an MOE'] },
        { title: 'Proportionality', lines: ['Requirements scaled to', 'the size of the operation'] },
      ],
    },
  },

  // ——— Module 4 (10.4) ———
  '4.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Scope (ML.A.101)', lines: ['Light aircraft outside', 'commercial air transport'] },
        { title: 'Complex tasks', lines: ['Appendix III to Part-ML:', 'NOT for the pilot-owner'] },
        { title: 'ML.A.801(b)(2)', lines: ['Independent certifying staff', 'MAY release complex tasks'] },
        { title: 'The CRS', lines: ['Signed on the strength', 'of the personal licence'] },
      ],
    },
  },
  '4.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Detailed records', lines: ['Until superseded — and at', 'least 36 months (ML.A.305(h))'] },
        { title: 'Time in service', lines: ['Status records kept at least', '12 months after withdrawal'] },
        { title: 'Personal records', lines: ['The independent keeps', 'the proof of every release'] },
        { title: 'Responsibility', lines: ['Personal and direct:', 'no organisation to share it'] },
      ],
    },
  },
  '4.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Competent authority', lines: ['Oversees the licence', 'and the person'] },
        { title: 'Findings on a person', lines: ['Answered by the licence', 'holder, not a company'] },
        { title: 'Suspension / revocation', lines: ['The licence itself', 'is the lever'] },
        { title: 'When an organisation is required', lines: ['Beyond the Part-ML scope,', 'the independent door closes'] },
      ],
    },
  },

  // ——— Module 5 (10.5) ———
  '5.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The operator answers', lines: ['Continuing airworthiness is', 'the operator’s responsibility'] },
        { title: 'Aircraft maintenance programme', lines: ['Approved for the fleet,', 'followed without exception'] },
        { title: 'Technical log', lines: ['Defects and releases', 'recorded sector by sector'] },
        { title: 'Contracting', lines: ['Work may be contracted;', 'responsibility may not'] },
      ],
    },
  },
  '5.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'MMEL → MEL', lines: ['The master list becomes', 'the operator’s own list'] },
        { title: 'Repair interval', lines: ['The clock the MEL sets', 'for each deferred item'] },
        { title: 'CDL', lines: ['Missing external parts,', 'within the approved limits'] },
        { title: 'Deferred defect', lines: ['Legal only inside', 'the MEL/CDL frame'] },
      ],
    },
  },
};
