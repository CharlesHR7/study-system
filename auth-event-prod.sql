-- Recuperação de acesso — tabela de auditoria "AuthEvent" (23/dez/2026)
-- Hangar 101 · Neon SQL Editor (projecto cold-truth-84672041, base neondb)
--
-- O que faz: cria a tabela onde o site regista os eventos de
-- autenticação da recuperação de acesso (pedido de reset, reset
-- concluído, senha alterada, disparo pelo admin a partir da caixa
-- de suporte, falha de envio do e-mail). NUNCA guarda o token nem
-- a senha — só o hash SHA-256 do e-mail.
--
-- IDEMPOTENTE: pode correr as vezes que for preciso (IF NOT EXISTS
-- em tudo) — correr duas vezes não muda nada.
--
-- Enquanto este SQL não corre, o site degrada sem partir: os
-- eventos são simplesmente ignorados (regime fail-soft,
-- src/lib/authEvent.ts) e a recuperação funciona na mesma. Os
-- eventos passam a gravar-se no momento em que a tabela aparece —
-- sem deploy novo.

CREATE TABLE IF NOT EXISTS "AuthEvent" (
  "id" TEXT NOT NULL,
  "userId" TEXT,
  "emailHash" TEXT,
  "kind" TEXT NOT NULL,
  "ip" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AuthEvent_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "AuthEvent_userId_idx" ON "AuthEvent" ("userId");
CREATE INDEX IF NOT EXISTS "AuthEvent_emailHash_idx" ON "AuthEvent" ("emailHash");
CREATE INDEX IF NOT EXISTS "AuthEvent_createdAt_idx" ON "AuthEvent" ("createdAt");
