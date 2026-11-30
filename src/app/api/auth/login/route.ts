import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyPassword, signSessionId } from '@/lib/auth';
import { createSingleSession } from '@/lib/singleSession';
import {
  LOGIN_MAX_FAILURES,
  clearThrottle,
  clientIp,
  recordThrottleFailure,
  throttleLockMinutes,
} from '@/lib/loginThrottle';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({} as any));

  const normalizedEmail = String(body?.email ?? '').trim().toLowerCase();
  const pwd = String(body?.password ?? '');

  if (!normalizedEmail || !pwd) {
    return NextResponse.json(
      { message: 'Email and password are required.' },
      { status: 400 }
    );
  }

  // Throttle (brute force / credential stuffing): per account+IP, 5 failed
  // attempts lock further tries for 15 minutes. Checked before any password
  // work; the lock answer does not reveal whether the account exists.
  const ip = clientIp(req);
  const lockMinutes = await throttleLockMinutes('login', normalizedEmail, ip);
  if (lockMinutes > 0) {
    return NextResponse.json(
      {
        message: `Too many attempts. Try again in ${lockMinutes} minutes.`,
        code: 'too_many_attempts',
        retryAfterMinutes: lockMinutes,
      },
      { status: 429 }
    );
  }

  const user = await prisma.user.findUnique({
    where: { email: normalizedEmail },
  });

  // Não revelar se user existe ou não
  if (!user || !user.passwordHash) {
    await recordThrottleFailure('login', normalizedEmail, ip, LOGIN_MAX_FAILURES);
    return NextResponse.json({ message: 'Invalid credentials.' }, { status: 401 });
  }

  const ok = await verifyPassword(pwd, user.passwordHash);
  if (!ok) {
    await recordThrottleFailure('login', normalizedEmail, ip, LOGIN_MAX_FAILURES);
    return NextResponse.json({ message: 'Invalid credentials.' }, { status: 401 });
  }

  await clearThrottle('login', normalizedEmail, ip);

  // 30 days: a study app is used daily for weeks — a 12h hard expiry made
  // every overnight session dead by morning. The DB row stays the single
  // revocation point (serverAuth checks expiresAt on every API call).
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30);

  // Sessão única por conta: este login apaga as sessões anteriores
  // do usuário (anti-sharing, 30/nov/2026).
  const session = await createSingleSession(user.id, expiresAt);

  // funciona se signSessionId for sync ou async
  const cookieValue = await Promise.resolve(signSessionId(session.id));

  const res = NextResponse.json({ ok: true });

  res.cookies.set('ameone_session', cookieValue, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
    maxAge: 60 * 60 * 24 * 30, // 30d (matches the DB session)
  });

  return res;
}
