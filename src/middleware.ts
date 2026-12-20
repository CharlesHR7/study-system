import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { ROUTES } from '@/lib/routes';

async function verifySignedCookie(value: string | undefined): Promise<boolean> {
  if (!value) return false;

  const v = value.trim();
  const [sessionId, sigHex] = v.split('.');
  if (!sessionId || !sigHex) return false;

  const secret = process.env.AUTH_SECRET;
  if (!secret) return false;

  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );

  const expected = await crypto.subtle.sign('HMAC', key, enc.encode(sessionId));
  const expectedHex = Array.from(new Uint8Array(expected))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');

  return expectedHex === sigHex;
}

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  const cookie = req.cookies.get('ameone_session')?.value;
  const hasValidSession = await verifySignedCookie(cookie);

  // 🔀 Casa canónica do Human Factors One (decisão do proprietário,
  // 6/dez/2026): /app/fam/hf1 → /app/training/hf1, redirect
  // permanente (308) com a query preservada — links partilhados, o
  // Instagram e as notas de caixa já disparadas continuam válidos.
  // Corre ANTES da porta de autenticação, para o anónimo ser
  // canonicizado primeiro e o login o devolver à rota nova (next=).
  if (pathname === '/app/fam/hf1' || pathname.startsWith('/app/fam/hf1/')) {
    const url = req.nextUrl.clone();
    url.pathname = `/app/training/hf1${pathname.slice('/app/fam/hf1'.length)}`;
    return NextResponse.redirect(url, 308);
  }

  // 🔀 O mesmo para o Dangerous Goods One (K-18, produção integral
  // 6/dez/2026): a casa canónica é /app/training/dgr1.
  if (pathname === '/app/fam/dgr1' || pathname.startsWith('/app/fam/dgr1/')) {
    const url = req.nextUrl.clone();
    url.pathname = `/app/training/dgr1${pathname.slice('/app/fam/dgr1'.length)}`;
    return NextResponse.redirect(url, 308);
  }

  // 🔀 O mesmo para o Chemical Safety One (K-19, produção integral
  // 6/dez/2026): a casa canónica é /app/training/cs1.
  if (pathname === '/app/fam/cs1' || pathname.startsWith('/app/fam/cs1/')) {
    const url = req.nextUrl.clone();
    url.pathname = `/app/training/cs1${pathname.slice('/app/fam/cs1'.length)}`;
    return NextResponse.redirect(url, 308);
  }

  // 🔀 O mesmo para o Aircraft Inspection One (produção integral
  // 13/dez/2026): a casa canónica é /app/training/insp1.
  if (pathname === '/app/fam/insp1' || pathname.startsWith('/app/fam/insp1/')) {
    const url = req.nextUrl.clone();
    url.pathname = `/app/training/insp1${pathname.slice('/app/fam/insp1'.length)}`;
    return NextResponse.redirect(url, 308);
  }

  // 🔀 O mesmo para o Winter Operations One (produção integral
  // 16/dez/2026, plano de ataque item 2): a casa canónica \u00e9
  // /app/training/wops1.
  if (pathname === '/app/fam/wops1' || pathname.startsWith('/app/fam/wops1/')) {
    const url = req.nextUrl.clone();
    url.pathname = `/app/training/wops1${pathname.slice('/app/fam/wops1'.length)}`;
    return NextResponse.redirect(url, 308);
  }

  // 🔀 O mesmo para o EWIS One (produção integral
  // 16/dez/2026, plano de ataque item 2): a casa canónica \u00e9
  // /app/training/ewis1.
  if (pathname === '/app/fam/ewis1' || pathname.startsWith('/app/fam/ewis1/')) {
    const url = req.nextUrl.clone();
    url.pathname = `/app/training/ewis1${pathname.slice('/app/fam/ewis1'.length)}`;
    return NextResponse.redirect(url, 308);
  }

  // 🔀 O mesmo para o Fuel Tank Safety One (produção integral
  // 16/dez/2026, plano de ataque item 2): a casa canónica \u00e9
  // /app/training/fts1.
  if (pathname === '/app/fam/fts1' || pathname.startsWith('/app/fam/fts1/')) {
    const url = req.nextUrl.clone();
    url.pathname = `/app/training/fts1${pathname.slice('/app/fam/fts1'.length)}`;
    return NextResponse.redirect(url, 308);
  }

  // Segment match, not prefix: '/apple-icon.png' must stay public.
  const isPrivate =
    pathname === '/app' || pathname.startsWith('/app/') ||
    pathname === '/admin' || pathname.startsWith('/admin/');
  const isAuth = pathname.startsWith('/auth');

  // 🔒 Protect private areas
  if (isPrivate && !hasValidSession) {
    const url = req.nextUrl.clone();
    url.pathname = ROUTES.login;

    // keep where user wanted to go (optional but useful)
    const next = `${req.nextUrl.pathname}${req.nextUrl.search || ''}`;
    url.searchParams.set('next', next);

    return NextResponse.redirect(url);
  }

  // 🔁 If logged in, avoid auth pages (but allow landing "/")
  if (isAuth && hasValidSession) {
    const url = req.nextUrl.clone();
    // Preservar um destino interno seguro (ex.: revisão de compra com
    // ?product=licence-math-bundle&plan=monthly). Limpar a query aqui
    // fazia o checkout perder a pré-seleção e cair no default Licence M.
    const next = req.nextUrl.searchParams.get('next');
    if (next && next.startsWith('/') && !next.startsWith('//')) {
      const destination = new URL(next, req.nextUrl.origin);
      url.pathname = destination.pathname;
      url.search = destination.search;
    } else {
      url.pathname = ROUTES.appHome;
      url.search = '';
    }
    return NextResponse.redirect(url);
  }

  // ✅ Landing "/" is always accessible (logged in or not)
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
