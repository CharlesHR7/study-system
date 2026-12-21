import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

import { prisma } from '@/lib/prisma';
import { verifySignedSession } from '@/lib/auth';

export async function POST(req: Request) {
  // Mission 4 · F10: logout must REVOKE the session server-side, not
  // just clear the cookie — otherwise a captured cookie value stays
  // usable until expiresAt (the APIs check the Session row, so
  // deleting it closes the hole). Fail-soft by design: no cookie, a
  // bad signature, a missing row or a DB hiccup must never break the
  // logout flow — the cookie is cleared regardless.
  try {
    const raw = (await cookies()).get('ameone_session')?.value;
    const sessionId = verifySignedSession(raw);
    if (sessionId) {
      await prisma.session.deleteMany({ where: { id: sessionId } });
    }
  } catch {
    // ignore — clearing the cookie below is the minimum viable logout
  }

  // Destino pós-logout opcional (?next=/auth/login?reason=session) —
  // usado pela guarda de sessão única pra levar o aparelho expulso
  // direto pra tela de login com o aviso. Só caminhos internos.
  const nextParam = new URL(req.url).searchParams.get('next');
  const next =
    nextParam && nextParam.startsWith('/') && !nextParam.startsWith('//')
      ? nextParam
      : '/';
  // 303 (QA logado, 21/dez/2026): o logout é chamado por um form POST de
  // navegação real (guarda de sessão do layout); com o 307 por omissão o
  // browser repetia o POST sobre a página de login e recebia
  // 405 Method Not Allowed em vez da tela de login com o aviso.
  const res = NextResponse.redirect(new URL(next, req.url), 303);

  // delete cookie
  res.cookies.set('ameone_session', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: new Date(0),
  });

  return res;
}
