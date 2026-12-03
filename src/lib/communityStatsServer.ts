import { prisma } from '@/lib/prisma';
import {
  COMMUNITY_STATS_TTL_MS,
  createTtlCache,
  type CommunityStats,
} from '@/lib/communityStats';

/**
 * Missão 4 · NF-02 — contagens REAIS da comunidade (ver o critério
 * documentado em `communityStats.ts`):
 *  - registered = linhas em `User` (todas as contas criadas);
 *  - online     = contas DISTINTAS com sessão não expirada
 *                 (`Session.expiresAt > agora`). Sem timestamp de
 *                 actividade no schema, este é o único critério
 *                 verdadeiro disponível; nada é fabricado nem tocado.
 *
 * Cache em memória de 60 s (processo único): a landing é pública e
 * pode receber muitas visitas; o contador não precisa de frescura ao
 * segundo. Erros da BD propagam — o endpoint responde 503 e o cliente
 * esconde o bloco (nunca números inventados).
 */
const cache = createTtlCache<CommunityStats>(COMMUNITY_STATS_TTL_MS);

export async function getCommunityStats(): Promise<CommunityStats> {
  const hit = cache.get(Date.now());
  if (hit) return hit;

  const [registered, liveSessions] = await Promise.all([
    prisma.user.count(),
    prisma.session.groupBy({
      by: ['userId'],
      where: { expiresAt: { gt: new Date() } },
    }),
  ]);

  const stats: CommunityStats = { registered, online: liveSessions.length };
  cache.set(stats, Date.now());
  return stats;
}
