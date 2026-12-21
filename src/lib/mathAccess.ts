import { prisma } from '@/lib/prisma';
import { getSessionUser } from '@/lib/serverAuth';
import { effectiveEntitlement } from '@/lib/planEntitlements';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { getReviewerGrantScope } from '@/lib/grants';

// Math for Mechanics (deploy autorizado pelo Charles, 20/dez/2026,
// espelho do English): desde 21/dez/2026 TODAS as folhas (Nível 0
// incluído) exigem entitlement 'math' premium vigente (standalone
// C$39,90/12m, bundle Licença M + Math C$14,90/mês ou bundle completo Licença M + English + Math C$16,90/mês).
// DONO/ADMIN + validador pleno (blanket) entram direto — o dono
// nunca compra o próprio produto para o rever/testar.
// Sem nível grátis desde 21/dez/2026 (decisão do dono): o prefixo
// fica vazio e sheetNeedsMath exige passe para TODAS as folhas.
export const MATH_FREE_LEVEL_PREFIX = '';
export async function hasMathAccess(): Promise<boolean> {
  const user = await getSessionUser();
  if (!user) return false;
  if (await isSiteAdmin(user.email)) return true;
  const grantScope = await getReviewerGrantScope(user.email);
  if (grantScope.kind === 'blanket') return true;
  const row = await prisma.licenseEntitlement.findUnique({
    where: { userId_licenseId: { userId: user.id, licenseId: 'math' } },
    select: { plan: true, logbook: true, expiresAt: true, logbookExpiresAt: true },
  });
  if (!row) return false;
  return effectiveEntitlement(row).plan === 'premium';
}
export function sheetNeedsMath(level: string): boolean {
  void level;
  // Todas as folhas exigem passe desde 21/dez/2026 (o Nível 0 fechou).
  return true;
}
