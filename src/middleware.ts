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

// --- P0 (QA logado, 21/dez/2026): quebra-ciclos de redirect -------------
// O middleware (edge) só consegue conferir a ASSINATURA do cookie; quem
// sabe se a sessão ainda vive é a BD (serverAuth: linha Session +
// expiresAt). Com a sessão única (30/nov/2026), um login noutro aparelho
// APAGA a linha desta sessão — o cookie continua bem assinado, a guarda
// das páginas /app redireciona pra /auth/login, e o middleware (que só vê
// a assinatura) devolvia pra /app: ping-pong infinito
// (ERR_TOO_MANY_REDIRECTS observado em dois browsers no QA).
// Defesas, por ordem:
//  1. `next` saneado: destino interno que aponte pra /auth/* (ou pra a
//     própria página) nunca é honrado — cai pra casa da app.
//  2. Redirects de autenticação com 303 (POST vira GET no destino): um
//     POST que apanhe um redirect pra uma página já não morre em 405.
//  3. Contador de redirects (cookie ameone_rc, 120 s): cada redirect
//     /auth→/app incrementa; ao 3.º, o middleware assume sessão morta na
//     BD, APAGA o cookie de sessão e manda pra /auth/login?reason=session
//     (o aviso que a página de login já sabe mostrar). O contador apaga-se
//     em qualquer passagem pública normal, por isso um fluxo saudável
//     (no máximo 1 redirect) nunca o faz disparar.
const REDIRECT_COUNT_COOKIE = 'ameone_rc';
const REDIRECT_COUNT_LIMIT = 3;

function clearCookie(res: NextResponse, name: string) {
  res.cookies.set(name, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: new Date(0),
  });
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

  // 🔀 Leitor das folhas: caminho canónico novo /app/sheets/*
  // (ordem do dono, 21/dez/2026 — a Bússola como conceito/marca
  // morreu; as folhas são o curso). Cada URL antigo
  // /app/compass/sheets/* cai, em 308 com a query preservada, no
  // equivalente novo /app/sheets/*. Este bloco corre ANTES do mapa
  // legado de mundos abaixo, para 'sheets' nunca ser lido como mundo.
  if (pathname === '/app/compass/sheets' || pathname.startsWith('/app/compass/sheets/')) {
    const url = req.nextUrl.clone();
    url.pathname = `/app/sheets${pathname.slice('/app/compass/sheets'.length)}`;
    return NextResponse.redirect(url, 308);
  }

  // 🔀 Família Compass aposentada (ordem do dono, 21/dez/2026): as
  // páginas legadas /app/compass (casa), /app/compass/[world] e
  // /app/compass/[world]/[subject] (guias ilustrados por assunto)
  // saíram. Os URLs antigos caem, em 308 com a query preservada, no
  // destino atual equivalente: a casa entra nas folhas; o mundo cai
  // na home do espaço; o assunto cai na página do módulo irmão.
  if (pathname === '/app/compass') {
    const url = req.nextUrl.clone();
    url.pathname = '/app/sheets';
    return NextResponse.redirect(url, 308);
  }
  const compassLegacy = pathname.match(/^\/app\/compass\/([a-z-]+)(?:\/([a-z-]+))?$/);
  if (compassLegacy) {
    const [, legacyWorld, legacySubject] = compassLegacy;
    const worldHome: Record<string, string> = {
      m: '/app/m',
      e: '/app/e',
      s: '/app/s',
      balloons: '/app/balloons',
      regs: '/app/regs',
    };
    const subjectHome: Record<string, string> = {
      'm/standard-practices': '/app/m/standard-practices',
      'm/airframe': '/app/m/airframe',
      'm/powerplant': '/app/m/powerplant',
      'e/standard-practices': '/app/e/standard-practices',
      'e/rating-avionics': '/app/e/rating-avionics',
      's/standard-practices': '/app/s/standard-practices',
      's/rating-structures': '/app/s/rating-structures',
      'balloons/bregs': '/app/balloons/bregs',
      'regs/cars': '/app/regs/cars',
      'regs/standards': '/app/regs/standards',
    };
    const target =
      (legacySubject && subjectHome[`${legacyWorld}/${legacySubject}`]) ||
      worldHome[legacyWorld];
    if (target) {
      const url = req.nextUrl.clone();
      url.pathname = target;
      return NextResponse.redirect(url, 308);
    }
  }

  // 🔀 Choosers antigos aposentados (observação do dono, 21/dez/2026):
  // /app/m/hub, /app/e/hub e /app/s/hub eram as páginas de escolha de
  // módulo do estilo antigo. A escolha de módulo vive hoje no separador
  // Matérias da home do espaço (cartões com arte e estado visual), por
  // isso os URLs antigos caem, em 308 com a query preservada, na home
  // do espaço já aberta nesse separador (#subjects). Corre ANTES da
  // porta de autenticação, como os redirects acima.
  const legacyHub = pathname.match(/^\/app\/([mes])\/hub$/);
  if (legacyHub) {
    const url = req.nextUrl.clone();
    url.pathname = `/app/${legacyHub[1]}`;
    url.hash = 'subjects';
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

    // 303: um pedido que não seja GET (ex.: POST perdido pra /app) tem de
    // chegar à página de login como GET — com 307 o método conservava-se
    // e a página respondia 405 Method Not Allowed (observado no QA).
    const res = NextResponse.redirect(url, 303);
    // Cookie presente mas com assinatura inválida = lixo (segredo rodado,
    // valor truncado): limpa-o já, pra não acompanhar o utilizador.
    if (cookie) clearCookie(res, 'ameone_session');
    return res;
  }

  // 🔁 If logged in, avoid auth pages (but allow landing "/")
  if (isAuth && hasValidSession) {
    // Quebra-ciclos (ver cabeçalho): redirects /auth/login→/app repetidos
    // em janela curta = a BD já não reconhece esta sessão (sessão única
    // noutro aparelho, linha expirada/apagada). Apagar o cookie e
    // entregar a página de login com o aviso quebra o ping-pong. Só a
    // página de LOGIN conta: é ela a metade do ciclo (as guardas das
    // páginas apontam todas pra lá); register/forgot com sessão válida
    // redirecionam sem contar, pra um clique humano nunca disparar isto.
    const isLoginPage = pathname === ROUTES.login;
    const countRaw = Number(req.cookies.get(REDIRECT_COUNT_COOKIE)?.value ?? 0);
    const count = Number.isFinite(countRaw) && countRaw > 0 ? Math.floor(countRaw) : 0;
    if (isLoginPage && count + 1 >= REDIRECT_COUNT_LIMIT) {
      const url = req.nextUrl.clone();
      url.pathname = ROUTES.login;
      url.search = '?reason=session';
      const res = NextResponse.redirect(url, 303);
      clearCookie(res, 'ameone_session');
      clearCookie(res, REDIRECT_COUNT_COOKIE);
      return res;
    }

    const url = req.nextUrl.clone();
    // Preservar um destino interno seguro (ex.: revisão de compra com
    // ?product=licence-math-bundle&plan=monthly). Limpar a query aqui
    // fazia o checkout perder a pré-seleção e cair no default Licence M.
    // MAS: um `next` que aponte pra /auth/* (ou pra a própria página de
    // login) é um ciclo garantido — nunca é honrado.
    const next = req.nextUrl.searchParams.get('next');
    const nextPath =
      next && next.startsWith('/') && !next.startsWith('//')
        ? new URL(next, req.nextUrl.origin).pathname
        : null;
    if (next && nextPath && !nextPath.startsWith('/auth') && nextPath !== pathname) {
      const destination = new URL(next, req.nextUrl.origin);
      url.pathname = destination.pathname;
      url.search = destination.search;
    } else {
      url.pathname = ROUTES.appHome;
      url.search = '';
    }
    const res = NextResponse.redirect(url, 303);
    if (isLoginPage) {
      res.cookies.set(REDIRECT_COUNT_COOKIE, String(count + 1), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 120,
      });
    }
    return res;
  }

  // ✅ Landing "/" is always accessible (logged in or not)
  const res = NextResponse.next();
  // Navegação pública normal zera o contador de redirects: o ciclo
  // /app↔/auth nunca passa por aqui, um utilizador saudável sim.
  if (!isPrivate && !isAuth && req.cookies.get(REDIRECT_COUNT_COOKIE)) {
    clearCookie(res, REDIRECT_COUNT_COOKIE);
  }
  return res;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
