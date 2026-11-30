import { prisma } from '@/lib/prisma';

/**
 * Sessão ÚNICA por conta (decisão do dono, 30/nov/2026 — anti-sharing):
 * cada entrada nova (senha, Google ou registro) invalida TODAS as
 * outras sessões daquele usuário. Senha compartilhada para de
 * funcionar pra quem entrou primeiro assim que o segundo entra — e
 * vice-versa. Sem exceção pra admin/moderador: a regra mora na camada
 * de sessão e vale pra toda conta.
 *
 * A sessão nova é criada PRIMEIRO e só então as demais são apagadas —
 * nunca existe uma janela com zero sessões válidas, e a sessão que
 * sobrevive é sempre a mais recente. A validação já existente
 * (serverAuth e /api/auth/me consultam a linha Session a cada chamada)
 * faz o aparelho expulso cair em 401 na hora; o layout do /app detecta
 * o 401, limpa o cookie e leva o usuário pra tela de login com aviso.
 */
export async function createSingleSession(userId: string, expiresAt: Date) {
  const session = await prisma.session.create({
    data: { userId, expiresAt },
  });
  await prisma.session.deleteMany({
    where: { userId, id: { not: session.id } },
  });
  return session;
}
