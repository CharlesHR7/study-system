// src/lib/fam/courseCompliance.ts
//
// Registo de conformidade dos cursos — Fase 1 do enquadramento FAA
// (decisão do proprietário, 16/dez/2026 20:53 CST). Guarda, por
// curso, os dados que o certificado de conclusão imprime e que um
// futuro processo de aceitação (FAAST / Form 8610-6) vai consumir:
// número de identificação do curso, horas de instrução DECLARADAS e
// a descrição do conteúdo.
//
// HONESTIDADE DAS HORAS: os valores são as estimativas MEDIDAS do
// parecer de 16/dez/2026 (auditoria/parecer-criterios-faa-training-
// 2026-12-16.md §1): leitura técnica a 150 palavras/min sobre o
// texto real das lições + 117 questões a ~1 min + Prova Final de 40
// questões a 75 s/questão. NÃO são inflacionados para tocar nas 8 h
// da rota IA — à data do parecer só o insp1, depois da reconstrução
// ao nível de referência (v2, 51 lições/153 questões), media acima
// das 8 h (8,1 h); com a camada de revisão de 16/dez/2026 (v3,
// 60 lições/180 questões) mede 9,4 h. Os restantes ficam abaixo, e
// declarar horas sem lastro medido é exactamente o que não se faz.
// Só entram neste registo os cursos com horas medidas; os restantes
// ganham registo de conclusão no servidor na mesma, mas o
// certificado só nasce quando houver horas declaradas com base.
//
// FRONTEIRA: nada neste registo é uma alegação pública. O certificado
// diz "certificate of completion" de um curso de estudo da casa —
// nunca certificação, licença ou crédito regulamentar (a mesma
// fronteira das medalhas K-17).

export type CourseCompliance = {
  /** Número de identificação do curso (esquema estável H101-<SLUG>-v<N>). */
  courseIdNumber: string;
  /** Versão do curso a que o número se refere. */
  version: number;
  /** Horas de instrução declaradas (estimativa medida, ver cabeçalho). */
  declaredHours: number;
  /** Base da estimativa, impressa no processo interno (não no rosto). */
  hoursBasis: string;
  /** Descrição do conteúdo (inglês — é o texto do certificado). */
  syllabusSummary: string;
  /** Local de instrução declarado. */
  location: 'Online';
};

/** Instrutor de registo dos cursos da casa (proprietário, AME M2). */
export const INSTRUCTOR_OF_RECORD = {
  name: 'Charles Harrison Rocha',
  credential: 'Licensed Aircraft Maintenance Engineer (AME), M2',
  title: 'Instructor of Record',
} as const;

const HOURS_BASIS =
  'Measured estimate (16 Dec 2026 audit): technical reading at 150 words/min over the actual lesson text + 117 lesson/module questions at ~1 min each + the 40-question Final Test at 75 s/question.';

export const COURSE_COMPLIANCE: Record<string, CourseCompliance> = {
  hf1: {
    courseIdNumber: 'H101-HF1-v1',
    version: 1,
    declaredHours: 4.9,
    hoursBasis: HOURS_BASIS,
    syllabusSummary:
      'Maintenance human factors: how errors happen; organising the work and investigating the event; the Dirty Dozen I–III (communication, complacency, knowledge, distraction, teamwork, fatigue, resources, pressure, assertiveness, stress, awareness, norms); maintenance resource management (MRM) in practice; case capstone. Built on FAA-H-8083-30B Chapter 14 and FAA AC 120-72.',
    location: 'Online',
  },
  dgr1: {
    courseIdNumber: 'H101-DGR1-v1',
    version: 1,
    declaredHours: 5.5,
    hoursBasis: HOURS_BASIS,
    syllabusSummary:
      'Dangerous goods awareness for air transport: the classification system; labels, marks and placards; packing and segregation; documentation and people; hidden, forbidden and everyday dangerous goods; emergencies; your region, your law.',
    location: 'Online',
  },
  cs1: {
    courseIdNumber: 'H101-CS1-v1',
    version: 1,
    declaredHours: 5.6,
    hoursBasis: HOURS_BASIS,
    syllabusSummary:
      'Chemical safety in the hangar: the GHS language (classes and categories); pictograms, labels and signal words; reading the safety data sheet; the hangar shelf; protecting the person; storage, incompatibility and spills; jurisdiction and the employer’s duty.',
    location: 'Online',
  },
  insp1: {
    courseIdNumber: 'H101-INSP1-v3',
    version: 3,
    declaredHours: 9.4,
    hoursBasis:
      'Measured estimate (16 Dec 2026, reference-level rebuild + review layer): technical reading at 150 words/min over the actual lesson text (49,656 words by wc; ~50,600 by the audit counting convention) + 180 lesson/module questions at ~1 min each + the 40-question Final Test at 75 s/question = 561–567 min.',
    syllabusSummary:
      'Aircraft inspection: why we inspect; inspection types — the line (transit, daily, weekly, phase and heavy checks) and the MSG-3 grammar (GVI, DET, SDI, zonal, structural, CPCP, EWIS and fuel-tank safety); nondestructive testing (surface and volumetric methods, borescope); how to look (light, mirrors, reading the dirt, measuring the finding, the other senses); where to look (gear, engines, flight controls, structure, corrosion and its control programme); raising the snag and inspecting the records; the decision — including abnormal-event inspections and inspecting repairs and alterations; capstone — receiving the aircraft. Each module closes with a Key Points review lesson, and a dedicated Final Review lesson recaps the whole course — decision rules, anchors and typical traps — before the Final Test.',
    location: 'Online',
  },
};

export function courseCompliance(slug: string | null | undefined): CourseCompliance | null {
  if (!slug) return null;
  return COURSE_COMPLIANCE[slug] ?? null;
}
