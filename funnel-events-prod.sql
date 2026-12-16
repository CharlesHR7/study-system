-- Hangar 101 — FunnelEvent table (D6 funnel instrumentation, owner
-- decision 16 Dec 2026: instrument BEFORE publishing the Phase 1
-- site reorganization). Apply in the PROD Neon SQL Editor, same flow
-- as the previous prod SQL files. Idempotent: safe to run twice.
--
-- Timing: the code is FAIL-SOFT by design. Until this table exists,
-- funnel events are silently dropped and NO student flow is affected
-- (unlike StudyUsage, nothing here gates access). Run it whenever
-- convenient — events start landing the moment the table exists, no
-- redeploy needed. Pageviews are separate (Vercel Analytics) and
-- need no SQL at all.
--
-- What gets recorded (top of the funnel only — registration and
-- everything below it already live in User/StudySession/Purchase):
--   shelf_click · sample_quiz_start · sample_quiz_complete ·
--   readiness_start · readiness_complete · handbook_lead ·
--   checkout_start
-- visitorId is a random first-party cookie id (h101_vid) used only
-- to tell new visitors from returning ones. No fingerprinting, no
-- personal data in the events.

CREATE TABLE IF NOT EXISTS "FunnelEvent" (
  "id"        TEXT PRIMARY KEY,
  "name"      TEXT NOT NULL,
  "visitorId" TEXT,
  "isNew"     BOOLEAN,
  "userId"    TEXT,
  "lang"      TEXT,
  "path"      TEXT,
  "shelf"     TEXT,
  "meta"      TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS "FunnelEvent_name_createdAt_idx"
  ON "FunnelEvent" ("name", "createdAt");

CREATE INDEX IF NOT EXISTS "FunnelEvent_createdAt_idx"
  ON "FunnelEvent" ("createdAt");

-- Verification (read-only): after a day of traffic this should show
-- the event mix arriving.
--   SELECT "name", COUNT(*) FROM "FunnelEvent"
--   GROUP BY "name" ORDER BY 2 DESC;
