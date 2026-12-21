// src/lib/fam/insp1MediaParts/partA.ts
//
// Media das lições dos Módulos 0 e 1 do curso Aircraft Inspection One
// (insp1), no formato de página desenhada (molde do HF1/Balões/REGS):
// cada lição tem UM diagrama exacto desenhado pela casa a partir dos
// Key terms e do texto da própria lição. Em dúvida sobre direitos, a
// imagem não entra (regra da casa) — aqui são só diagramas de texto da
// casa, sem fontes externas. (A fotografia da lição 1.1 está registada
// em insp1Media.ts.)

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_A: Record<string, Hf1MediaEntry> = {
  // ——— Module 0 ———
  '0.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Finding', lines: ['An observed condition that differs', 'from the expected — and needs a decision'] },
        { title: 'Detectable stage', lines: ['The period when a developing defect', 'can be found before functional failure'] },
        { title: 'Inspection interval', lines: ['The planned time or usage', 'between repeated inspections'] },
        { title: 'Rectification', lines: ['The approved action that restores', 'a condition to an acceptable standard'] },
      ],
    },
  },
  '0.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Expectation bias', lines: ['Seeing what you expect', 'rather than what is present'] },
        { title: 'Interruption risk', lines: ['The chance of omitting a step', 'after a break in the task'] },
        { title: 'Second pair of eyes', lines: ['An independent check by another', 'qualified person — it reduces missed findings'] },
      ],
      footer: 'A system, not a wander: task first, a set route, one area finished before the next.',
    },
  },
  '0.3': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Required inspection item (RII)', lines: ['A designated task that must be independently inspected', 'by an authorised person other than the performer'] },
        { title: 'Independent inspection', lines: ['A check by a person who did not do the work being checked'] },
        { title: 'Buy-back', lines: ['The recorded acceptance of a task by the authorised inspector after inspection'] },
        { title: 'Authorisation', lines: ['Formal permission, within a defined scope, to perform or inspect specific work'] },
      ],
      footer: 'The list of RIIs comes from the approved programme — never from opinion on the day.',
    },
  },
  '0.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Maintenance programme (AMP)', lines: ['The approved schedule of tasks', 'and intervals that keeps an aircraft airworthy'] },
        { title: 'MPD logic', lines: ['Manufacturer recommendations', 'from which a programme is built'] },
        { title: 'Effectivity', lines: ['The aircraft or configuration', 'to which a task or instruction applies'] },
        { title: 'Reliability monitoring', lines: ['Finding and failure data review whether', 'tasks and intervals remain effective'] },
      ],
    },
  },
  '0.5': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Licence', lines: ['Shows you met a regulatory standard', 'of knowledge and experience', 'Granted by the authority'] },
        { title: 'Authorisation', lines: ['What you may certify for this organisation,', 'in this scope, now', 'Granted by the organisation, within its approvals'] },
        { title: 'Your signature', lines: ['Certification: work carried out and inspected', 'in accordance with approved data', 'Release: the formal statement the aircraft is fit for service'] },
      ],
      footer: 'Enough alone? Neither — work only inside the intersection of the two.',
    },
  },
  '0.6': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Look for change', sub: 'Find it while it is still cheap to fix' },
        { title: 'Name what you observe', sub: 'Not what you assume — expectation bias is the enemy' },
        { title: 'Judge against data', sub: 'An approved limit, never habit or hope' },
        { title: 'Sign only what you know', sub: 'Done, to the data you can name, inside your authorisation' },
      ],
      footer: 'The rest of this course is those four acts, practised area by area.',
    },
  },

  // ——— Module 1 ———
  '1.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Daily check', lines: ['A line inspection at a defined daily interval,', 'broader in scope than a transit check'] },
        { title: 'Trend', lines: ['A pattern in recorded values over time', 'that shows change while each value is within limits'] },
        { title: 'Repeat inspection', lines: ['A further inspection at a set interval', 'while a deferred or monitored condition remains open'] },
        { title: 'Servicing', lines: ['Replenishment and preparation tasks', 'performed to approved instructions'] },
      ],
      footer: 'Record actual values, not just ticks — so the trend survives the shift change.',
    },
  },
  '1.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Service check', lines: ['A programme check at a longer line interval', 'than the daily, with a somewhat deeper scope'] },
        { title: 'Lubrication task', lines: ['Restores lubricant at specified points', 'with the specified material'] },
        { title: 'Operational check', lines: ['The system operates normally —', 'no detailed measurement of its output'] },
        { title: 'Functional check', lines: ['Quantitative: operated and measured', 'against specified limits'] },
      ],
    },
  },
  '1.4': {
    kind: 'diagram',
    diagram: {
      kind: 'grid',
      items: [
        { n: 1, title: 'Transit — between flights' },
        { n: 2, title: 'Daily — values and trends' },
        { n: 3, title: 'Weekly / service — slow-change items' },
        { n: 4, title: 'A-check idea — first hangar packages' },
        { n: 5, title: 'C-check concept — substantial hangar visit' },
        { n: 6, title: 'D-check concept — overhaul-level visit' },
      ],
      footer: 'The ladder is a map, not a rulebook: letters are history and shorthand, never authority.',
    },
  },
  '1.5': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Outstation', lines: ['A station away from a main base,', 'with more limited local capability'] },
        { title: 'Maintenance control', lines: ['The central function coordinating technical', 'and deferral decisions under approved procedures'] },
        { title: 'ETOPS', lines: ['Extended-range twin-engine operations under', 'a specific approved programme, heightened reliability controls'] },
        { title: 'Capability', lines: ['The work a station or person is', 'equipped and authorised to perform'] },
      ],
      footer: 'Away from base the standard does not change — the planning does.',
    },
  },
  '1.6': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Heavy (phase) check', lines: ['A hangar visit of major scope: the aircraft opened for deep inspection under the approved programme'] },
        { title: 'Sampling programme', lines: ['Selected areas on selected aircraft, inspected to learn the condition of the fleet as a whole'] },
        { title: 'Maintenance-induced damage', lines: ['Damage created by maintenance activity itself — disturbed wiring, mis-rigged components'] },
        { title: 'Close-out inspection', lines: ['The final inspection of an area before panels return: nothing left open, unsecured, or foreign'] },
      ],
    },
  },
  '1.7': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Name your rung', sub: 'Transit, daily, weekly/service, phase or heavy' },
        { title: 'Work its written task', sub: 'In sequence, to its honest depth' },
        { title: 'Record real values', sub: 'Trends die when values are rounded courtesies' },
        { title: 'Write for the next rung', sub: 'So it can act on your finding without guessing' },
      ],
    },
  },
};
