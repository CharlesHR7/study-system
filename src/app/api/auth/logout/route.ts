import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  // Destino pós-logout opcional (?next=/auth/login?reason=session) —
  // usado pela guarda de sessão única pra levar o aparelho expulso
  // direto pra tela de login com o aviso. Só caminhos internos.
  const nextParam = new URL(req.url).searchParams.get('next');
  const next =
    nextParam && nextParam.startsWith('/') && !nextParam.startsWith('//')
      ? nextParam
      : '/';
  const res = NextResponse.redirect(new URL(next, req.url));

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
