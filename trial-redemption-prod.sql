-- Hangar 101 — TrialRedemption table (trial gratuito de 7 dias nos
-- planos mensais; proposta do dono 14/dez/2026, parecer
-- auditoria/parecer-trial-7-dias-2026-12-14.md, aprovação do dono
-- no mesmo dia). Apply in the PROD Neon SQL Editor, same flow as
-- the previous prod SQL files. Idempotent: safe to run twice.
--
-- IMPORTANT: run this BEFORE (or together with) deploying the trial
-- code. Without the table, the behaviour is safe by design: the
-- checkout offers NO trial (defensive read) and purchases work
-- exactly as today — nobody is blocked and nobody gets a trial the
-- house cannot record.
--
-- One row per ACCOUNT (userId unique): the 7-day free trial on
-- monthly plans can be used once per account, never repeated. The
-- row is written by the Stripe webhook when a subscription enters
-- "trialing".

CREATE TABLE IF NOT EXISTS "TrialRedemption" (
  "id"        TEXT PRIMARY KEY,
  "userId"    TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "productKey" TEXT NOT NULL,
  "stripeSubscriptionId" TEXT,
  "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "endsAt"    TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE UNIQUE INDEX IF NOT EXISTS "TrialRedemption_userId_key"
  ON "TrialRedemption" ("userId");
