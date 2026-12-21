// src/lib/fam/dgr1MediaParts/partC.ts
//
// Media das lições dos Módulos 6 e 7 do curso Dangerous Goods One
// (dgr1), no formato de página desenhada (molde do HF1/Balões/REGS):
// cada lição tem UM diagrama exacto desenhado pela casa a partir dos
// Key terms e do texto da própria lição. Em dúvida sobre direitos, a
// imagem não entra (regra da casa) — aqui são só diagramas de texto
// da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_C: Record<string, Hf1MediaEntry> = {
  // ——— Module 6 ———
  '6.1': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Recognise', sub: 'A label, a mark, a smell, a sound, a package behaving badly' },
        { title: 'Isolate', sub: 'People move away from the problem; the problem does not move toward people' },
        { title: 'Notify', sub: 'Through your operator’s procedures, immediately, with what you actually know' },
        { title: 'Do not improvise', sub: 'No invented procedure, however well meant, is part of this list' },
      ],
      footer: 'The ERG (PHMSA, distributed free of charge) is the responders’ book; awareness level is a different job, done in full.',
    },
  },
  '6.2': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Recognise — from where you stand', lines: ['Colour, symbol, number, name, UN number — read from a safe distance, without approaching, touching or moving the package'] },
        { title: 'Isolate the area, not the package', lines: ['People are what move; the package stays where it is — moving it spreads the contamination along your route'] },
        { title: 'Notify at once', lines: ['Location, what you observed, the label if you read it safely — and anyone exposed or feeling unwell'] },
        { title: 'Do not improvise', lines: ['Do not mop it up, absorb it, neutralise it, wash it, re-pack it or seal it: those are response acts'] },
      ],
      footer: 'There is no size of leak at which an untrained person’s improvisation becomes the right answer.',
    },
  },
  '6.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Smoke or vapour', lines: ['Where none belongs: something is already reacting, burning or venting — the event is under way'] },
        { title: 'An odour that does not belong', lines: ['Evidence, not an invitation to sniff toward the source', 'A missing label and a faint smell prove nothing'] },
        { title: 'Heat without a source', lines: ['A package or battery hotter than the day explains: energy announcing a reaction in progress'] },
      ],
      footer: 'Report the sign, not the diagnosis — absence of evidence is not evidence of absence.',
    },
  },
  '6.4': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Swelling, bulging or deformation', lines: ['The case pushed out of shape from inside'] },
        { title: 'Heat', lines: ['Hot to be near, far beyond normal working warmth'] },
        { title: 'Hissing, popping, venting', lines: ['Vapour, smoke or a sharp chemical odour from the device'] },
        { title: 'Discoloration, melting, or flame', lines: ['By which point the event has declared itself'] },
      ],
      footer: 'Thermal runaway: recognise, isolate, notify, do not improvise — and never declare it over yourself: a quiet battery can reignite.',
    },
  },
  '6.5': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'CANUTEC', lines: ['Transport Canada’s 24-hour dangerous-goods emergency advisory centre', 'It advises the scene and the responders — it does not itself arrive, extinguish or clean'] },
        { title: 'Hand over — what', lines: ['The package or device; its label, proper shipping name and UN number if you read them from a safe distance'] },
        { title: 'Hand over — where, when, who', lines: ['The location, when you first noticed it, how it changed — and who may have been exposed, and where they are now'] },
        { title: 'Hand over — what you did', lines: ['The honest, short list: recognised, isolated the area, notified, touched nothing'] },
        { title: 'The report that follows', lines: ['Factual and unembellished, written while it is fresh: times, observations, notifications, names'] },
      ],
    },
  },

  // ——— Module 7 ———
  '7.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'TDG Act', lines: ['The Transportation of Dangerous Goods Act — Canada’s federal dangerous-goods statute, the framework'] },
        { title: 'TDG Regulations', lines: ['Where the working requirements live, organised in parts', 'Part 6: training'] },
        { title: 'Transport Canada', lines: ['Administers the system; guidance explains the Regulations, it does not replace them'] },
      ],
      footer: 'Verify the current consolidated text through the Government of Canada’s official laws channel (Justice Laws) and Transport Canada; amendments in the Canada Gazette.',
    },
  },
  '7.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: '49 CFR parts 171–180', lines: ['The United States Hazardous Materials Regulations in Title 49 of the Code of Federal Regulations'] },
        { title: 'PHMSA', lines: ['The DOT administration that writes and issues the Hazardous Materials Regulations', 'Also publishes the ERG, distributed free of charge'] },
        { title: 'FAA', lines: ['The DOT aviation administration: the air-carriage side — oversight, guidance, enforcement', 'The FAA does not author 49 CFR'] },
      ],
      footer: 'Verify the current text in the eCFR, with rulemaking in the Federal Register.',
    },
  },
  '7.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'ANAC', lines: ['Agência Nacional de Aviação Civil — Brazil’s civil aviation agency, the authority for this subject in Brazil'] },
        { title: 'RBAC 175', lines: ['ANAC’s regulation on the air transport of dangerous goods (artigos perigosos)', 'Who may carry them, under what approvals, documentation and training'] },
        { title: 'Supplementary instruction', lines: ['An ANAC-published instruction detailing how a requirement of a regulation is met'] },
      ],
      footer: 'Verify the current text through ANAC’s official published channels — a circulating copy is not verification.',
    },
  },
  '7.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'CBTA', lines: ['Competency-based training and assessment: regulated training designed and assessed against the functions a person performs'] },
        { title: 'Function', lines: ['A regulated task — preparing, offering, accepting, handling, loading — that triggers a training requirement', 'Decided by function, not by job title'] },
        { title: 'Hazmat employer / hazmat employee', lines: ['The United States terms in 49 CFR for the duty-holder and the trained person'] },
      ],
      footer: 'The duty sits with the employer or operator, training expires on the cycle the governing law sets — and completing study is not holding certification.',
    },
  },
  '7.5': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Name your jurisdiction', sub: 'TDG in Canada, 49 CFR in the United States, RBAC 175 in Brazil — before you name your rule' },
        { title: 'Read the current version at its official source', sub: 'The regulator’s current published text outranks every copy, summary, slide and course' },
        { title: 'Apply your operator’s procedures on top', sub: 'Stricter, never looser than the regulation' },
        { title: 'When sources conflict, stop in the right order', sub: 'Current law over procedure, procedure over course material, everything over memory' },
      ],
      footer: 'Review stamp: the date recording when material was last verified against the official sources.',
    },
  },
};
