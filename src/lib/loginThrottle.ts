// src/lib/loginThrottle.ts
//
// Durable throttling for the auth routes (security hardening, Nov 29 2026):
// per account+IP failed-attempt counter with a temporary lockout window.
// This is the defence against brute force and credential stuffing — before
// this, the login route accepted unlimited attempts.
//
// Storage: the "LoginThrottle" table, accessed with RAW SQL on purpose —
// the generated Prisma client in this environment cannot be regenerated
// (prisma generate needs a network fetch that fails here), so the code does
// not depend on a typed model. The table is created by
// ~/workspace/hangar101/login-throttle-prod.sql (Neon SQL Editor, same flow
// as the other prod schema files). The model is also declared in
// prisma/schema.prisma so a future client regeneration picks it up.
//
// FAIL-OPEN BY DESIGN: if the table does not exist yet (prod before the SQL
// is applied) or the DB hiccups, every helper degrades to "not locked / not
// recorded" and auth keeps working exactly as before. Throttling activates
// the moment the table exists — no deploy needed at that point.

import 'server-only';

import { createHash } from 'crypto';

import { prisma } from '@/lib/prisma';

export const THROTTLE_WINDOW_MS = 15 * 60 * 1000; // failures counted inside 15 min
export const THROTTLE_LOCK_MS = 15 * 60 * 1000; // lock lasts 15 min
export const LOGIN_MAX_FAILURES = 5; // login: 5 failures -> lock
export const FORGOT_MAX_REQUESTS = 5; // forgot-password: 5 sends -> further sends pause
export const REGISTER_MAX_ATTEMPTS = 10; // register: 10 attempts -> pause

function throttleKey(scope: string, email: string, ip: string): string {
  return createHash('sha256').update(`${scope}|${email}|${ip}`).digest('hex');
}

/** Best-effort client IP behind Vercel's proxy headers. */
export function clientIp(req: Request): string {
  const fwd = req.headers.get('x-forwarded-for') ?? '';
  const first = fwd.split(',')[0]?.trim();
  return first || req.headers.get('x-real-ip') || 'unknown';
}

type ThrottleRow = {
  failures: number;
  windowStart: Date;
  lockedUntil: Date | null;
};

async function getRow(key: string): Promise<ThrottleRow | null> {
  try {
    const rows = await prisma.$queryRaw<ThrottleRow[]>`
      SELECT failures, "windowStart", "lockedUntil"
      FROM "LoginThrottle"
      WHERE key = ${key}
    `;
    return rows[0] ?? null;
  } catch {
    return null; // table missing / DB issue -> fail open
  }
}

/**
 * Minutes of lock remaining for this scope+email+ip (0 = not locked).
 * Rounds up so the user never sees "try again in 0 minutes".
 */
export async function throttleLockMinutes(
  scope: string,
  email: string,
  ip: string,
): Promise<number> {
  const row = await getRow(throttleKey(scope, email, ip));
  if (!row?.lockedUntil) return 0;
  const ms = new Date(row.lockedUntil).getTime() - Date.now();
  return ms > 0 ? Math.ceil(ms / 60000) : 0;
}

/**
 * Record one failed attempt (or one counted request, for forgot/register).
 * Returns the lock minutes if THIS record triggered (or extended) a lock,
 * otherwise 0. Failures outside the rolling window restart the count.
 */
export async function recordThrottleFailure(
  scope: string,
  email: string,
  ip: string,
  maxFailures: number,
): Promise<number> {
  const key = throttleKey(scope, email, ip);
  try {
    const now = new Date();
    const existing = await getRow(key);
    const windowExpired =
      !existing ||
      now.getTime() - new Date(existing.windowStart).getTime() >
        THROTTLE_WINDOW_MS;
    const failures = windowExpired ? 1 : existing.failures + 1;
    const windowStart = windowExpired ? now : new Date(existing.windowStart);
    const lockedUntil =
      failures >= maxFailures ? new Date(now.getTime() + THROTTLE_LOCK_MS) : null;

    await prisma.$executeRaw`
      INSERT INTO "LoginThrottle" (key, failures, "windowStart", "lockedUntil", "updatedAt")
      VALUES (${key}, ${failures}, ${windowStart}, ${lockedUntil}, ${now})
      ON CONFLICT (key) DO UPDATE SET
        failures = ${failures},
        "windowStart" = ${windowStart},
        "lockedUntil" = ${lockedUntil},
        "updatedAt" = ${now}
    `;
    return lockedUntil ? Math.ceil(THROTTLE_LOCK_MS / 60000) : 0;
  } catch {
    return 0; // fail open
  }
}

/** Clear the counter after a successful login. */
export async function clearThrottle(
  scope: string,
  email: string,
  ip: string,
): Promise<void> {
  try {
    await prisma.$executeRaw`
      DELETE FROM "LoginThrottle" WHERE key = ${throttleKey(scope, email, ip)}
    `;
  } catch {
    // fail open — a leftover counter only ever expires with its window
  }
}
