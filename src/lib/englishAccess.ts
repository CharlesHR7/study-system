import { prisma } from '@/lib/prisma';
import { getSessionUserId } from '@/lib/serverAuth';
import { effectiveEntitlement } from '@/lib/planEntitlements';

// English for Mechanics: Nível 0 (lições 1–20) + entrevista grátis
// para registados; níveis 1–4 (21–100) exigem entitlement 'english'
// premium vigente (standalone C$39,90/12m ou bundle C$14,90/mês).
export const ENGLISH_FREE_MAX_LESSON = 20;
export async function hasEnglishAccess(): Promise<boolean> {
  const userId = await getSessionUserId();
  if (!userId) return false;
  const row = await prisma.licenseEntitlement.findUnique({
    where: { userId_licenseId: { userId, licenseId: 'english' } },
    select: { plan: true, logbook: true, expiresAt: true, logbookExpiresAt: true },
  });
  if (!row) return false;
  return effectiveEntitlement(row).plan === 'premium';
}
export function lessonNeedsEnglish(n: number): boolean {
  return n > ENGLISH_FREE_MAX_LESSON;
}
