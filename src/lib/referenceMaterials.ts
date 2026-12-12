/**
 * Materiais de referência consultados — bibliografia da casa
 * (Charles, 2026-12-12): «Na Aba Library & support listamos todos os
 * materiais consultados por nos e onde compra-los.»
 *
 * Cada entrada nasce das citações REAIS dos bancos (campo
 * `references[].doc` em data/**) ou das fontes documentadas da casa
 * (Apêndice B do TP 14038E para o banco E; desenho do EASA One para
 * os livros ATB por módulo). Nenhum título é inventado.
 *
 * Cada entrada liga UMA via legítima de aquisição: a fonte oficial
 * gratuita quando a obra é publicação oficial pública (FAA, TC,
 * ANAC, EASA/EUR-Lex, ONU, gov.br…), ou a editora/livraria quando é
 * um livro comercial — para o aluno comprar a SUA cópia original.
 * A casa cita os livros; nunca hospeda nem liga cópias deles.
 *
 * `supports` é texto de conteúdo factual (bancos/módulos + nº de
 * citações medidas em 2026-12-12), igual nas 4 línguas de interface
 * como os títulos das obras (língua original), no mesmo precedente
 * dos títulos dos documentos da Biblioteca. A cromagem (títulos de
 * secção/família, rótulos dos botões) vive no dicionário i18n.
 */

export type ReferenceMaterial = {
  id: string;
  title: string;
  byline: string;
  supports: string;
  url: string;
  kind: 'buy' | 'free';
};

import type { DictKey } from '@/lib/i18n';

export type ReferenceFamily = {
  id: string;
  titleKey: DictKey;
  items: ReferenceMaterial[];
};

const FAA_HANDBOOKS =
  'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation';
const ANAC_PORTAL = 'https://www.gov.br/anac/pt-br/assuntos/legislacao';
const ATB_EASA = 'https://www.actechbooks.com/0346-EASA-B.html';

export const REFERENCE_FAMILIES: ReferenceFamily[] = [
  {
    id: 'canada',
    titleKey: 'libRefFamCanada',
    items: [
      {
        id: 'tp14038e',
        title:
          'TP 14038E — Study and Reference Guide: Aircraft Maintenance Engineer Examinations',
        byline: 'Transport Canada',
        supports: 'M · E · S · REGS — topic map and Appendix B reference list (1,326 citations)',
        url: 'https://tc.canada.ca/sites/default/files/migrated/tp14038e.pdf',
        kind: 'free',
      },
      {
        id: 'cars',
        title:
          'Canadian Aviation Regulations (CARs) and Standards — incl. Standards 566, 571, 573 and 625',
        byline: 'Government of Canada — Justice Laws',
        supports: 'REGS · BREGS (211 citations) and airworthiness rules across M · E · S',
        url: 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-96-433/',
        kind: 'free',
      },
      {
        id: 'aeronautics-act',
        title: 'Aeronautics Act',
        byline: 'Government of Canada — Justice Laws',
        supports: 'REGS',
        url: 'https://laws-lois.justice.gc.ca/eng/acts/A-2/',
        kind: 'free',
      },
      {
        id: 'eismin',
        title:
          'Aircraft Electricity and Electronics — Thomas K. Eismin (bank cites the 5th edition; current edition: 7th)',
        byline: 'McGraw Hill',
        supports: 'E — 305 citations',
        url: 'https://www.mypilotstore.com/myPilotStore/sep/9634',
        kind: 'buy',
      },
      {
        id: 'henderson',
        title: 'Aircraft Instruments and Avionics for A&P Technicians (EA-AV) — Max F. Henderson',
        byline: 'Jeppesen',
        supports: 'E — 8 citations',
        url: 'https://www.pacificcoastavionics.com/collections/jeppesen/products/js312666',
        kind: 'buy',
      },
      {
        id: 'pallett-instruments',
        title: 'Aircraft Instruments and Integrated Systems — E. H. J. Pallett',
        byline: 'Pearson (Longman) — out of print; used copies at AbeBooks',
        supports: 'E — 2 citations',
        url: 'https://www.abebooks.co.uk/9780582086272/Aircraft-Instruments-Integrated-Systems-Pallett-0582086272/plp',
        kind: 'buy',
      },
      {
        id: 'pallett-afc',
        title: 'Automatic Flight Control (4th edition) — E. H. J. Pallett & Shawn Coyle',
        byline: 'Wiley',
        supports: 'E — 7 citations',
        url: 'https://www.wiley.com/en-us/Automatic+Flight+Control%2C+4th+Edition-p-9780632034956',
        kind: 'buy',
      },
      {
        id: 'civil-avionics-systems',
        title: 'Civil Avionics Systems (2nd edition) — Ian Moir, Allan Seabridge & Malcolm Jukes',
        byline: 'Wiley',
        supports: 'E — 13 citations',
        url: 'https://www.wiley.com/en-us/Civil+Avionics+Systems%2C+2nd+Edition-p-9781118341803',
        kind: 'buy',
      },
      {
        id: 'digital-avionics-handbook',
        title: 'Digital Avionics Handbook (3rd edition) — Cary Spitzer (ed.)',
        byline: 'CRC Press / Routledge',
        supports: 'E — 11 citations',
        url: 'https://www.routledge.com/Digital-Avionics-Handbook/Spitzer/p/book/9781439868614',
        kind: 'buy',
      },
      {
        id: 'icao-9718',
        title:
          'Doc 9718, Vol. II — Handbook on Radio Frequency Spectrum Requirements for Civil Aviation',
        byline: 'ICAO',
        supports: 'E — 1 citation',
        url: 'https://store.icao.int/en/shop-by-areas/capacity-and-efficiency/air-navigation-plans-and-services',
        kind: 'buy',
      },
      {
        id: 'mil-std-1553b',
        title:
          'MIL-STD-1553B — Aircraft Internal Time-Division Command/Response Multiplex Data Bus',
        byline: 'U.S. Department of Defense — ASSIST Quick Search',
        supports: 'E — 1 citation',
        url: 'https://quicksearch.dla.mil',
        kind: 'free',
      },
      {
        id: 'jeppesen-helicopter',
        title: 'Helicopter Maintenance — Joseph Schafer',
        byline: 'Jeppesen — out of print; used copies at Better World Books',
        supports: 'M — 20 citations',
        url: 'https://www.betterworldbooks.com/product/detail/9780891002819',
        kind: 'buy',
      },
    ],
  },
  {
    id: 'faa',
    titleKey: 'libRefFamFaa',
    items: [
      {
        id: 'faa-8083-30b',
        title: 'FAA-H-8083-30B — Aviation Maintenance Technician Handbook: General',
        byline: 'FAA',
        supports: 'FAA General (445 citations) · also M · E · ANAC Básico · Human Factors One',
        url: FAA_HANDBOOKS,
        kind: 'free',
      },
      {
        id: 'faa-8083-31b',
        title: 'FAA-H-8083-31B — Aviation Maintenance Technician Handbook: Airframe (Vols. 1–2)',
        byline: 'FAA',
        supports: 'FAA Airframe (553 citations) · also E · M · S · ANAC Célula',
        url: FAA_HANDBOOKS,
        kind: 'free',
      },
      {
        id: 'faa-8083-32b',
        title: 'FAA-H-8083-32B — Aviation Maintenance Technician Handbook: Powerplant (Vols. 1–2)',
        byline: 'FAA',
        supports: 'FAA Powerplant (500 citations) · also E · M · S',
        url: FAA_HANDBOOKS,
        kind: 'free',
      },
      {
        id: 'faa-8083-6',
        title: 'FAA-H-8083-6 — Advanced Avionics Handbook',
        byline: 'FAA',
        supports: 'E — 17 citations',
        url: FAA_HANDBOOKS,
        kind: 'free',
      },
      {
        id: 'ac-4313-1b',
        title:
          'AC 43.13-1B — Acceptable Methods, Techniques, and Practices: Aircraft Inspection and Repair',
        byline: 'FAA',
        supports: 'S (315 citations) · M · E · ANAC',
        url: 'https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_43.13-1B_w-chg1.pdf',
        kind: 'free',
      },
      {
        id: 'faa-acs',
        title: 'FAA-S-ACS-1 — Aviation Mechanic Airman Certification Standards',
        byline: 'FAA',
        supports: 'FAA General — 102 citations',
        url: 'https://www.faa.gov/training_testing/testing/acs',
        kind: 'free',
      },
      {
        id: 'cfr14',
        title: 'Title 14, Code of Federal Regulations — Parts 21, 39, 43, 65 and 91',
        byline: 'eCFR — U.S. Government',
        supports: 'FAA General · Airframe · Powerplant (93 citations)',
        url: 'https://www.ecfr.gov/current/title-14',
        kind: 'free',
      },
      {
        id: 'faa-tcds',
        title: 'Type Certificate Data Sheets (TCDS)',
        byline: 'FAA — Dynamic Regulatory System',
        supports: 'FAA General — 2 citations',
        url: 'https://drs.faa.gov',
        kind: 'free',
      },
    ],
  },
  {
    id: 'anac',
    titleKey: 'libRefFamAnac',
    items: [
      {
        id: 'is-141-007',
        title:
          'IS nº 141-007 — Programas de Instrução e Manual de Instruções e Procedimentos (programa oficial do curso de MMA)',
        byline: 'ANAC — Agência Nacional de Aviação Civil',
        supports: 'ANAC Básico · Célula · GMP · Aviônica — 1,829 citations',
        url: ANAC_PORTAL,
        kind: 'free',
      },
      {
        id: 'is-00-003',
        title: 'IS nº 00-003 — Exames teóricos da ANAC',
        byline: 'ANAC — Agência Nacional de Aviação Civil',
        supports: 'ANAC Básico · Aviônica — 2 citations',
        url: ANAC_PORTAL,
        kind: 'free',
      },
      {
        id: 'rbac',
        title:
          'RBAC — Regulamentos Brasileiros da Aviação Civil (nº 25, 43, 65, 91 e 145)',
        byline: 'ANAC — Agência Nacional de Aviação Civil',
        supports: 'ANAC Básico · Célula · GMP · Aviônica — 124 citations',
        url: ANAC_PORTAL,
        kind: 'free',
      },
      {
        id: 'manual-basico-anac',
        title: 'Manual de Conhecimentos Básicos — módulo básico do MMA',
        byline: 'ANAC — Agência Nacional de Aviação Civil',
        supports: 'ANAC Básico — 100 citations',
        url: ANAC_PORTAL,
        kind: 'free',
      },
    ],
  },
  {
    id: 'easa',
    titleKey: 'libRefFamEasa',
    items: [
      {
        id: 'ear-1321',
        title:
          'Easy Access Rules for Continuing Airworthiness — Regulation (EU) No 1321/2014 (Part-66, Part-145, Part-M, Part-ML, Part-CAMO, Part-CAO) and its AMC/GM',
        byline: 'EASA',
        supports: 'EASA Modules 1–17 syllabus anchor · Module 9 · Module 10 (940 citations)',
        url: 'https://www.easa.europa.eu/en/document-library/easy-access-rules/easy-access-rules-continuing-airworthiness-regulation-eu-no',
        kind: 'free',
      },
      {
        id: 'eu-2018-1139',
        title: 'Regulation (EU) 2018/1139 — Basic Regulation',
        byline: 'EUR-Lex',
        supports: 'EASA Module 10 — 14 citations',
        url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32018R1139',
        kind: 'free',
      },
      {
        id: 'eu-748-2012',
        title: 'Regulation (EU) No 748/2012 — Part-21 (initial airworthiness)',
        byline: 'EUR-Lex',
        supports: 'EASA Module 10 — 18 citations',
        url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32012R0748',
        kind: 'free',
      },
      {
        id: 'eu-965-2012',
        title: 'Regulation (EU) No 965/2012 — Air Operations',
        byline: 'EUR-Lex',
        supports: 'EASA Module 10 — 18 citations',
        url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32012R0965',
        kind: 'free',
      },
      {
        id: 'eu-1178-2011',
        title: 'Regulation (EU) No 1178/2011 — Aircrew (Part-FCL)',
        byline: 'EUR-Lex',
        supports: 'EASA Module 10 — 2 citations',
        url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32011R1178',
        kind: 'free',
      },
      {
        id: 'eu-376-2014',
        title: 'Regulation (EU) No 376/2014 — Occurrence reporting',
        byline: 'EUR-Lex',
        supports: 'EASA Module 10 — 4 citations',
        url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32014R0376',
        kind: 'free',
      },
      {
        id: 'eu-2023-203',
        title: 'Regulation (EU) 2023/203 — Part-IS (information security)',
        byline: 'EUR-Lex',
        supports: 'EASA Module 10 — 5 citations',
        url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32023R0203',
        kind: 'free',
      },
      {
        id: 'eu-us-basa-mag',
        title: 'EU–US Bilateral Aviation Safety Agreement (BASA) — Maintenance Annex Guidance (MAG)',
        byline: 'EASA — Bilateral agreements',
        supports: 'EASA Module 10 — 5 citations',
        url: 'https://www.easa.europa.eu/en/document-library/bilateral-agreements/eu-usa',
        kind: 'free',
      },
      ...(
        [
          ['m1', 'Module 1 — Mathematics'],
          ['m2', 'Module 2 — Physics'],
          ['m3', 'Module 3 — Electrical Fundamentals'],
          ['m4', 'Module 4 — Electronic Fundamentals (B1 and B2 editions)'],
          ['m5', 'Module 5 — Digital Techniques / Electronic Instrument Systems (B1 and B2 editions)'],
          ['m6', 'Module 6 — Materials and Hardware'],
          ['m7', 'Module 7A — Maintenance Practices'],
          ['m8', 'Module 8 — Basic Aerodynamics'],
          ['m9', 'Module 9 — Human Factors'],
          ['m10', 'Module 10 — Aviation Legislation'],
          ['m11', 'Module 11A — Aeroplane Aerodynamics, Structures and Systems'],
          ['m12', 'Module 12 — Helicopter Aerodynamics, Structures and Systems'],
          ['m13', 'Module 13 — Aircraft Aerodynamics, Structures and Systems'],
          ['m14', 'Module 14 — Propulsion'],
          ['m15', 'Module 15 — Gas Turbine Engine'],
          ['m16', 'Module 16 — Piston Engine'],
          ['m17', 'Module 17 — Propeller'],
        ] as const
      ).map(([id, mod]) => ({
        id: `atb-${id}`,
        title: `EASA Part-66 ${mod}`,
        byline: 'Aircraft Technical Book Company (ATB)',
        supports: `EASA ${mod.split(' — ')[0]} — reference work for the module`,
        url: ATB_EASA,
        kind: 'buy' as const,
      })),
    ],
  },
  {
    id: 'training',
    titleKey: 'libRefFamTraining',
    items: [
      {
        id: 'un-ghs',
        title:
          'Globally Harmonized System of Classification and Labelling of Chemicals (GHS — “Purple Book”)',
        byline: 'United Nations — UNECE',
        supports: 'Chemical Safety One — 74 citations',
        url: 'https://unece.org/transport/dangerous-goods/ghs-rev10-2023',
        kind: 'free',
      },
      {
        id: 'un-model-regs',
        title:
          'Recommendations on the Transport of Dangerous Goods — Model Regulations (“Orange Book”)',
        byline: 'United Nations',
        supports: 'Dangerous Goods One — 39 citations',
        url: 'https://digitallibrary.un.org/record/4066022',
        kind: 'free',
      },
      {
        id: 'osha-hazcom',
        title:
          'Hazard Communication Standard — 29 CFR 1910.1200 (and Respiratory Protection, 29 CFR 1910.134)',
        byline: 'OSHA — U.S. Department of Labor',
        supports: 'Chemical Safety One — 49 citations',
        url: 'https://www.osha.gov/hazcom',
        kind: 'free',
      },
      {
        id: 'cfr49',
        title: 'Title 49, Code of Federal Regulations — Hazardous Materials Regulations',
        byline: 'eCFR — U.S. Government (PHMSA)',
        supports: 'Dangerous Goods One — 45 citations',
        url: 'https://www.ecfr.gov/current/title-49',
        kind: 'free',
      },
      {
        id: 'erg',
        title: 'Emergency Response Guidebook (ERG)',
        byline: 'PHMSA — U.S. Department of Transportation',
        supports: 'Dangerous Goods One — 13 citations',
        url: 'https://www.phmsa.dot.gov/hazmat/erg/emergency-response-guidebook-erg',
        kind: 'free',
      },
      {
        id: 'tdg-canada',
        title: 'Transportation of Dangerous Goods Regulations (and the TDG Act)',
        byline: 'Government of Canada — Justice Laws',
        supports: 'Dangerous Goods One — 33 citations',
        url: 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2001-286/',
        kind: 'free',
      },
      {
        id: 'whmis',
        title: 'WHMIS — worker education material; Hazardous Products Regulations',
        byline: 'CCOHS · Health Canada',
        supports: 'Chemical Safety One — 67 citations',
        url: 'https://www.ccohs.ca/topics/hazards/chemical/whmis/',
        kind: 'free',
      },
      {
        id: 'rbac-175',
        title: 'RBAC nº 175 — Transporte de Artigos Perigosos em Aeronaves Civis',
        byline: 'ANAC — Agência Nacional de Aviação Civil',
        supports: 'Dangerous Goods One — 24 citations',
        url: ANAC_PORTAL,
        kind: 'free',
      },
      {
        id: 'nr-26',
        title: 'NR-26 — Segurança e Saúde no Trabalho: produtos químicos e sinalização de segurança',
        byline: 'Ministério do Trabalho e Emprego — gov.br',
        supports: 'Chemical Safety One — 9 citations',
        url: 'https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/norma-regulamentadora-no-26-nr-26',
        kind: 'free',
      },
      {
        id: 'nbr-14725',
        title:
          'ABNT NBR 14725 — Produtos químicos: GHS, classificação, FDS e rotulagem',
        byline: 'ABNT — Associação Brasileira de Normas Técnicas (ABNT Catálogo)',
        supports: 'Chemical Safety One — 1 citation',
        url: 'https://www.abntcatalogo.com.br',
        kind: 'buy',
      },
      {
        id: 'cap-716',
        title: 'CAP 716 — Aviation Maintenance Human Factors (Part-145 guidance)',
        byline: 'UK Civil Aviation Authority',
        supports: 'Human Factors One — 1 citation',
        url: 'https://www.caa.co.uk/our-work/publications/documents/content/cap-716/',
        kind: 'free',
      },
      {
        id: 'ac-120-72',
        title: 'AC 120-72 — Maintenance Human Factors Training',
        byline: 'FAA — Advisory Circulars',
        supports: 'Human Factors One — 3 citations',
        url: 'https://www.faa.gov/regulations_policies/advisory_circulars',
        kind: 'free',
      },
    ],
  },
];
