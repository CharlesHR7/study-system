import { prisma } from '@/lib/prisma';
import { getSessionUser } from '@/lib/serverAuth';
import { effectiveEntitlement } from '@/lib/planEntitlements';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { getReviewerGrantScope } from '@/lib/grants';
import {
  SHEET_FAMILY_LICENCES,
  SHEET_PACK_PRODUCT,
  sheetLicences,
  STUDY_SHEET_META,
  type SheetLicence,
} from '@/lib/studySheets/data';
import { MODULE_SHEETS } from '@/lib/studySheets/moduleSheets';
import { sheetOpensFor } from '@/lib/studySheets/sheetGate';

// Study Sheets — régua do dono, 21/dez/2026 (decisões 02:15–02:18):
//
// 1. "Damos o curso a quem paga o banco": o passe de uma licença
//    inclui as Study Sheets DESSA licença — granularidade por licença
//    (M abre as folhas ligadas aos módulos M; REGS só as de REGS;
//    bundles abrem as folhas das licenças incluídas). A ligação
//    folha↔licença é o índice MODULE_SHEETS (bankLinks oficiais).
//    Folhas sem ligação a módulos (extensões/regulação da casa)
//    abrem com qualquer passe da casa a que pertencem. Na EASA ainda
//    não há ligações folha↔módulo: qualquer trilha premium abre as
//    folhas EASA (a granularidade EASA chega com as ligações).
// 2. NINGUÉM PERDE O QUE TINHA: passes concedidos ANTES do corte
//    abaixo (quando a regra publicada era a da família inteira)
//    mantêm a derivação por família. É o caso dos 3 pagantes atuais.
// 3. Os packs avulsos SAÍRAM DE VENDA na mesma decisão — mas quem
//    comprou mantém o acesso até ao fim do período pago: a linha
//    'sheets-<licença>' premium continua a abrir a casa inteira.
// 4. Sem folhas grátis desde 21/dez/2026 (a amostra é a demo).
// 5. Correção 22/dez/2026 (prova ao vivo com a Compra Teste): o
//    passe de Balloons deixou de derivar a casa AME, e a decisão de
//    abertura (studySheets/sheetGate.ts) passou a decidir folhas
//    ligadas a módulos PELAS LIGAÇÕES — antes, uma casa aberta
//    qualquer abria todas as folhas de agência ALL, ligadas ou não
//    a licenças do aluno (P05/C01 inteiras com só Balloons+HF1).
// DONO/ADMIN + validador pleno entram direto ('all').

/** Corte da granularidade: linhas premium concedidas antes disto
 *  mantêm a derivação por família (regra em vigor quando pagaram). */
export const SHEETS_GRANULARITY_CUTOFF_MS = Date.parse('2026-12-21T08:00:00.000Z');

/** Folha → licenças de banco a cujos módulos a folha está ligada. */
const SHEET_LICENCE_LINKS: Map<string, Set<string>> = (() => {
  const map = new Map<string, Set<string>>();
  for (const [key, links] of Object.entries(MODULE_SHEETS)) {
    const licenceId = key.split(':')[0];
    for (const link of links) {
      if (!map.has(link.sheetId)) map.set(link.sheetId, new Set());
      map.get(link.sheetId)!.add(licenceId);
    }
  }
  return map;
})();

/** Licença de banco → casa (família) a que pertence. */
const HOUSE_OF_LICENCE: Map<string, SheetLicence> = (() => {
  const map = new Map<string, SheetLicence>();
  for (const house of Object.keys(SHEET_FAMILY_LICENCES) as SheetLicence[]) {
    for (const id of SHEET_FAMILY_LICENCES[house]) map.set(id, house);
  }
  return map;
})();

export type SheetAccessDetail = {
  /** Casas abertas por inteiro (pack avulso ou passe pré-corte). */
  houseOpen: Set<SheetLicence>;
  /** Licenças de banco premium pós-corte (derivação granular). */
  granularLicences: Set<string>;
  /** Casas com pelo menos uma licença granular (folhas sem ligação). */
  granularHouses: Set<SheetLicence>;
};

async function premiumRows(userId: string): Promise<Map<string, number>> {
  const rows = await prisma.licenseEntitlement.findMany({
    where: { userId },
    select: { licenseId: true, plan: true, logbook: true, expiresAt: true, logbookExpiresAt: true, grantedAt: true },
  });
  const out = new Map<string, number>();
  for (const row of rows) {
    if (effectiveEntitlement(row).plan === 'premium') {
      out.set(row.licenseId, row.grantedAt ? row.grantedAt.getTime() : 0);
    }
  }
  return out;
}

export async function sheetAccessDetailForUser(): Promise<SheetAccessDetail | 'all' | null> {
  const user = await getSessionUser();
  if (!user) return null;
  if (await isSiteAdmin(user.email)) return 'all';
  const grantScope = await getReviewerGrantScope(user.email);
  if (grantScope.kind === 'blanket') return 'all';
  const premium = await premiumRows(user.id);
  const detail: SheetAccessDetail = {
    houseOpen: new Set(),
    granularLicences: new Set(),
    granularHouses: new Set(),
  };
  for (const licence of Object.keys(SHEET_PACK_PRODUCT) as SheetLicence[]) {
    // Pack avulso comprado antes da saída de venda: mantém a casa.
    if (premium.has(SHEET_PACK_PRODUCT[licence])) {
      detail.houseOpen.add(licence);
      continue;
    }
    // Balloons NÃO conta como linha-fonte da casa AME (correção
    // 22/dez/2026): é licença própria, com passe próprio — quem só
    // tem Balloons abre as folhas de Balloons (abaixo), não a casa
    // AME inteira. Antes, um passe de Balloons pré-corte derivava
    // houseOpen=AME por esta lista e, combinado com as folhas de
    // agência ALL, abria folhas de licenças nunca compradas.
    const familyRows = SHEET_FAMILY_LICENCES[licence].filter(
      (id) => id !== 'balloons' && premium.has(id),
    );
    if (familyRows.length === 0) continue;
    const grandfathered = familyRows.some(
      (id) => (premium.get(id) ?? 0) < SHEETS_GRANULARITY_CUTOFF_MS,
    );
    if (grandfathered) {
      detail.houseOpen.add(licence);
    } else {
      for (const id of familyRows) detail.granularLicences.add(id);
      detail.granularHouses.add(licence);
    }
  }
  // Passe de Balloons: derivação granular da própria licença — abre
  // as folhas ligadas aos módulos de Balloons (ex.: R-TC05/BREGS) e
  // mais nenhuma. (O bundle traz Balloons junto com M/E/S/REGS; as
  // folhas AME desses clientes vêm das linhas dessas licenças.)
  if (premium.has('balloons')) detail.granularLicences.add('balloons');
  return detail;
}

function detailOpensSheet(detail: SheetAccessDetail, sheetId: string): boolean {
  // A decisão pura vive em studySheets/sheetGate.ts (uma só régua
  // para leitor novo, vista legada e listagens): folha ligada a
  // módulos decide pelas ligações; sem ligação, pela casa.
  const linked = SHEET_LICENCE_LINKS.get(sheetId);
  return sheetOpensFor(
    detail,
    sheetLicences(sheetId),
    linked ? [...linked] : undefined,
    (id) => HOUSE_OF_LICENCE.get(id),
  );
}

/** Licenças (casas) de Study Sheets com algum acesso — para listagens. */
export async function studySheetLicencesForUser(): Promise<SheetLicence[] | 'all' | null> {
  const detail = await sheetAccessDetailForUser();
  if (detail === 'all' || detail === null) return detail;
  const out = new Set<SheetLicence>([...detail.houseOpen, ...detail.granularHouses]);
  return [...out];
}

/** Conjunto de folhas abertas para o utilizador atual (caminho das casas). */
export async function openSheetIdsForUser(): Promise<Set<string> | 'all' | null> {
  const detail = await sheetAccessDetailForUser();
  if (detail === 'all' || detail === null) return detail;
  const out = new Set<string>();
  for (const meta of STUDY_SHEET_META) {
    if (detailOpensSheet(detail, meta.id)) out.add(meta.id);
  }
  return out;
}

/** Pode o utilizador atual abrir esta folha dentro da app? */
export async function hasStudySheetAccess(sheetId: string): Promise<boolean> {
  const detail = await sheetAccessDetailForUser();
  if (detail === 'all') return true;
  if (!detail) return false;
  return detailOpensSheet(detail, sheetId);
}
