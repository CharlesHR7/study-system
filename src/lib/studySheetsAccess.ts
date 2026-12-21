import { prisma } from '@/lib/prisma';
import { getSessionUser } from '@/lib/serverAuth';
import { effectiveEntitlement } from '@/lib/planEntitlements';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { getReviewerGrantScope } from '@/lib/grants';
import {
  SHEET_FAMILY_LICENCES,
  SHEET_PACK_PRODUCT,
  sheetLicences,
  type SheetLicence,
} from '@/lib/studySheets/data';

// Study Sheets (20/dez/2026): incluídas no passe de cada licença
// (qualquer linha premium da família destrava as folhas da família,
// tronco comum incluído) OU no pack avulso "Study Sheets <Licença>"
// (C$39,90/12 meses, entitlement 'sheets-<licença>'). Desde
// 21/dez/2026 não há folhas grátis (decisão do dono: a amostra da
// casa é só o modo demo) — isFreeSheet é sempre falso e nenhuma
// folha abre sem passe/pack. DONO/ADMIN + validador pleno entram direto.

async function premiumLicenceIds(userId: string): Promise<Set<string>> {
  const rows = await prisma.licenseEntitlement.findMany({
    where: { userId },
    select: { licenseId: true, plan: true, logbook: true, expiresAt: true, logbookExpiresAt: true },
  });
  const out = new Set<string>();
  for (const row of rows) {
    if (effectiveEntitlement(row).plan === 'premium') out.add(row.licenseId);
  }
  return out;
}

/** Licenças (packs) de Study Sheets a que o utilizador tem acesso. */
export async function studySheetLicencesForUser(): Promise<SheetLicence[] | 'all' | null> {
  const user = await getSessionUser();
  if (!user) return null;
  if (await isSiteAdmin(user.email)) return 'all';
  const grantScope = await getReviewerGrantScope(user.email);
  if (grantScope.kind === 'blanket') return 'all';
  const premium = await premiumLicenceIds(user.id);
  const out: SheetLicence[] = [];
  for (const licence of Object.keys(SHEET_PACK_PRODUCT) as SheetLicence[]) {
    if (premium.has(SHEET_PACK_PRODUCT[licence])) {
      out.push(licence);
      continue;
    }
    if (SHEET_FAMILY_LICENCES[licence].some((id) => premium.has(id))) {
      out.push(licence);
    }
  }
  return out;
}

/** Pode o utilizador atual abrir esta folha dentro da app? */
export async function hasStudySheetAccess(sheetId: string): Promise<boolean> {
  const user = await getSessionUser();
  if (!user) return false;
  // Sem folhas grátis desde 21/dez/2026: o antigo bypass isFreeSheet
  // saiu — a porta é o passe da licença ou o pack.
  const licences = await studySheetLicencesForUser();
  if (licences === 'all') return true;
  if (!licences) return false;
  return sheetLicences(sheetId).some((l) => licences.includes(l));
}
