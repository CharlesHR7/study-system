'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { User, Mail, ChevronDown, LayoutGrid, Trophy } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { FAMILIES } from '@/lib/families';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import LogoutButton from '@/components/auth/LogoutButton';
import AppSidebar from '@/components/layout/AppSidebar';
import { LanguageSwitcher, useLang } from '@/lib/i18n';

// Envelope da caixa de correspondência (Charles, 2/dez/2026): a
// caixa tem identidade de CORRESPONDÊNCIA — ícone de envelope, SEMPRE
// visível pra quem tem sessão (antes o sino só aparecia pra quem já
// tinha avisos, e a caixa ficava invisível); o selo é o nº de NÃO
// lidos. Atualiza a cada navegação.
function NotificationMailbox() {
  const { t } = useLang();
  const pathname = usePathname();
  const [unread, setUnread] = React.useState(0);
  React.useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/notifications', { cache: 'no-store' });
        if (!alive || !res.ok) return;
        const j = await res.json().catch(() => ({}));
        if (!alive || !j.ok) return;
        setUnread(j.unread ?? 0);
      } catch {
        // sem rede — o envelope fica, só o selo não atualiza
      }
    })();
    return () => {
      alive = false;
    };
  }, [pathname]);
  return (
    <Button
      variant="ghost"
      size="sm"
      asChild
      className="relative h-10 text-white/80 hover:text-white hover:bg-white/10"
    >
      <Link href="/app/notifications" aria-label={t('ntTitle')}>
        <Mail className="h-4 w-4" />
        {unread > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#f59e0b] px-1 text-[10px] font-bold text-white">
            {unread}
          </span>
        )}
      </Link>
    </Button>
  );
}

// Menu dos MUNDOS do Hangar 101 (Charles, 2026-11-29): o Hub One saiu
// da barra como botão solto e "Meus Planos" foi pra dentro de Minha
// Conta — trocar de mundo é ESTE dropdown, o único controle pra isso
// (a ante-sala /app continua sendo a casa/porteiro). AD-11 (Missão 4):
// a ordem do menu é a ordem canónica do Lobby — licenças primeiro,
// Hub depois; uma só ordem nas duas navegações oficiais.
//
// Etapa 0 do redesign (16/dez/2026): o menu deriva do REGISTO de
// famílias (lib/families), como a sidebar e o Lobby — família `live`
// é link, família `coming` é o selo "em breve" sem clique. Antes o
// EASA estava hardcoded em `soon` e continuou "em breve" neste menu
// depois de a família entrar no ar (12/dez/2026), contradizendo o
// registo, a sidebar e a porta do Lobby (defeito de confiança D1 do
// inventário de navegação da Etapa 0). Lançar uma família volta a
// ser virar o `status` no registo — o menu acompanha sozinho.
function WorldsMenu({
  area,
}: {
  area: 'hub' | 'fam' | 'hangar' | 'ame' | 'faa' | 'anac' | 'easa';
}) {
  const { t } = useLang();
  const areaByFamily: Record<string, string> = {
    ame: 'ame',
    faa: 'faa',
    anac: 'anac',
    easa: 'easa',
    fam: 'fam',
  };
  const live: { name: string; href: string; active: boolean }[] = [
    ...FAMILIES.filter((f) => f.status === 'live').map((f) => ({
      name: f.name,
      // A porta do AME no menu é o hub das licenças (ROUTES.appHub),
      // como sempre foi; as outras famílias usam a homeRoute do registo.
      href: f.id === 'ame' ? ROUTES.appHub : f.homeRoute!,
      active: area === areaByFamily[f.id],
    })),
    { name: 'Hub One', href: ROUTES.hubOne, active: area === 'hub' },
  ];
  const soon = FAMILIES.filter((f) => f.status === 'coming').map((f) => f.name);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-10 text-white/80 hover:text-white hover:bg-white/10"
          aria-label={t('navWorlds')}
        >
          <LayoutGrid className="h-4 w-4 sm:mr-1" />
          <span className="hidden sm:inline">{t('navWorlds')}</span>
          <ChevronDown className="h-3.5 w-3.5 sm:ml-0.5 opacity-70" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-52">
        {live.map((w) => (
          <DropdownMenuItem
            key={w.name}
            asChild
            className={w.active ? 'font-semibold text-[#0b1e3a]' : undefined}
          >
            <Link href={w.href}>
              {w.name}
              {w.active && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#f59e0b]" />
              )}
            </Link>
          </DropdownMenuItem>
        ))}
        {soon.length > 0 && <DropdownMenuSeparator />}
        {soon.map((name) => (
          <DropdownMenuItem key={name} disabled>
            {name}
            {/* AD-04 (Missão 4): o selo "em breve" do menu usa o
                MESMO tratamento do padrão único (tracejado, como o
                ramo `coming` de DoorCard) — sem redesenhar o menu. */}
            <span className="ml-auto rounded-full border border-dashed border-[#cbd5e1] px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-[#64748b]">
              {t('fmComingSoon')}
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { t } = useLang();
  const router = useRouter();
  const pathname = usePathname();

  // ÁREAS IRMÃS sob o guarda-chuva Hangar 101 (Charles, 2026-11-29):
  // Hub One e FAM One NÃO vivem dentro da casca do AME One. As ROTAS não
  // mudam (nenhum URL quebra), mas a MOLDURA — wordmark e porta do
  // cabeçalho — é a da área onde a pessoa está:
  //   /app/hub-one/* → HUB ONE (porta: a home do Hub)
  //   /app/fam/*     → FAM ONE (porta: a vitrine FAM)
  //   /app/faa*      → FAA ONE (porta: a home da família FAA; no ar
  //                    desde 30/nov/2026 — casca própria, como as irmãs)
  //   /app/anac*     → ANAC ONE (porta: a home da família ANAC; no ar
  //                    desde 30/nov/2026 — casca própria, área em PT-BR)
  //   /app/easa*     → EASA ONE (porta: a home da família EASA; no ar
  //                    desde 12/dez/2026 — casca própria desde a Etapa 0
  //                    do redesign, 16/dez/2026: antes estas páginas
  //                    caíam no ramo residual e mostravam AME ONE)
  //   /app (a ante-sala), /app/admin, /app/account, /app/news e
  //   /app/history (vida editorial) → HANGAR 101 (a casa e os serviços
  //   da família inteira)
  //   /app/training/* → HANGAR 101 também (6/dez/2026): os cursos de
  //   treinamento têm casca própria por dentro (Training), mas não são
  //   um mundo do menu — a moldura exterior é a da casa, nunca a FAM
  //   One nem a AME One.
  //   o resto        → AME ONE (as áreas de estudo das licenças)
  const area = pathname?.startsWith('/app/hub-one')
    ? 'hub'
    : pathname?.startsWith('/app/fam')
      ? 'fam'
      : pathname?.startsWith('/app/faa')
        ? 'faa'
        : pathname?.startsWith('/app/anac')
          ? 'anac'
          : pathname?.startsWith('/app/easa')
            ? 'easa'
            : pathname === '/app' ||
          pathname?.startsWith('/app/admin') ||
          pathname?.startsWith('/app/account') ||
          pathname?.startsWith('/app/notifications') ||
          pathname?.startsWith('/app/news') ||
          pathname?.startsWith('/app/history') ||
          pathname?.startsWith('/app/ranking') ||
          pathname?.startsWith('/app/library') ||
          pathname?.startsWith('/app/training')
        ? 'hangar'
        : 'ame';
  const brand =
    area === 'hub'
      ? { wordmark: 'HUB ONE', alt: 'Hub One', href: ROUTES.hubOne, sub: 'Hangar 101' }
      : area === 'fam'
        ? { wordmark: 'FAM ONE', alt: 'FAM One', href: ROUTES.fam, sub: 'Hangar 101' }
        : area === 'faa'
          ? { wordmark: 'FAA ONE', alt: 'FAA One', href: ROUTES.faa, sub: 'Hangar 101' }
          : area === 'anac'
            ? { wordmark: 'ANAC ONE', alt: 'ANAC One', href: ROUTES.anac, sub: 'Hangar 101' }
            : area === 'easa'
              ? { wordmark: 'EASA ONE', alt: 'EASA One', href: ROUTES.easa, sub: 'Hangar 101' }
              : area === 'hangar'
          ? { wordmark: 'HANGAR 101', alt: 'Hangar 101', href: ROUTES.appHome, sub: '' }
          : { wordmark: 'AME ONE', alt: 'AME ONE', href: ROUTES.appHome, sub: t('platformTagline') };

  // Session guard. The middleware only runs on real requests, so a tab the
  // browser restores from its snapshot (Android Chrome does this
  // aggressively) can render this shell — header, Logout and all — with a
  // session that is already dead, and the user only finds out when the
  // first tap bounces to /auth/login. Ask the session endpoint the app
  // already exposes (/api/auth/me — 401 for a missing/expired/dead
  // session) and resolve a dead session immediately, keeping the
  // middleware's next= convention so login returns the user to this page.
  // A network failure must never log anyone out: only an explicit 401
  // redirects.
  React.useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/auth/me', { cache: 'no-store' });
        if (!alive || res.status !== 401) return;
        // Sessão morta — inclusive a SESSÃO ÚNICA (30/nov/2026): um
        // login novo em outro aparelho apaga a sessão deste, e o /me
        // responde 401 com o cookie ainda assinado. Ir direto pro
        // login faria o middleware (que só confere a assinatura)
        // devolver o usuário pra cá — loop. Antes, passa pelo logout
        // (POST, navegação de verdade): o servidor limpa o cookie e
        // redireciona pra tela de login com o aviso (?reason=session).
        const form = document.createElement('form');
        form.method = 'POST';
        form.action = `/api/auth/logout?next=${encodeURIComponent(`${ROUTES.login}?reason=session`)}`;
        document.body.appendChild(form);
        form.submit();
      } catch {
        // offline / transient — leave the page as it is
      }
    })();
    return () => {
      alive = false;
    };
  }, [pathname, router]);

  return (
    <div className="min-h-screen relative">
      {/* Top App Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b1e3a]">
        <div className="mx-auto max-w-7xl px-4 py-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          {/* Left: Brand — a moldura é a da ÁREA atual (ver area/brand acima) */}
          <Link href={brand.href} className="flex items-center gap-2 min-w-0">
            <div className="h-9 w-9 shrink-0 rounded-xl border border-white/15 bg-white/10 flex items-center justify-center overflow-hidden">
              {/* ✅ Your logo in public/home/logo.svg */}
              <img
                src="/home/logo.svg"
                alt={brand.alt}
                className="h-6 w-6 object-contain"
              />
            </div>

            <div className="leading-tight min-w-0">
              <div className="text-sm font-semibold text-white">{brand.wordmark}</div>
              {brand.sub && (
                <div className="text-[11px] text-white/60 truncate">
                  {brand.sub}
                </div>
              )}
            </div>
          </Link>

          {/* Right: Actions */}
          <div className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2 min-w-0">
            <NotificationMailbox />

            {/* Ranking por licença (Charles, 30/nov/2026): UM ícone de
                troféu, UM destino — a placa Top 10 de mérito. */}
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="h-10 text-white/80 hover:text-white hover:bg-white/10"
            >
              <Link href={ROUTES.ranking} aria-label={t('rkTitle')}>
                <Trophy className="h-4 w-4" />
              </Link>
            </Button>

            <WorldsMenu area={area} />

            <Button
              variant="ghost"
              size="sm"
              asChild
              className="h-10 text-white/80 hover:text-white hover:bg-white/10"
            >
              <Link href={ROUTES.account}>
                <User className="h-4 w-4 mr-1" />
                {t('myAccount')}
              </Link>
            </Button>

            <LanguageSwitcher />

            <LogoutButton />
          </div>
        </div>
      </header>

      <Separator />

      {/* Main App Content — Fase 2 da reorganização (16/dez/2026): o
          contentor mantém max-w-7xl (AD-02 intacta); dentro dele, a
          barra lateral das prateleiras + My Hangar (AppSidebar —
          navegação ADITIVA: cabeçalho, guarda de sessão e Lobby
          intactos; a sidebar omite-se sozinha em /app/admin) e o
          conteúdo na coluna flexível. */}
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="lg:flex lg:items-start lg:gap-6">
          <AppSidebar />
          <main className="min-w-0 flex-1">{children}</main>
        </div>
      </div>
    </div>
  );
}
