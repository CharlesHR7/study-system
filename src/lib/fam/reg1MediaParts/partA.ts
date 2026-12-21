// src/lib/fam/reg1MediaParts/partA.ts
//
// Media das lições dos Módulos 0, 1 e 2 do curso REGS (reg1), no formato
// de página desenhada (molde do HF1/Balões): cada lição tem UM diagrama
// exacto desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui são
// só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_A: Record<string, Hf1MediaEntry> = {
  // ——— Module 0 ———
  '0.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'CARs', lines: ['The framework that decides', 'who may work, and how'] },
        { title: 'Regulated act', lines: ['Maintenance outside the', 'framework may not count'] },
        { title: 'Maintenance release', lines: ['A signed legal act,', 'not a shop habit'] },
        { title: 'REGS', lines: ['The regulations exam', 'within AME licensing'] },
      ],
    },
  },
  '0.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Official text', lines: ['The current CARs and', 'Standards govern'] },
        { title: 'TP 12881', lines: ['Study and Reference Guide', 'for the AME examinations'] },
        { title: 'This course', lines: ['Original house writing —', 'not the official text'] },
        { title: 'Not approved training', lines: ['Grants no privilege;', 'the licence comes from TC'] },
      ],
    },
  },
  '0.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Layer 1 — Lessons', lines: ['Read first, in sequence'] },
        { title: 'Layer 2 — Quick tests', lines: ['Three per lesson:', 'did the lesson land?'] },
        { title: 'Layer 3 — REGS bank', lines: ['538 exam-style questions:', 'rehearse the examination'] },
      ],
    },
  },
  '0.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'TP 12881', lines: ['Fixes the subjects and', 'references examined'] },
        { title: 'REGS exam', lines: ['The regulations component,', 'common to the licences'] },
        { title: 'Pass mark', lines: ['70 percent on TC', 'written examinations'] },
      ],
    },
  },

  // ——— Module 1 ———
  '1.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Parliament', lines: ['Passes the', 'Aeronautics Act'] },
        { title: 'Aeronautics Act', lines: ['The enabling law:', 'authorizes the CARs'] },
        { title: 'CARs', lines: ['Regulations with', 'the force of law'] },
        { title: 'The work', lines: ['Governed by the CARs', 'and their Standards'] },
      ],
    },
  },
  '1.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Part IV', lines: ['Personnel Licensing', 'and Training — Subpart 403'] },
        { title: 'Part V', lines: ['Airworthiness —', 'Subparts 571 and 573'] },
        { title: 'Part VI', lines: ['Operating and Flight Rules', '— Subpart 605'] },
        { title: 'The AME lives here', lines: ['Licence · maintenance', '· records in service'] },
      ],
    },
  },
  '1.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Regulation', lines: ['States what', 'must be done'] },
        { title: 'Standard', lines: ['States how, and', 'to what measure'] },
        { title: 'Incorporation by reference', lines: ['The regulation names it —', 'so the standard binds'] },
        { title: 'The mirror', lines: ['566 ↔ 403 · 571 ↔ 571', '573 ↔ 573 · 625 ↔ 605'] },
      ],
    },
  },
  '1.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Numbering', lines: ['First digit = the Part:', '403 is Part IV'] },
        { title: '"Shall"', lines: ['Mandatory —', 'it must be done'] },
        { title: '"May"', lines: ['Permissive —', 'allowed, not required'] },
        { title: 'Subpart 101', lines: ['Definitions govern', 'every rule — read first'] },
      ],
    },
  },

  // ——— Module 2 ———
  '2.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Canadian aviation document', lines: ['Issued under the Act,', 'held on the system’s terms'] },
        { title: 'Subpart 103', lines: ['Administration', 'and Compliance'] },
        { title: 'Production', lines: ['Produce it when an inspector', 'or peace officer demands it'] },
        { title: 'Falsification', lines: ['False entries and alterations', 'are prohibited'] },
      ],
    },
  },
  '2.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Subpart 104', lines: ['Charges: the fees for', 'TC aviation services'] },
        { title: 'Exemption', lines: ['Public interest +', 'no adverse effect on safety'] },
        { title: 'Delegation', lines: ['The Minister’s authority,', 'exercised within written limits'] },
      ],
    },
  },
  '2.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Inspection', lines: ['The regulator verifies', 'paper against practice'] },
        { title: 'Suspension', lines: ['The privilege withdrawn —', 'at once, if safety demands'] },
        { title: 'Offences', lines: ['Contraventions prosecuted', 'under the Act'] },
        { title: 'TATC', lines: ['Independent review of', 'ministerial decisions'] },
      ],
    },
  },
  '2.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Airworthy', lines: ['Fit and safe for flight +', 'conforming to type design'] },
        { title: 'Maintenance', lines: ['Inspection, repair, overhaul,', 'modification, preservation'] },
        { title: 'Elementary work', lines: ['Defined work that', 'is NOT maintenance'] },
        { title: 'Specialized maintenance', lines: ['Reserved to approved', 'organizations and persons'] },
      ],
    },
  },
};
