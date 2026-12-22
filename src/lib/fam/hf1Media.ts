// src/lib/fam/hf1Media.ts
//
// Registo de media das lições do Human Factors One (HF1) no formato de
// página desenhada (ordem do proprietário, 21/dez/2026): cada lição tem
// UMA imagem que mostra o que está a ser explicado — fotografia de
// domínio público / oficialmente livre com a fonte registada, ou
// diagrama exato desenhado pela casa a partir do texto da própria
// lição. Em dúvida sobre direitos, a imagem não entra (regra da casa).
// Registo espelhado em ~/workspace/hangar101/auditoria/
// hf1-media-registry-2026-12-21.md.
//
// Os textos dos diagramas vêm das próprias lições (substância da casa,
// palavra por palavra onde a lição fixa a formulação).

export type Hf1Photo = {
  kind: 'photo';
  src: string;
  caption: string;
  credit: string;
  license: string;
  page: string; // página-fonte (Commons ou registo da casa)
};

export type DiagramCol = { title: string; lines: string[] };
export type DiagramStep = { title: string; sub?: string };

export type Hf1Diagram =
  | { kind: 'cols'; cols: DiagramCol[]; footer?: string }
  | { kind: 'stack'; items: DiagramCol[]; footer?: string }
  | { kind: 'steps'; steps: DiagramStep[]; footer?: string }
  | { kind: 'grid'; items: { n: number; title: string; here?: boolean }[]; footer?: string }
  | { kind: 'intent' }
  | { kind: 'timeline' }
  | { kind: 'shel' }
  | { kind: 'cheese' }
  | { kind: 'back3' }
  | { kind: 'circadian' }
  | { kind: 'chains'; footer: string }
  | { kind: 'jackscrew' };

export type Hf1MediaEntry = Hf1Photo | { kind: 'diagram'; diagram: Hf1Diagram };

const CC = 'https://commons.wikimedia.org/wiki/File:';

export const HF1_MEDIA: Record<string, Hf1MediaEntry> = {
  // ——— Module 0 ———
  '0.1': {
    kind: 'photo',
    src: '/figures/hf1/0-1.jpg',
    caption:
      'Routine servicing on the line — replenishing engine oil on a Tornado during Exercise Red Flag. Human factors is about the person doing this work.',
    credit: 'U.S. Air Force photo',
    license: 'Public domain',
    page: CC + 'Red Flag 12-3 120305-F-AD344-131.jpg',
  },
  '0.2': {
    kind: 'photo',
    src: '/figures/hf1/0-2.jpg',
    caption:
      'A dye-penetrant inspection on a P-3 Orion: a defence built on visibility — making the invisible defect show itself before it flies.',
    credit: 'U.S. Navy photo by Photographer’s Mate 2nd Class John Collins',
    license: 'Public domain',
    page: CC + 'US Navy 021025-N-8726C-004 Dye-penetrant inspection while conducting maintenance on a P-3 Orion.jpg',
  },
  '0.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        {
          title: 'CRM',
          lines: ['Crew Resource Management', 'The FLIGHT-CREW programme', 'Cockpit: communication, leadership, decision-making', 'Not the maintenance programme'],
        },
        {
          title: 'MRM',
          lines: ['Maintenance Resource Management', 'FAA AC 120-72 (2000)', 'Situational awareness · Communication · Teamwork · Task allocation · Decision-making', 'Module 6 applies it'],
        },
        {
          title: 'Human Factors',
          lines: ['The wider discipline', 'Transport Canada’s term — the title of this course', 'Home of the Dirty Dozen (Modules 3–5)'],
        },
      ],
      footer: 'The names are not interchangeable.',
    },
  },
  '0.4': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Layer 1 — The course (you are here)', lines: ['Eight modules: lessons first, then the module’s questions', 'Spine: FAA-H-8083-30B, Chapter 14'] },
        { title: 'Layer 2 — Compass sheet C14, “Human Factors”', lines: ['The reference layer: the full concept library, the fixed enumerations and the figure list in one sheet'] },
        { title: 'Layer 3 — The question banks', lines: ['Course questions check the lesson you just read', 'Bank questions are a separate, harder set in exam style'] },
      ],
      footer: 'Passing a module’s questions means you understood the lesson — the bank is where the exam finds out.',
    },
  },

  // ——— Module 1 ———
  '1.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Omission', lines: ['Not performing an act or task', 'The inspection item not looked at · the lock pin not removed · the panel not secured'] },
        { title: 'Commission', lines: ['Accomplishing a task incorrectly', 'The component installed incorrectly · the wrong part fitted · the wrong torque value'] },
        { title: 'Extraneous', lines: ['Performing a task that was not authorised', 'Work outside the card — never planned for, never checked'] },
      ],
      footer: 'Consequences scale: 1 · Little or no effect → 2 · Damage to equipment or hardware → 3 · Personal injury → 4 · Catastrophic',
    },
  },
  '1.2': { kind: 'diagram', diagram: { kind: 'intent' } },
  '1.3': { kind: 'diagram', diagram: { kind: 'timeline' } },
  '1.4': { kind: 'diagram', diagram: { kind: 'shel' } },
  '1.5': { kind: 'diagram', diagram: { kind: 'cheese' } },

  // ——— Module 2 ———
  '2.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Physical', lines: ['Physical size · sex · age', 'Strength', 'Sensory limitations'] },
        { title: 'Physiological', lines: ['Workload · experience', 'Knowledge · training', 'Attitude · mental or emotional state'] },
        { title: 'Psychological', lines: ['Nutritional factors · health', 'Lifestyle', 'Fatigue · chemical dependency'] },
        { title: 'Psychosocial', lines: ['Interpersonal conflicts'] },
      ],
      footer: 'Match the person to the task — size, strength, age, eyesight. Planned rest breaks are part of job design, not a favour.',
    },
  },
  '2.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The physical environment', lines: ['Temperature · humidity', 'Lighting · noise control', 'Cleanliness · workplace design', 'Weather · location (inside or outside) · workspace · shift · sound level'] },
        { title: 'The organizational environment', lines: ['Cooperation · communication', 'Shared values · mutual respect · culture', 'Supervision · labour–management relations', 'Pressures · crew structure · profitability · morale'] },
      ],
      footer: 'Safety culture: a shared value and attitude toward safety — each person understands their individual role contributes to overall mission safety.',
    },
  },
  '2.3': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Job task analysis (JTA)', lines: ['Identifies the knowledge, skills and attitudes necessary to perform each task'] },
        { title: 'The general maintenance manual', lines: ['Regulatory authorities require the JTA to serve as its basis'] },
        { title: 'The training plan', lines: ['Also built on the JTA — each worker properly trained, each workplace properly equipped'] },
      ],
      footer: 'The two-part standard for instructions and checklists: CORRECT and USABLE — followable at 03:00, in the rain, as written.',
    },
  },
  '2.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Tangible resources', lines: ['Lifts · tools · test equipment', 'Computers · technical manuals', 'Procedures and work cards · materials', 'Work stands · fixtures · task lighting', 'Other people · ground handling equipment'] },
        { title: 'Less tangible resources', lines: ['The number and qualifications of staff', 'The amount of time allocated', 'The level of communication among crew, supervisors, vendors and others'] },
      ],
      footer: 'A resource is anything a technician needs to get the job done. The discipline: identify the need early — before the lack becomes an improvisation.',
    },
  },
  '2.5': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Event', sub: 'Select the error-caused event' },
        { title: 'Decision', sub: 'Was it maintenance related?' },
        { title: 'Investigation', sub: 'The MEDA results form: the error, the contributing factors, prevention strategies' },
        { title: 'Prevention strategies', sub: 'Review · prioritise · implement · track' },
        { title: 'Feedback', sub: 'The workplace hears what changed' },
      ],
      footer: 'Three principles: positive employee intent · a series of contributing factors · errors are manageable.',
    },
  },

  // ——— Module 3 ———
  '3.1': {
    kind: 'diagram',
    diagram: {
      kind: 'grid',
      items: [
        { n: 1, title: 'Lack of Communication', here: true },
        { n: 2, title: 'Complacency', here: true },
        { n: 3, title: 'Lack of Knowledge', here: true },
        { n: 4, title: 'Distraction', here: true },
        { n: 5, title: 'Lack of Teamwork' },
        { n: 6, title: 'Fatigue' },
        { n: 7, title: 'Lack of Resources' },
        { n: 8, title: 'Pressure' },
        { n: 9, title: 'Lack of Assertiveness' },
        { n: 10, title: 'Stress' },
        { n: 11, title: 'Lack of Awareness' },
        { n: 12, title: 'Norms' },
      ],
      footer: 'Transport Canada’s twelve, in the workbook’s order (Fig. 14-1). The discipline for all twelve: know them · recognise their symptoms · avoid or contain the errors they produce.',
    },
  },
  '3.2': {
    kind: 'photo',
    src: '/figures/hf1/3-2.jpg',
    caption:
      'A squadron quality-assurance checker gives a passdown before flight. A turnover is oral AND written — work never continues on the strength of only one.',
    credit: 'U.S. Navy photo by Mass Communication Specialist 3rd Class Kristopher Wilson',
    license: 'Public domain',
    page: CC + 'US Navy 070321-N-5345W-076 Lt. Kristin Thompson, a Naval Aviator assigned to the Raging Bulls of Strike Fighter Squadron (VFA) 37 receives a brief passdown.jpg',
  },
  '3.3': {
    kind: 'photo',
    src: '/figures/hf1/3-3.jpg',
    caption:
      'A routine oil change, at night, for the hundredth time: complacency is experience itself, curdling. Expect to find the fault.',
    credit: 'U.S. Air Force photo',
    license: 'Public domain',
    page: CC + 'Aircraft oil change (16306095639).jpg',
  },
  '3.4': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: '1 · Latest applicable data', lines: ['The current approved instructions for THIS aircraft — designs and procedures differ between types'] },
        { title: '2 · Training on the type', lines: ['Obtain training on the different types you work on — familiarity is not transferable by resemblance'] },
        { title: '3 · Consult an experienced technician', lines: ['When in doubt, ask someone with experience on the aircraft'] },
        { title: '4 · The manufacturer’s technical representative', lines: ['The consultation of last resort, when no one available knows the procedure'] },
        { title: '5 · DELAY', lines: ['It is better to delay a maintenance procedure than to do it incorrectly and cause an accident'] },
      ],
      footer: 'Only fix parts you are trained to fix · ensure the manual you are using is up to date · if you do not know, ask (Fig. 14-20).',
    },
  },
  '3.5': { kind: 'diagram', diagram: { kind: 'back3' } },

  // ——— Module 4 ———
  '4.1': {
    kind: 'photo',
    src: '/figures/hf1/4-1.jpg',
    caption:
      'An engine swap on a KC-10: several technicians, one shared picture of the aircraft’s state — and a consensus at the end of it.',
    credit: 'U.S. Air Force photo',
    license: 'Public domain',
    page: CC + 'KC-10 Engine Swap.jpg',
  },
  '4.2': {
    kind: 'photo',
    src: '/figures/hf1/4-2.jpg',
    caption:
      'A night crew at work under lights. Fatigue reduces alertness — and the fatigued person is often the last to know.',
    credit: 'U.S. Marine Corps photo',
    license: 'Public domain',
    page: CC + 'HMLA-167 Night Crew Perform Aircraft Maintenance 130624-M-SA716-111.jpg',
  },
  '4.3': { kind: 'diagram', diagram: { kind: 'circadian' } },
  '4.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Parts — the AOG chain', lines: ['Check suspected areas at the BEGINNING of the inspection', 'AOG desk escalation: internal desk → manufacturer’s desk → competitors’ desks', 'Manned 24 hours a day, 7 days a week'] },
        { title: 'Tools', lines: ['Having the correct tools means not having to improvise', 'Broken, out of calibration or missing: repair, calibrate or find — as soon as possible', 'The load-cell lesson: a weighed aircraft slipped and the jack point creased the spar'] },
        { title: 'Data', lines: ['Technical documentation is a critical resource', 'Manuals are in a constant state of revision', 'Unavailable? Ask a supervisor, a technical representative, the publications department'] },
        { title: 'People', lines: ['The flight crew is also a resource', 'Ask them (Fig. 14-26): when and where it happened · prior indications · surges or flickers · noises · vibrations · trim behaviour · smoke or fumes · loss of amperage or voltage'] },
      ],
      footer: 'When resources are lacking: escalate → substitute only with a compatible part → or CEASE MAINTENANCE until the proper parts are available.',
    },
  },
  '4.5': {
    kind: 'photo',
    src: '/figures/hf1/4-5.jpg',
    caption:
      'The departure board will not wait: a pushback tractor at work. Pressure is constant — sacrificing quality and safety for time must not be tolerated.',
    credit: 'Photo by Wo st 01',
    license: 'CC BY-SA 3.0 DE',
    page: CC + '2010-07-28 Goldhofer Pushback EDDL 03.jpg',
  },

  // ——— Module 5 ———
  '5.1': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'State the problem', sub: '“John, I have a concern with how this repair is being rushed.”' },
        { title: 'Explain the consequences', sub: '“If we continue, the part will break sooner rather than later.”' },
        { title: 'Propose possible solutions', sub: '“We could try doing things another way…”' },
        { title: 'Solicit feedback', sub: '“John, what do you think?”' },
      ],
      footer: 'Two supporting disciplines: one issue at a time · documentation and facts behind the argument.',
    },
  },
  '5.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Physical stressors', lines: ['Temperature', 'Noise', 'Lighting', 'Confined spaces'] },
        { title: 'Psychological stressors', lines: ['Death or illness in the family', 'Financial worries · marital problems', 'Interpersonal problems', 'Work-related anxiousness'] },
        { title: 'Physiological stressors', lines: ['Fatigue · poor physical condition', 'Hunger · disease', 'Lack of sleep', 'Conflicting shift schedules'] },
      ],
      footer: 'Coping starts here: the first step is to IDENTIFY the stressors — and the symptoms that occur after exposure to them.',
    },
  },
  '5.3': {
    kind: 'photo',
    src: '/figures/hf1/5-3.jpg',
    caption:
      'A FOD walk at Incirlik: a whole line of people treating a familiar ramp as if it were the first time. That is the awareness discipline, made visible.',
    credit: 'U.S. Air Force photo by Tech. Sgt. Dhruv Gopinath',
    license: 'Public domain',
    page: CC + 'U S , Turkish Airmen conduct joint FOD walk (8802151).jpg',
  },
  '5.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'A procedure', lines: ['It IS written in the manual', 'Approved data — it governs the work'] },
        { title: 'A norm', lines: ['It is NOT written — it is “the way things are normally done”', 'Followed or tolerated by most organizations', 'Newcomers see unsafe norms first — they have not assimilated yet'] },
      ],
      footer: 'Unsafe norms: shortcuts · working from memory · not following procedures · signing off on incomplete maintenance tasks.',
    },
  },
  '5.5': {
    kind: 'diagram',
    diagram: {
      kind: 'chains',
      footer: 'The compounding rule: combine three or four factors and they create a problem that contributes to an accident or incident. Single factors are survivable — they hunt in packs.',
    },
  },

  // ——— Module 6 ———
  '6.1': {
    kind: 'photo',
    src: '/figures/hf1/6-1.jpg',
    caption:
      'Marshalling an A-10: one person holding the whole picture — the aircraft, the space, the people, the time — so nothing has to be guessed.',
    credit: 'U.S. Air Force photo',
    license: 'Public domain',
    page: CC + 'US Air Force 071028-F-3252P-215 Marshalling an A-10 Thunderbolt II for munitions disarming.jpg',
  },
  '6.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: '“You rig”', lines: ['A named person', 'A named duty'] },
        { title: '“I inspect”', lines: ['The independent pair of eyes', 'Named before the job starts'] },
        { title: '“She writes”', lines: ['Signed off by the technician doing the work', 'As the work is performed'] },
      ],
      footer: 'The chapter’s standard: each step performed as though only a single technician did the work. If the allocation exists only in the lead’s head, it does not exist.',
    },
  },
  '6.3': {
    kind: 'photo',
    src: '/figures/hf1/6-3.jpg',
    caption:
      'Two maintainers of the 374th Maintenance Group after a successful repair: teamwork is several partial views converted into one accountable judgement.',
    credit: 'U.S. Air Force photo by Airman 1st Class Elizabeth Baker',
    license: 'Public domain',
    page: CC + 'The 374th Maintenance Group puts planes in the air at OCD 2016 through teamwork and a bond with the aircraft 161210-F-RA202-042.jpg',
  },
  '6.4': {
    kind: 'photo',
    src: '/figures/hf1/6-4.jpg',
    caption:
      'Two crew chiefs communicate during pre-flight checks on an F-35A. Being checked is not a judgement on your competence — it is the system working.',
    credit: 'U.S. Air Force photo by Senior Airman Brett Clashman',
    license: 'Public domain',
    page: CC + 'U.S. Air Force Staff Sgt. Douglas Bays, left, and Senior Airman Alexander Orchard, both crew chiefs with the 57th Aircraft Maintenance Squadron, accomplish preflight checks on an F-35A Lightning II aircraft 130402-F-KX404-065.jpg',
  },
  '6.5': {
    kind: 'photo',
    src: '/figures/hf1/6-5.jpg',
    caption:
      'A safety stand down aboard USS John C. Stennis: the programme stops the line to talk about how errors happen — culture, made visible.',
    credit: 'U.S. Navy photo by Mass Communication Specialist Seaman Gage Tawney',
    license: 'Public domain',
    page: CC + 'USS John C Stennis (CVN 74) Safety Stand Down (9109543).jpg',
  },

  // ——— Module 7 ———
  '7.1': {
    kind: 'diagram',
    diagram: {
      kind: 'grid',
      items: [
        { n: 1, title: 'Incorrect installation of components' },
        { n: 2, title: 'Fitting of wrong parts' },
        { n: 3, title: 'Electrical wiring discrepancies, including crossing connections' },
        { n: 4, title: 'Forgotten tools and parts' },
        { n: 5, title: 'Failure to lubricate' },
        { n: 6, title: 'Failure to secure access panels, fairings or cowlings' },
        { n: 7, title: 'Fuel or oil caps and fuel panels not secured' },
        { n: 8, title: 'Failure to remove lock pins' },
      ],
      footer: 'The UK CAA eight. Not one entry requires advanced technology to prevent — each time you pick up a job card, treat it like the first time.',
    },
  },
  '7.2': {
    kind: 'photo',
    src: '/figures/hf1/7-2.jpg',
    caption:
      'A cable and maintenance supervisor visually verifies fibre-optic cable connections in a network switch cabinet — wiring work, checked connection by connection.',
    credit: 'U.S. Air Force photo by Senior Airman Greydon Furstenau',
    license: 'Public domain',
    page: CC + 'Connecting Incirlik Air Base, one cable at a time (9241111).jpg',
  },
  '7.3': { kind: 'diagram', diagram: { kind: 'jackscrew' } },
  '7.4': {
    kind: 'photo',
    src: '/study-sheets-cases/c09.jpg',
    caption:
      'The crash site of the Beech 1900D at Charlotte, beside the hangar — Air Midwest Flight 5481 (2003), this lesson’s most complete case.',
    credit: 'NTSB photo',
    license: 'Public domain',
    page: CC + 'Air_Midwest_Flight_5481_crashsite.jpg',
  },
  '7.5': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Classify the acts', sub: 'Omission · commission · extraneous (1.1)' },
        { title: 'Draw the intent line', sub: 'Slip · mistake · violation (1.2)' },
        { title: 'Separate active from latent', sub: 'Ask when the chain started (1.3)' },
        { title: 'Run SHEL', sub: 'Software · Hardware · Environment · Liveware (1.4)' },
        { title: 'Draw the cheese', sub: 'Which slices had holes? Was the check independent? (1.5)' },
        { title: 'Tag the Dozen', sub: 'Every factor the case exhibits (Modules 3–5)' },
        { title: 'Organise and investigate', sub: 'PEAR for the programme · MEDA for the investigation (Module 2)' },
      ],
      footer: 'Acts → intent → timing → SHEL → cheese → Dozen → MEDA. Seven questions, in order, between you and every event you will ever have to explain.',
    },
  },
};

// ——— Tipos das lições desenhadas (partilhados servidor/cliente) ———

export type DesignedBlock =
  | { type: 'prose'; html: string }
  | { type: 'list'; html: string }
  | { type: 'ramp'; label: string; html: string }
  | { type: 'bridge'; label: string; html: string }
  | { type: 'keyTerms'; label: string; terms: { term: string; defHtml: string }[] }
  | { type: 'traps'; label: string; terms: { term: string; defHtml: string }[] };

export type DesignedLesson = {
  id: string;
  topicCode: string;
  title: string;
  blocks: DesignedBlock[];
  media: Hf1MediaEntry | null;
};

export type DesignedGlossaryRow = { term: string; meaningHtml: string };
