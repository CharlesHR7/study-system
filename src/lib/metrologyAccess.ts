import { prisma } from '@/lib/prisma';
import { getSessionUser } from '@/lib/serverAuth';
import { effectiveEntitlement } from '@/lib/planEntitlements';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { getReviewerGrantScope } from '@/lib/grants';

// Metrology for Mechanics (deploy autorizado pelo Charles,
// 20/dez/2026, espelho do Math): Nível 0 (6 folhas) grátis para
// registados; níveis 1–5 exigem entitlement 'metrology' premium
// vigente — produto AVULSO C$39,90/12 meses, add-on sobre qualquer
// bundle (os bundles mensais NÃO incluem Metrology; sem mensal nem
// bundle novo nesta fase). DONO/ADMIN + validador pleno (blanket)
// entram direto — o dono nunca compra o próprio produto para o
// rever/testar.
// Sem nível grátis desde 21/dez/2026 (decisão do dono: "nada de
// graça mais") — o Nível 0 fechou; ver sheetNeedsMetrology.
export const METROLOGY_FREE_LEVEL_PREFIX = '';
export async function hasMetrologyAccess(): Promise<boolean> {
  const user = await getSessionUser();
  if (!user) return false;
  if (await isSiteAdmin(user.email)) return true;
  const grantScope = await getReviewerGrantScope(user.email);
  if (grantScope.kind === 'blanket') return true;
  const row = await prisma.licenseEntitlement.findUnique({
    where: { userId_licenseId: { userId: user.id, licenseId: 'metrology' } },
    select: { plan: true, logbook: true, expiresAt: true, logbookExpiresAt: true },
  });
  if (!row) return false;
  return effectiveEntitlement(row).plan === 'premium';
}
export function sheetNeedsMetrology(level: string): boolean {
  void level;
  // Todas as folhas exigem passe desde 21/dez/2026 (o Nível 0 fechou).
  return true;
}
