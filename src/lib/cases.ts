/**
 * Cases — investigações conhecidas de acidentes/incidentes, lidas com
 * olhos de mecânico (protótipo 19/dez/2026, aprovado pelo Charles;
 * branch cases-aloha-prototipo, SEM merge/deploy).
 *
 * Desenho mínimo de propósito: os casos vivem em código (zero SQL,
 * zero migração) até o formato provar valor. Quando a área crescer,
 * a migração natural é uma tabela CaseEntry gémea de HistoryEntry/
 * NewsPost com admin próprio — ver docs/cases-aloha-243-prototipo.md.
 *
 * Regras da casa: só factos de relatórios oficiais, escrita original,
 * tom sóbrio, sem sensacionalismo, sem culpa além das conclusões
 * oficiais, vítimas tratadas com respeito. Ligações de aprendizagem
 * só onde tecnicamente justificadas — nunca mapeamento inventado.
 */

export interface CaseSection {
  heading: string;
  body: string;
}

export interface CaseLink {
  label: string;
  href: string;
  why: string;
}

export interface InvestigationCase {
  slug: string;
  title: string;
  aircraft: string;
  year: number;
  /** Uma linha: o sistema/tema de manutenção do caso. */
  theme: string;
  imageUrl?: string;
  imageCaption?: string;
  /** Resumo de uma frase da lição de manutenção (cartão de referência no Training). */
  lessonSummary: string;
  /**
   * Slugs dos cursos Training onde este caso aparece como referência
   * (Charles, 19/dez/2026). Caso novo = só dados: ex. TWA 800 →
   * ['fts1'], Swissair 111 → ['newis1'], Roselawn → ['wops1'].
   */
  courseSlugs: string[];
  sections: CaseSection[];
  /** Fonte oficial do caso (relatório da investigação). */
  source: string;
  links: CaseLink[];
}

export const CASES: InvestigationCase[] = [
  {
    slug: 'aloha-243',
    title: 'Aloha Airlines Flight 243 — the lap joint that inspection missed',
    aircraft: 'Boeing 737-200',
    year: 1988,
    theme: 'Structures · pressurization fatigue · inspection programme design',
    lessonSummary:
      'Pressurized structure ages by cycles, not hours — an inspection programme keyed to the wrong clock misses multiple-site fatigue damage until the lap joint lets go.',
    courseSlugs: ['insp1', 'hf1'],
    imageUrl: '/editorial/aloha-243-fuselage-ntsb.jpg',
    imageCaption:
      'N73711 on the ground at Kahului after landing, 28 April 1988 — the separated upper fuselage section above the lap joint the investigation examined. Photo: National Transportation Safety Board. Public domain (U.S. federal government work), via Wikimedia Commons.',
    sections: [
      {
        heading: 'What happened',
        body: 'On 28 April 1988, a Boeing 737-200 (N73711) operating as Aloha Airlines Flight 243 from Hilo to Honolulu suffered an explosive decompression at 24,000 feet when a large section of the upper fuselage separated in flight. The crew landed the aircraft at Kahului, Maui. Of the 95 people on board, one crew member was lost and several occupants were injured. The aircraft had accumulated a very high number of flight cycles on short inter-island sectors — pressurization cycles, not flight hours, were its real age.',
      },
      {
        heading: 'What the investigation found',
        body: 'The NTSB found that the fuselage most probably failed at the lap joint along stringer S-10L. That joint, as built on early 737s, relied on a cold-bonded adhesive to carry pressurization loads across the skin overlap, with rivets as the secondary path. Production difficulties with the cold bond had produced joints of low and variable durability: disbonding, corrosion in the joint, and premature fatigue cracking around rivet holes. Numerous small fatigue cracks — multiple-site damage — linked up along the rivet line until the remaining structure could no longer carry the load, negating the fail-safe behaviour the design intended. The investigation also found that the operator\u2019s structural inspection programme was built around flight hours and a heavily segmented heavy-check cycle, so cycles accumulated faster than the inspections that were meant to catch this damage, and that an existing inspection directive did not cover all the lap joints the manufacturer\u2019s alert bulletin had proposed.',
      },
      {
        heading: 'The cause (official)',
        body: 'In the NTSB\u2019s determination (NTSB/AAR-89/03), the probable cause was the failure of the airline\u2019s maintenance programme to detect significant disbonding and fatigue damage, which led to the failure of the lap joint at S-10L and the separation of the fuselage upper lobe. Contributing factors named by the Board included supervision of the maintenance force, regulatory evaluation of the maintenance programme, the incomplete inspection directive, and the absence of complete terminating action after the early cold-bond production difficulties were known.',
      },
      {
        heading: 'The maintenance lesson',
        body: 'This case changed how the industry thinks about aging aircraft. Pressurized structure ages by cycles; an inspection programme keyed to the wrong clock will look in the right place at the wrong time. Multiple-site damage defeats fail-safe design quietly, because no single crack looks critical until they join. The response across the industry was systematic: aging-aircraft inspection programmes, supplemental structural inspections, lap-joint modification and terminating action, wider use of non-destructive testing (eddy current around fastener holes), and a harder look at how inspection work is packaged, supervised and actually seen — including the human factors of night inspections, segmented work packages, and production pressure. For the working mechanic the lesson is plain: know which clock your structure lives by, treat disbond and corrosion in a joint as a structural finding, and never let a segmented check mean nobody ever saw the whole aeroplane.',
      },
    ],
    source:
      'NTSB Aircraft Accident Report NTSB/AAR-89/03, Aloha Airlines Flight 243, Boeing 737-200, N73711, near Maui, Hawaii, 28 April 1988.',
    links: [
      {
        label: 'Aircraft Inspection One (Training)',
        href: '/app/training/insp1',
        why: 'Inspection programme design, structural inspection and NDT are the core of this case.',
      },
      {
        label: 'Human Factors One (Training)',
        href: '/app/training/hf1',
        why: 'Supervision, work packaging and production pressure were named contributing factors.',
      },
      {
        label: 'Boeing 737 in History of Aviation',
        href: '/app/history',
        why: 'The aircraft\u2019s story, from the 1967 short-haul workhorse to the best-selling airliner in history.',
      },
    ],
  },
];

export function getCase(slug: string): InvestigationCase | undefined {
  return CASES.find((c) => c.slug === slug);
}

/** Casos de referência de um curso Training (por slug do curso). */
export function casesForCourse(courseSlug: string): InvestigationCase[] {
  return CASES.filter((c) => c.courseSlugs.includes(courseSlug));
}
