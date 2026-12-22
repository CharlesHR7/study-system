// src/lib/fam/easaM10MediaParts/partD.ts
//
// Media das lições dos Módulos 9 e 10 do curso EASA Module 10
// (easa-m10) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_D: Record<string, Hf1MediaEntry> = {
  // ——— Module 9 (10.9) ———
  '9.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Component maintenance', lines: ['Where EU rules do not', 'supersede, national rules apply'] },
        { title: 'Welding · Painting · NDT', lines: ['Specialist work with its', 'own qualification worlds'] },
        { title: 'Personnel qualification', lines: ['The specialist scheme', 'certifies the person'] },
        { title: 'Approved data', lines: ['Still the measure of', 'every task performed'] },
      ],
    },
  },
  '9.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'BASA', lines: ['Bilateral aviation safety', 'agreement between systems'] },
        { title: 'MAG', lines: ['Maintenance Annex Guidance:', 'how acceptance works'] },
        { title: 'Acceptance', lines: ['Work accepted across', 'the border, on conditions'] },
        { title: 'Dual release', lines: ['One job, two legal', 'systems satisfied'] },
      ],
    },
  },

  // ——— Module 10 (10.10) ———
  '10.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Information security', lines: ['Aircraft data is now', 'airworthiness data'] },
        { title: 'Data integrity', lines: ['Corrupted data can ground', '— or worse, fly'] },
        { title: 'Malware · Ransomware', lines: ['The threat reaches', 'the hangar floor'] },
        { title: 'Connectivity', lines: ['Every connection is', 'a door, both ways'] },
      ],
    },
  },
  '10.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Part-IS', lines: ['Regulation (EU) 2023/203:', 'the organisation requirements'] },
        { title: 'Part-IS.I.OR', lines: ['Annex II: the points the', 'organisation must meet'] },
        { title: 'ISMS (IS.I.OR.200)', lines: ['The information security', 'management system'] },
        { title: 'Risk first', lines: ['Identify the risk to', 'aeronautical information systems'] },
      ],
    },
  },
  '10.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Event vs incident', lines: ['An occurrence observed;', 'an incident confirmed'] },
        { title: 'Internal reporting', lines: ['Report up, early —', 'the ISMS depends on it'] },
        { title: 'Recovery', lines: ['Restore trusted systems', 'before trusted data'] },
        { title: 'Just culture', lines: ['Honest reporting is', 'protected here too'] },
      ],
    },
  },
};
