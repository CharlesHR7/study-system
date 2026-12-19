import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { hashPassword, signSessionId } from '@/lib/auth';
import { createSingleSession } from '@/lib/singleSession';
import {
  REGISTER_MAX_ATTEMPTS,
  clientIp,
  recordThrottleFailure,
  throttleLockMinutes,
} from '@/lib/loginThrottle';
import { setUserFullName } from '@/lib/userNameServer';
import { recordFunnelEvent } from '@/lib/funnel.server';

export async function POST(req: Request) {
  const { email, username, password, fullName, source } = await req.json().catch(() => ({}));

  if (!email || !password) {
    return NextResponse.json(
      { message: 'Email and password are required.' },
      { status: 400 },
    );
  }

  // Nome completo OBRIGATÓRIO no cadastro (decisão do proprietário,
  // 16/dez/2026 21:13 CST): é o nome que os certificados de conclusão
  // imprimem — nasce com a conta em User.fullName (Fase 1 FAA).
  const cleanFullName = fullName ? String(fullName).trim() : '';
  if (!cleanFullName) {
    return NextResponse.json(
      { message: 'Full name is required.' },
      { status: 400 },
    );
  }
  if (cleanFullName.length > 120) {
    return NextResponse.json(
      { message: 'Full name is too long.' },
      { status: 400 },
    );
  }

  if (String(password).length < 8) {
    return NextResponse.json(
      { message: 'Password must be at least 8 characters.' },
      { status: 400 },
    );
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const normalizedUsername = username ? String(username).trim() : null;

  // Throttle (anti signup-spam): at most 10 registration attempts per
  // account+IP inside the window.
  const ip = clientIp(req);
  const lockMinutes = await throttleLockMinutes('register', normalizedEmail, ip);
  if (lockMinutes > 0) {
    return NextResponse.json(
      {
        message: `Too many attempts. Try again in ${lockMinutes} minutes.`,
        code: 'too_many_attempts',
        retryAfterMinutes: lockMinutes,
      },
      { status: 429 },
    );
  }
  await recordThrottleFailure('register', normalizedEmail, ip, REGISTER_MAX_ATTEMPTS);

  const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
  if (existing) {
    return NextResponse.json({ message: 'Email already in use.' }, { status: 409 });
  }

  const passwordHash = await hashPassword(String(password));

  const user = await prisma.user.create({
    data: {
      email: normalizedEmail,
      username: normalizedUsername,
      passwordHash,
      // Default plan experience (does NOT unlock any modules by itself)
      licenseEntitlements: {
        createMany: {
          data: [
            { licenseId: 'regs', plan: 'basic' },
            { licenseId: 'm', plan: 'basic' },
            { licenseId: 'e', plan: 'basic' },
            { licenseId: 's', plan: 'basic' },
            { licenseId: 'balloons', plan: 'basic' },
            // FAA One (30/nov/2026): a conta nasce com o tier gratuito
            // das três provas também — mesmo modelo das licenças AME.
            { licenseId: 'faa-general', plan: 'basic' },
            { licenseId: 'faa-airframe', plan: 'basic' },
            { licenseId: 'faa-powerplant', plan: 'basic' },
            // ANAC One (30/nov/2026): idem — tier gratuito dos quatro
            // módulos do MMA desde o nascimento da conta.
            { licenseId: 'anac-basico', plan: 'basic' },
            { licenseId: 'anac-cel', plan: 'basic' },
            { licenseId: 'anac-gmp', plan: 'basic' },
            { licenseId: 'anac-avi', plan: 'basic' },
            // EASA One (estrutura, 12/dez/2026): tier gratuito das quatro
            // trilhas Part-66 desde o nascimento da conta.
            { licenseId: 'easa-a', plan: 'basic' },
            { licenseId: 'easa-b1', plan: 'basic' },
            { licenseId: 'easa-b2', plan: 'basic' },
            { licenseId: 'easa-b3', plan: 'basic' },
          ],
        },
      },
    },
  });

  // Grava o nome completo na coluna da Fase 1 — RAW SQL fail-soft
  // como todo o acesso ao fullName: se a coluna ainda não existir em
  // produção, a conta nasce igual e o aviso suave da conta pede o
  // nome depois; nunca se bloqueia um cadastro por causa disto.
  await setUserFullName(user.id, cleanFullName);

  // Funil revista→estudo (19/dez/2026): origem do cadastro, allowlist,
  // fail-soft — sem a tabela FunnelEvent o cadastro nasce igual.
  const SIGNUP_SOURCES = ['aviation_news', 'history', 'investigation_cases', 'aviation_home', 'english_sample'];
  const signupSource = typeof source === 'string' && SIGNUP_SOURCES.includes(source) ? source : null;
  await recordFunnelEvent({ name: 'signup_complete', userId: user.id, meta: signupSource ? { source: signupSource } : null });

  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30); // 30d
  // Sessão única por conta (anti-sharing, 30/nov/2026): o registro
  // também é uma entrada — vale a mesma regra dos logins.
  const session = await createSingleSession(user.id, expiresAt);

  const cookieValue = signSessionId(session.id);
  const res = NextResponse.json({ ok: true });

  res.cookies.set('ameone_session', cookieValue, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  });

  return res;
}
