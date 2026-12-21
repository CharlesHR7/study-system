import { prisma } from '@/lib/prisma';
import { getSessionUser } from '@/lib/serverAuth';
import { effectiveEntitlement } from '@/lib/planEntitlements';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { getReviewerGrantScope } from '@/lib/grants';

// English for Mechanics: desde 21/dez/2026 (decisão do dono: "nada
// de graça mais") TODAS as lições — Nível 0 e módulo de entrevista
// incluídos — exigem entitlement 'english' premium vigente
// (standalone C$39,90/12m ou bundle C$14,90/mês). A amostra da casa
// é só a demo pública. Antes: lições 1–20 + entrevista grátis.
// DONO/ADMIN (19/dez/2026, bug: Charles travado na lição 100): o
// override que destrava todo o resto do site (serverAuth.getUserAccess
// hasOverride = admin ou validador pleno) vale aqui também — o dono
// nunca compra o próprio produto para o rever/testar.
export const ENGLISH_FREE_MAX_LESSON = 0;
export async function hasEnglishAccess(): Promise<boolean> {
  const user = await getSessionUser();
  if (!user) return false;
  if (await isSiteAdmin(user.email)) return true;
  const grantScope = await getReviewerGrantScope(user.email);
  if (grantScope.kind === 'blanket') return true;
  const row = await prisma.licenseEntitlement.findUnique({
    where: { userId_licenseId: { userId: user.id, licenseId: 'english' } },
    select: { plan: true, logbook: true, expiresAt: true, logbookExpiresAt: true },
  });
  if (!row) return false;
  return effectiveEntitlement(row).plan === 'premium';
}
export function lessonNeedsEnglish(n: number): boolean {
  return n > ENGLISH_FREE_MAX_LESSON;
}
