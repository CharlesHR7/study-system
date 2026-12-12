import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { prisma } from '@/lib/prisma';
import { hashPassword, signSessionId } from '@/lib/auth';
import { createSingleSession } from '@/lib/singleSession';

export async function GET(req: NextRequest) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? req.nextUrl.origin;
  const fail = () => NextResponse.redirect(`${appUrl}/auth/login?error=google`);

  const code = req.nextUrl.searchParams.get('code');
  const state = req.nextUrl.searchParams.get('state');
  const savedState = req.cookies.get('google_oauth_state')?.value;
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  if (!code || !state || !savedState || state !== savedState || !clientId || !clientSecret) {
    return fail();
  }

  // Troca o código pelo token
  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: `${appUrl}/api/auth/google/callback`,
      grant_type: 'authorization_code',
    }),
  });
  if (!tokenRes.ok) return fail();
  const tokens = await tokenRes.json();

  // Dados do usuário no Google
  const infoRes = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
    headers: { Authorization: `Bearer ${tokens.access_token}` },
  });
  if (!infoRes.ok) return fail();
  const info = await infoRes.json();
  const email = String(info?.email ?? '').trim().toLowerCase();
  if (!email || info?.email_verified === false) return fail();

  // Acha ou cria a conta (mesmo pacote de boas-vindas do cadastro por e-mail)
  let user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    user = await prisma.user.create({
      data: {
        email,
        username: String(info?.name ?? email.split('@')[0]).slice(0, 60),
        passwordHash: hashPassword(crypto.randomBytes(24).toString('hex')),
        licenseEntitlements: {
          createMany: {
            data: [
              { licenseId: 'regs', plan: 'basic' },
              { licenseId: 'm', plan: 'basic' },
              { licenseId: 'e', plan: 'basic' },
              { licenseId: 's', plan: 'basic' },
              { licenseId: 'balloons', plan: 'basic' },
              // FAA One (30/nov/2026): tier gratuito das três provas.
              { licenseId: 'faa-general', plan: 'basic' },
              { licenseId: 'faa-airframe', plan: 'basic' },
              { licenseId: 'faa-powerplant', plan: 'basic' },
              // ANAC One (30/nov/2026): tier gratuito dos quatro módulos.
              { licenseId: 'anac-basico', plan: 'basic' },
              { licenseId: 'anac-cel', plan: 'basic' },
              { licenseId: 'anac-gmp', plan: 'basic' },
              { licenseId: 'anac-avi', plan: 'basic' },
              // EASA One (estrutura, 12/dez/2026): idem, quatro trilhas.
              { licenseId: 'easa-a', plan: 'basic' },
              { licenseId: 'easa-b1', plan: 'basic' },
              { licenseId: 'easa-b2', plan: 'basic' },
              { licenseId: 'easa-b3', plan: 'basic' },
            ],
          },
        },
      },
    });
  }

  // Sessão igual à do login normal (30d, cookie assinado). O destino
  // pós-login é a ANTE-SALA (/app): quem loga escolhe a porta — não cai
  // mais direto dentro do AME One (Charles, 2026-11-29).
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30);
  // Sessão única por conta (anti-sharing, 30/nov/2026): o login com
  // Google também apaga as sessões anteriores do usuário.
  const session = await createSingleSession(user.id, expiresAt);
  // Destino pós-login guardado no início do fluxo (ex.: a revisão de
  // compra de um botão Buy) — sem ele, o destino é a ante-sala.
  const nextCookie = req.cookies.get('google_oauth_next')?.value;
  const next =
    nextCookie && nextCookie.startsWith('/') && !nextCookie.startsWith('//')
      ? nextCookie
      : null;
  const res = NextResponse.redirect(next ? `${appUrl}${next}` : `${appUrl}/app`);
  res.cookies.set('ameone_session', signSessionId(session.id), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  });
  res.cookies.delete('google_oauth_state');
  res.cookies.delete('google_oauth_next');
  return res;
}
