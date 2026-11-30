import { NextResponse } from 'next/server';
import crypto from 'crypto';

// Inicia o login com Google. Sem as chaves no ambiente, volta pro login com aviso.
export async function GET(req: Request) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? new URL(req.url).origin;
  if (!clientId) {
    return NextResponse.redirect(`${appUrl}/auth/login?error=google_not_configured`);
  }
  const state = crypto.randomBytes(16).toString('hex');
  // Destino pós-login opcional (?next=/app/checkout?product=…): vai num
  // cookie e o callback devolve o usuário pra lá — é o que faz a
  // intenção de compra sobreviver ao login com Google (30/nov/2026).
  // Só caminhos internos.
  const nextParam = new URL(req.url).searchParams.get('next');
  const next =
    nextParam && nextParam.startsWith('/') && !nextParam.startsWith('//')
      ? nextParam
      : null;
  const url = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  url.searchParams.set('client_id', clientId);
  url.searchParams.set('redirect_uri', `${appUrl}/api/auth/google/callback`);
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('scope', 'openid email profile');
  url.searchParams.set('state', state);
  url.searchParams.set('prompt', 'select_account');
  const res = NextResponse.redirect(url.toString());
  res.cookies.set('google_oauth_state', state, {
    httpOnly: true, sameSite: 'lax', path: '/', maxAge: 600,
  });
  if (next) {
    res.cookies.set('google_oauth_next', next, {
      httpOnly: true, sameSite: 'lax', path: '/', maxAge: 600,
    });
  }
  return res;
}
