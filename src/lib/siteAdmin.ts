import "server-only";

import { prisma } from "@/lib/prisma";
import { isAdminEmail } from "@/lib/adminAuth";

/**
 * Papel de admin em duas camadas (Charles, 2026-11-29):
 *
 * - DONO (owner): os e-mails do ADMIN_EMAILS (env). É a raiz de confiança:
 *   só o dono concede/revoga ADMIN pros outros (endpoint /api/admin/admins
 *   é gated por isAdminEmail, não por esta função).
 * - ADMIN concedido: linha ativa na tabela AdminGrant (casada por e-mail,
 *   como o ReviewerGrant). Um admin concedido usa o painel inteiro —
 *   EXCETO a gestão de admins, que continua só do dono.
 *
 * isSiteAdmin(email) = dono OU admin concedido. Enquanto a tabela
 * AdminGrant não existir em produção (SQL pendente), a consulta falha em
 * silêncio e o resultado é o comportamento de hoje: só o env manda.
 */

export function isOwnerEmail(email: string | null | undefined): boolean {
  return isAdminEmail(email);
}

export async function hasActiveAdminGrant(
  email: string | null | undefined,
): Promise<boolean> {
  if (!email) return false;
  try {
    const row = await prisma.adminGrant.findFirst({
      where: { email: email.toLowerCase(), revokedAt: null },
      select: { id: true },
    });
    return !!row;
  } catch {
    return false; // tabela ainda não existe (SQL de produção pendente)
  }
}

export async function isSiteAdmin(
  email: string | null | undefined,
): Promise<boolean> {
  if (!email) return false;
  if (isAdminEmail(email)) return true;
  return hasActiveAdminGrant(email);
}
