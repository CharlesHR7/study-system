// src/lib/studySheets/volumes.ts
//
// O caminho das casas (20/dez/2026, padrão aprovado pelo Charles no
// mock de 12 secções): cada licença é uma CASA; dentro da casa, as
// folhas organizam-se por VOLUMES. Na casa FAA, um volume por
// handbook oficial (8083-30B General · 31B Airframe · 32B
// Powerplant) mais o volume de regulação/mapas da agência; nas
// outras casas, os mesmos volumes do tronco (práticas padrão,
// célula, motopropulsor, aviônicos) com os nomes da agência e o
// volume de regulação próprio. Nenhuma folha fica fora de um
// volume: os totais por casa batem com os packs (AME 56 · FAA 58 ·
// ANAC 53 · EASA 50 — 79 folhas únicas, o tronco conta em todas).
//
// Os grupos vêm do índice Compass (group: general · airframe ·
// powerplant · avionics · regulation · maps · extensions) e a
// ordem das folhas é a ordem do registo — nada é inventado.

import { COMPASS_SHEETS } from '@/lib/compassSheetsIndex';
import {
  STUDY_SHEET_META,
  sheetsMetaForLicence,
  type SheetLicence,
  type StudySheetMetaLight,
} from './data';

export type SheetVolumeSection = {
  id: string;
  title: { en: string; pt: string };
  sheetIds: string[];
};

export type SheetVolume = {
  id: string;
  licence: SheetLicence;
  /** Programa/fonte do volume (código do handbook ou da agência). */
  programme: string;
  title: { en: string; pt: string };
  blurb: { en: string; pt: string };
  sections: SheetVolumeSection[];
  sheetIds: string[];
};

const GROUP_OF = new Map<string, string>(COMPASS_SHEETS.map((m) => [m.id, m.group]));
const AGENCY_OF = new Map<string, string>(COMPASS_SHEETS.map((m) => [m.id, m.agency]));

function idsWhere(pred: (s: StudySheetMetaLight) => boolean): string[] {
  return STUDY_SHEET_META.filter(pred).map((s) => s.id);
}

const trunk = (group: string) => idsWhere((s) => GROUP_OF.get(s.id) === group);
const agencySheets = (licence: SheetLicence, group: string) =>
  idsWhere(
    (s) =>
      GROUP_OF.get(s.id) === group &&
      (AGENCY_OF.get(s.id) ?? '').toLowerCase() === licenceAgencyCode(licence),
  );

function licenceAgencyCode(licence: SheetLicence): string {
  return licence === 'ame' ? 'tc' : licence;
}

function regVolume(licence: SheetLicence, programme: string, title: { en: string; pt: string }): SheetVolume {
  const reg = agencySheets(licence, 'regulation');
  const maps = agencySheets(licence, 'maps');
  const ext = agencySheets(licence, 'extensions');
  const sections: SheetVolumeSection[] = [
    { id: 'regulation', title: { en: 'Regulation', pt: 'Regulação' }, sheetIds: reg },
    ...(maps.length
      ? [{ id: 'maps', title: { en: 'Maps & crosswalks', pt: 'Mapas e cruzamentos' }, sheetIds: maps }]
      : []),
    ...(ext.length
      ? [{ id: 'extensions', title: { en: 'Extensions', pt: 'Extensões' }, sheetIds: ext }]
      : []),
  ].filter((s) => s.sheetIds.length > 0);
  return {
    id: 'regulation',
    licence,
    programme,
    title,
    blurb: {
      en: 'The rules of this licence, sheet by sheet — regulation first, then the maps and extensions of the house.',
      pt: 'As regras desta licença, folha a folha — primeiro a regulação, depois os mapas e as extensões da casa.',
    },
    sections,
    sheetIds: sections.flatMap((s) => s.sheetIds),
  };
}

function trunkVolume(
  licence: SheetLicence,
  id: string,
  programme: string,
  title: { en: string; pt: string },
  blurb: { en: string; pt: string },
  groups: { group: string; title: { en: string; pt: string } }[],
): SheetVolume {
  const sections = groups
    .map((g) => ({
      id: g.group,
      title: g.title,
      sheetIds: trunk(g.group).filter((sid) =>
        sheetsMetaForLicence(licence).some((s) => s.id === sid),
      ),
    }))
    .filter((s) => s.sheetIds.length > 0);
  return { id, licence, programme, title, blurb, sections, sheetIds: sections.flatMap((s) => s.sheetIds) };
}

const SP = { en: 'Standard practices', pt: 'Práticas padrão' };
const AF = { en: 'Airframe', pt: 'Célula' };
const PP = { en: 'Powerplant', pt: 'Motopropulsor' };
const AV = { en: 'Avionics', pt: 'Aviônicos' };

export const SHEET_VOLUMES: Record<SheetLicence, SheetVolume[]> = {
  faa: [
    trunkVolume(
      'faa',
      'general',
      'FAA-H-8083-30B',
      { en: 'General', pt: 'General' },
      {
        en: 'The basics of everything: maths, physics, electricity, drawings and standard practice — Vol. 30B of the FAA handbooks.',
        pt: 'A base de tudo: matemática, física, eletricidade, desenhos e práticas padrão — o volume 30B dos handbooks da FAA.',
      },
      [{ group: 'general', title: SP }],
    ),
    trunkVolume(
      'faa',
      'airframe',
      'FAA-H-8083-31B',
      { en: 'Airframe', pt: 'Airframe' },
      {
        en: 'Structures, systems and avionics — everything that is not the engine, in Vols. 1–2 of handbook 31B.',
        pt: 'Estruturas, sistemas e aviônicos — tudo o que não é motor, nos vols. 1–2 do handbook 31B.',
      },
      [
        { group: 'airframe', title: AF },
        { group: 'avionics', title: AV },
      ],
    ),
    trunkVolume(
      'faa',
      'powerplant',
      'FAA-H-8083-32B',
      { en: 'Powerplant', pt: 'Powerplant' },
      {
        en: 'Reciprocating and turbine engines, from the cycle to the inspection — Vols. 1–2 of handbook 32B.',
        pt: 'Motores alternativos e a turbina, do ciclo à inspeção — vols. 1–2 do handbook 32B.',
      },
      [{ group: 'powerplant', title: PP }],
    ),
    regVolume('faa', 'FAA · FAR & ACS', { en: 'Regulation & maps', pt: 'Regulação e mapas' }),
  ],
  ame: [
    trunkVolume(
      'ame',
      'standard-practice',
      'AME · Standard Practice',
      { en: 'Standard Practice', pt: 'Práticas Padrão' },
      {
        en: 'The common core of the Canadian AME: standard practices, hardware, weight and balance, electricity.',
        pt: 'O tronco comum do AME canadense: práticas padrão, hardware, peso e balanceamento, eletricidade.',
      },
      [{ group: 'general', title: SP }],
    ),
    trunkVolume('ame', 'airframe', 'AME · Airframe', { en: 'Airframe', pt: 'Célula' }, {
      en: 'Structures and systems of the airframe, sheet by sheet.',
      pt: 'Estruturas e sistemas da célula, folha a folha.',
    }, [{ group: 'airframe', title: AF }]),
    trunkVolume('ame', 'powerplant', 'AME · Powerplant', { en: 'Powerplant', pt: 'Motopropulsor' }, {
      en: 'Reciprocating and turbine engines, sheet by sheet.',
      pt: 'Motores alternativos e a turbina, folha a folha.',
    }, [{ group: 'powerplant', title: PP }]),
    trunkVolume('ame', 'avionics', 'AME · Avionics', { en: 'Avionics', pt: 'Aviônicos' }, {
      en: 'Avionics and electrical systems, sheet by sheet.',
      pt: 'Aviônicos e sistemas elétricos, folha a folha.',
    }, [{ group: 'avionics', title: AV }]),
    regVolume('ame', 'Transport Canada · CARs', { en: 'Regulation — CARs', pt: 'Regulação — CARs' }),
  ],
  anac: [
    trunkVolume('anac', 'basico', 'ANAC · MMA Básico', { en: 'Basic', pt: 'Básico' }, {
      en: 'The basic module of the MMA: standard practices and the fundamentals of everything else.',
      pt: 'O módulo básico do MMA: práticas padrão e os fundamentos de todo o resto.',
    }, [{ group: 'general', title: SP }]),
    trunkVolume('anac', 'celula', 'ANAC · MMA Célula', { en: 'Airframe', pt: 'Célula' }, {
      en: 'The airframe module of the MMA, sheet by sheet.',
      pt: 'O módulo de célula do MMA, folha a folha.',
    }, [{ group: 'airframe', title: AF }]),
    trunkVolume('anac', 'gmp', 'ANAC · MMA GMP', { en: 'Powerplant (GMP)', pt: 'Motopropulsor (GMP)' }, {
      en: 'The powerplant module of the MMA, sheet by sheet.',
      pt: 'O módulo de motopropulsor do MMA, folha a folha.',
    }, [{ group: 'powerplant', title: PP }]),
    trunkVolume('anac', 'avionicos', 'ANAC · MMA Aviônicos', { en: 'Avionics', pt: 'Aviônicos' }, {
      en: 'The avionics module of the MMA, sheet by sheet.',
      pt: 'O módulo de aviônicos do MMA, folha a folha.',
    }, [{ group: 'avionics', title: AV }]),
    regVolume('anac', 'ANAC · RBAC', { en: 'Regulation', pt: 'Regulação' }),
  ],
  easa: [
    trunkVolume('easa', 'standard-practices', 'EASA · Part-66', { en: 'Standard Practices', pt: 'Práticas Padrão' }, {
      en: 'The common core read against Part-66: standard practices and fundamentals.',
      pt: 'O tronco comum lido contra o Part-66: práticas padrão e fundamentos.',
    }, [{ group: 'general', title: SP }]),
    trunkVolume('easa', 'airframe', 'EASA · Part-66', { en: 'Airframe', pt: 'Célula' }, {
      en: 'Airframe structures and systems, sheet by sheet.',
      pt: 'Estruturas e sistemas da célula, folha a folha.',
    }, [{ group: 'airframe', title: AF }]),
    trunkVolume('easa', 'powerplant', 'EASA · Part-66', { en: 'Powerplant', pt: 'Motopropulsor' }, {
      en: 'Reciprocating and turbine engines, sheet by sheet.',
      pt: 'Motores alternativos e a turbina, folha a folha.',
    }, [{ group: 'powerplant', title: PP }]),
    trunkVolume('easa', 'avionics', 'EASA · Part-66', { en: 'Avionics', pt: 'Aviônicos' }, {
      en: 'Avionics and electrical systems, sheet by sheet.',
      pt: 'Aviônicos e sistemas elétricos, folha a folha.',
    }, [{ group: 'avionics', title: AV }]),
    regVolume('easa', 'EASA · Part-66', { en: 'Regulation — Part-66', pt: 'Regulação — Part-66' }),
  ],
};

export function volumesForLicence(licence: SheetLicence): SheetVolume[] {
  return SHEET_VOLUMES[licence];
}

export function getVolume(licence: SheetLicence, volumeId: string): SheetVolume | undefined {
  return SHEET_VOLUMES[licence].find((v) => v.id === volumeId);
}

/** O volume de uma folha dentro de uma casa (a primeira casa é a primária). */
export function volumeOfSheet(licence: SheetLicence, sheetId: string): SheetVolume | undefined {
  return SHEET_VOLUMES[licence].find((v) => v.sheetIds.includes(sheetId));
}

export function volumeBankTotal(volume: SheetVolume): number {
  const byId = new Map(STUDY_SHEET_META.map((s) => [s.id, s]));
  return volume.sheetIds.reduce((acc, id) => acc + (byId.get(id)?.bankTotal ?? 0), 0);
}

/**
 * Corte do exame simulado das folhas, por casa. FAA 70% e ANAC
 * nota 7 são os cortes oficiais dos exames escritos; EASA 75% é o
 * corte oficial Part-66. Para AME/TC a casa não publica um corte
 * oficial único — o simulado usa 70% como META DE TREINO da casa,
 * rotulada como tal na tela, nunca como regra oficial.
 */
export const EXAM_CUT: Record<SheetLicence, { pct: number; official: boolean }> = {
  faa: { pct: 70, official: true },
  anac: { pct: 70, official: true },
  easa: { pct: 75, official: true },
  ame: { pct: 70, official: false },
};

/** Casa (licença) — metadados de entrada, na ordem do mock §1. */
export const HOUSES: {
  licence: SheetLicence;
  code: string;
  name: { en: string; pt: string };
  sub: { en: string; pt: string };
  blurb: { en: string; pt: string };
}[] = [
  {
    licence: 'faa',
    code: 'FAA',
    name: { en: 'FAA A&P', pt: 'FAA A&P' },
    sub: { en: 'A&P · United States', pt: 'A&P · Estados Unidos' },
    blurb: {
      en: 'General, Airframe and Powerplant — one volume per official FAA-H-8083 handbook, plus the regulation volume.',
      pt: 'General, Airframe e Powerplant — um volume por handbook oficial FAA-H-8083, mais o volume de regulação.',
    },
  },
  {
    licence: 'easa',
    code: 'EASA',
    name: { en: 'EASA Part-66', pt: 'EASA Part-66' },
    sub: { en: 'Part-66 · Europe', pt: 'Part-66 · Europa' },
    blurb: {
      en: 'The common core read against the Part-66 modules, for categories A, B1, B2 and B3.',
      pt: 'O tronco comum lido contra os módulos do Part-66, para as categorias A, B1, B2 e B3.',
    },
  },
  {
    licence: 'anac',
    code: 'ANAC',
    name: { en: 'ANAC MMA', pt: 'ANAC MMA' },
    sub: { en: 'MMA · Brazil', pt: 'MMA · Brasil' },
    blurb: {
      en: 'Basic, Airframe, Powerplant and Avionics — the path of the Brazilian aircraft maintenance mechanic.',
      pt: 'Básico, Célula, Motopropulsor e Aviônicos — o caminho do mecânico de manutenção aeronáutica.',
    },
  },
  {
    licence: 'ame',
    code: 'TC',
    name: { en: 'AME — Transport Canada', pt: 'AME — Transport Canada' },
    sub: { en: 'AME · Transport Canada', pt: 'AME · Transport Canada' },
    blurb: {
      en: 'Standard Practice, the systems and the CARs — in the shape of the Transport Canada exams.',
      pt: 'Standard Practice, os sistemas e os CARs — no formato dos exames da Transport Canada.',
    },
  },
];
