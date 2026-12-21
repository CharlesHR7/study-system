// src/lib/studySheets/data.server.ts
//
// SERVER-ONLY: o CORPO completo das 79 Study Sheets (caso, nota,
// diagrama, pegadinhas, fixação COM respostas, cartões SRS e o
// resumão legado verbatim) — sheets.json tem 3,4 MB de conteúdo pago.
//
// Auditoria de acessos (21/dez/2026, pergunta do dono: "tem como
// acessar algumas coisas sem ter pago?"): tinha. data.ts importava
// sheets.json e era importado por componentes de CLIENTE
// (StudySheetsHero, volumes→HouseEntry…), por isso o webpack metia o
// conteúdo integral das folhas pagas num chunk estático público —
// qualquer pessoa, sem conta, descarregava o ficheiro JS da página
// /study-sheets e extraía o produto. A separação é esta:
//   - data.ts        → metadados leves (sheets-meta.json, 32 KB:
//                      id/título/hook/arte/contagens) + regras de
//                      licenças/packs/amostra. Seguro no cliente.
//   - data.server.ts → este ficheiro. `import 'server-only'` faz o
//                      build FALHAR se algum componente de cliente o
//                      importar — a porta fica fechada por construção.
// As páginas de servidor buscam a folha aqui e só a entregam depois
// da porta de entitlement (hasStudySheetAccess) ou para as folhas
// da amostra grátis.

import 'server-only';

import rawSheets from './sheets.json';
import { sheetLicences, type SheetLicence, type StudySheet } from './data';

export const STUDY_SHEETS = rawSheets as unknown as StudySheet[];

const BY_ID = new Map<string, StudySheet>(STUDY_SHEETS.map((s) => [s.id, s]));

export function getStudySheet(id: string): StudySheet | undefined {
  return BY_ID.get(id);
}

/** Folhas completas de uma licença (packs): tronco comum + agência. */
export function sheetsForLicence(licence: SheetLicence): StudySheet[] {
  return STUDY_SHEETS.filter((s) => sheetLicences(s.id).includes(licence));
}
