// src/lib/fam/reg1MediaParts/partD.ts
//
// Media das lições dos Módulos 9–11 do curso REGS (reg1), no formato de
// página desenhada (molde do HF1/Balões): diagramas exactos desenhados
// pela casa a partir dos Key terms da própria lição. As lições 10.1,
// 10.4 e 11.1 levam fotografia e NÃO entram neste ficheiro.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_D: Record<string, Hf1MediaEntry> = {
  // ——— Module 9 ———
  '9.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Maintenance release', lines: ['Certifies the work described', 'was performed to standard'] },
        { title: 'Certification', lines: ['A legal declaration by', 'an identified, authorized person'] },
        { title: 'Applicable standards', lines: ['The approved data, methods', 'and procedures for the task'] },
        { title: 'CAR 605.85', lines: ['No take-off after maintenance', 'without a signed release'] },
      ],
    },
  },
  '9.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'AME licence', lines: ['Personal authority,', 'with its ratings'] },
        { title: 'ACA', lines: ['Issued by the AMO, valid', 'only within its scope'] },
        { title: 'SCA', lines: ['Specialized shop work:', 'NDT, welding, components'] },
        { title: 'Scope', lines: ['The written limits inside', 'which a signature is valid'] },
      ],
    },
  },
  '9.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The entry (571.03)', lines: ['Work described, data used,', 'date, signature + licence no.'] },
        { title: 'Data reference', lines: ['The manual or standard', 'the work was done against'] },
        { title: 'Demonstrability', lines: ['Airworthiness is documented:', 'no record, no proof'] },
        { title: 'Correction', lines: ['Strike through, never erase;', 'sign and date the change'] },
      ],
    },
  },
  '9.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Journey log (605.92)', lines: ['Flights, times and', 'defects reported in operation'] },
        { title: 'Technical records', lines: ['Inspections, ADs, repairs,', 'component status (625 App. C)'] },
        { title: 'Record chain', lines: ['Defect → work → release', '→ return to service'] },
        { title: 'Retention', lines: ['Generally 2 years minimum;', 'status records travel for life'] },
      ],
    },
  },

  // ——— Module 10 ———
  '10.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Out-of-phase item', lines: ['Its own interval, off the', 'visit cycle — tracked singly'] },
        { title: 'Escalation', lines: ['Interval extension only in an', 'approved programme, on data'] },
        { title: 'Tolerance', lines: ['A small window at the due', 'point — not a postponement'] },
        { title: 'Reliability data', lines: ['Service experience that', 'justifies the longer interval'] },
      ],
    },
  },
  '10.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The operator answers', lines: ['Continuing airworthiness of', 'the fleet (Part VII)'] },
        { title: 'Maintenance control', lines: ['The approved system that', 'controls defects and schedules'] },
        { title: 'MCM', lines: ['The manual that describes', 'how maintenance is controlled'] },
        { title: 'Contracted work', lines: ['Work may be bought;', 'responsibility may not'] },
      ],
    },
  },

  // ——— Module 11 ———
  '11.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'PRM', lines: ['Named by the AMO, accepted', 'by TC; answers for the system'] },
        { title: 'Quality assurance', lines: ['Audits, corrective actions,', 'review of the system itself'] },
        { title: 'Internal audit', lines: ['The organization checks its', 'procedures, products, records'] },
        { title: 'Corrective action', lines: ['Tracked action that removes', 'the cause of a finding'] },
      ],
    },
  },
  '11.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'ACA (Std 573)', lines: ['Licence + type training +', 'company procedures training'] },
        { title: 'SCA (Std 573)', lines: ['Shop specialists certify', 'their scope — AME not required'] },
        { title: 'Issued by the AMO', lines: ['Authority lives and dies', 'with the organization'] },
        { title: 'Scope narrows', lines: ['Certificate → ratings →', 'MPM → ACA/SCA'] },
      ],
    },
  },
  '11.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Personal responsibility', lines: ['The signer answers for what', 'the signature certifies'] },
        { title: 'Approved data', lines: ['The only basis a release', 'can certify conformity to'] },
        { title: 'Pressure is not data', lines: ['It changes the cost of delay,', 'never the standard of work'] },
        { title: 'Authority to refuse', lines: ['The duty not to sign when', 'the facts do not support it'] },
      ],
    },
  },
};
