-- Hangar 101 — StudyUsage table (Mission 4 · F1: server-side free-tier
-- usage counters). Apply in the PROD Neon SQL Editor, same flow as the
-- previous prod SQL files. Idempotent: safe to run twice.
--
-- IMPORTANT: run this BEFORE (or together with) deploying the Mission 4
-- F1 code. Without the table, the capped modes (basic 20 flashcards/day,
-- 2 practice/day, 1 test/week; standard 3 tests/week) are REFUSED by
-- the server on purpose (fail-closed) — unlimited plans are unaffected.
--
-- One row per (user, licence, module, mode, window): window is the UTC
-- day ("D:YYYY-MM-DD") for flashcards/practice and the ISO UTC week
-- ("W:YYYY-Www") for test. Consumption is a single atomic
-- INSERT ... ON CONFLICT ... DO UPDATE ... WHERE count < cap, so
-- concurrent requests cannot exceed the cap.

CREATE TABLE IF NOT EXISTS "StudyUsage" (
  "id"        TEXT PRIMARY KEY,
  "userId"    TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "licenseId" TEXT NOT NULL,
  "moduleId"  TEXT NOT NULL,
  "mode"      TEXT NOT NULL,
  "windowKey" TEXT NOT NULL,
  "count"     INTEGER NOT NULL DEFAULT 0,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS "StudyUsage_userId_licenseId_moduleId_mode_windowKey_key"
  ON "StudyUsage" ("userId", "licenseId", "moduleId", "mode", "windowKey");

CREATE INDEX IF NOT EXISTS "StudyUsage_userId_licenseId_idx"
  ON "StudyUsage" ("userId", "licenseId");
