// src/lib/authEvent.ts
//
// Registo de auditoria dos eventos de autenticação ligados à
// recuperação de acesso (23/dez/2026): pedido de reset, reset
// concluído, senha alterada, disparo pelo admin a partir da caixa
// de suporte e falha de envio do e-mail.
//
// Storage: a tabela "AuthEvent", acedida com RAW SQL de propósito —
// o mesmo regime do LoginThrottle: o cliente Prisma gerado não pode
// ser regenerado nesta VM, e a tabela é criada em produção pelo
// dono no Neon (auth-event-prod.sql). O modelo está declarado em
// prisma/schema.prisma para a próxima regeneração.
//
// FAIL-SOFT BY DESIGN: enquanto a tabela não existir (produção
// antes do SQL) ou a BD falhar, recordAuthEvent devolve false e
// NADA muda no fluxo de auth — os eventos passam a gravar-se no
// momento em que a tabela aparece, sem deploy novo.
//
// NUNCA guarda o token nem a senha — só o hash SHA-256 do e-mail.

import 'server-only';

import { createHash, randomUUID } from 'crypto';

import { prisma } from '@/lib/prisma';

export type AuthEventKind =
  | 'reset_requested'
  | 'reset_completed'
  | 'password_changed'
  | 'reset_admin_triggered'
  | 'reset_mail_failed';

export function hashEmailForAuthEvent(email: string): string {
  return createHash('sha256').update(email.trim().toLowerCase()).digest('hex');
}

/** Grava um evento. Devolve false quando a tabela ainda não existe
 *  (SQL do dono pendente) — quem chama regista e segue. */
export async function recordAuthEvent(args: {
  kind: AuthEventKind;
  userId?: string | null;
  email?: string | null;
  ip?: string | null;
}): Promise<boolean> {
  try {
    const id = `aev_${randomUUID().replace(/[^a-zA-Z0-9]/g, '')}`;
    await prisma.$executeRaw`
      INSERT INTO "AuthEvent" ("id", "userId", "emailHash", "kind", "ip", "createdAt")
      VALUES (
        ${id},
        ${args.userId ?? null},
        ${args.email ? hashEmailForAuthEvent(args.email) : null},
        ${args.kind},
        ${args.ip ?? null},
        NOW()
      )
    `;
    return true;
  } catch {
    return false; // tabela ausente / BD indisponível -> fail-soft
  }
}
