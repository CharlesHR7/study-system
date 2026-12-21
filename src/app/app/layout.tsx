'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  User,
  Mail,
  ChevronDown,
  Settings,
  CreditCard,
  Award,
  LogOut,
  Check,
  PanelLeft,
} from 'lucide-react';

import { ROUTES } from '@/lib/routes';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import AppSidebar from '@/components/layout/AppSidebar';
import NameChoiceGate from '@/components/merit/NameChoiceGate';
import { LANGS, useLang, type Lang } from '@/lib/i18n';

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

// Etapa 1 do redesign (16/dez/2026, aprovação do dono — "Manda ver" /
// "Aprovado"; mock conta.html + mapa "uma função, uma casa principal"):
// o cabeçalho enxuto carrega SÓ funções globais — marca contextual da
// área, caixa de correspondência (única casa, com o selo fora de
// qualquer menu), botão compacto de idioma e o avatar. Saíram: o menu
// Worlds (a navegação global canónica é a sidebar), o troféu do
// ranking (vive em Community & Resources), a fileira de 4 botões de
// idioma, o botão "My Account" e o Logout do cabeçalho — o Sign Out
// vive SÓ no painel do avatar.

// Nomes das línguas na própria língua (padrão de selector de idioma —
// não são texto de interface traduzível).
const LANG_FULL: Record<Lang, string> = {
  en: 'English',
  pt: 'Português',
  es: 'Español',
  fr: 'Français',
};

function CompactLanguageMenu() {
  const { t, lang, setLang } = useLang();
  const current = LANGS.find((l) => l.code === lang) ?? LANGS[0];
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-10 text-white/80 hover:text-white hover:bg-white/10"
          aria-label={t('hdrLanguage')}
        >
          <span className="text-xs font-bold">{current.label}</span>
          <ChevronDown className="h-3.5 w-3.5 ml-0.5 opacity-70" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-44">
        {LANGS.map(({ code }) => (
          <DropdownMenuItem
            key={code}
            onSelect={() => setLang(code)}
            className={code === lang ? 'font-semibold text-[#0b1e3a]' : undefined}
          >
            {LANG_FULL[code]}
            {code === lang && <Check className="ml-auto h-4 w-4" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function initialsOf(name: string | null, email: string): string {
  const source = (name && name.trim()) || email.split('@')[0] || '';
  const parts = source.replace(/[._-]+/g, ' ').split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

// Painel do avatar (molde Google, mock conta.html): bloco de
// identidade + atalhos para as secções da conta + o ÚNICO Sign Out
// da moldura do app. A identidade vem de /api/me/profile (a rota
// leve que devolve username/email da sessão); sem rede, o painel
// degrada para o email desconhecido sem esconder os atalhos.
function AvatarMenu() {
  const { t } = useLang();
  const router = useRouter();
  const pathname = usePathname();
  const [identity, setIdentity] = React.useState<{
    name: string | null;
    email: string;
  } | null>(null);
  const [signingOut, setSigningOut] = React.useState(false);

  React.useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/me/profile', { cache: 'no-store' });
        if (!alive || !res.ok) return;
        const j = await res.json().catch(() => null);
        if (!alive || !j?.ok || !j.user) return;
        setIdentity({
          name: j.user.username ?? null,
          email: String(j.user.email ?? ''),
        });
      } catch {
        // sem rede — o avatar fica com as iniciais de recurso
      }
    })();
    return () => {
      alive = false;
    };
  }, [pathname]);

  // Sign out com a lógica EXACTA do antigo LogoutButton do cabeçalho
  // (POST /api/auth/logout → landing + refresh) — agora só aqui.
  async function onSignOut() {
    if (signingOut) return;
    setSigningOut(true);
    await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
    }).catch(() => {});
    setSigningOut(false);
    router.push(ROUTES.landing);
    router.refresh();
  }

  // Enquanto a identidade carrega, o avatar mostra o ícone de conta —
  // nunca "…" (QA logado, 21/dez/2026 — P1-E).
  const initials = identity ? initialsOf(identity.name, identity.email) : null;
  const displayName = identity?.name || identity?.email || '';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-10 w-10 rounded-full p-0 hover:bg-white/10"
          aria-label={t('myAccount')}
          title={displayName || undefined}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f59e0b] text-[13px] font-bold text-[#0b1e3a]">
            {initials ?? <User className="h-4 w-4" />}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-64">
        <div className="flex items-center gap-3 px-2 py-2">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f59e0b] text-sm font-bold text-[#0b1e3a]">
            {initials ?? <User className="h-5 w-5" />}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-[#0d213f]">
              {identity?.name || '—'}
            </span>
            <span className="block truncate text-xs text-[#64748b]">
              {identity?.email || ''}
            </span>
          </span>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={ROUTES.account}>
            <User className="mr-2 h-4 w-4" /> {t('hdrProfile')}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href={ROUTES.account}>
            <Settings className="mr-2 h-4 w-4" /> {t('hdrSettings')}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/app/account#billing">
            <CreditCard className="mr-2 h-4 w-4" /> {t('hdrBilling')}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/app/account#achievements">
            <Award className="mr-2 h-4 w-4" /> {t('hdrAchievements')}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={(e) => {
            e.preventDefault();
            onSignOut();
          }}
          disabled={signingOut}
        >
          <LogOut className="mr-2 h-4 w-4" />
          {signingOut ? t('sbSigningOut') : t('sbSignOut')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// Botão de recolher/expandir a barra lateral (pedido do dono,
// 16/dez/2026: "que ela tenha uma função de abrir e fechar para o
// lado, igual aqui na aba que converso contigo — livra a área de
// visão do usuário, evita distrações na hora do estudo"). O estado e
// a persistência vivem no AppLayout (abaixo); aqui só apresentação.
//
// Ajustes do mesmo dia (feedback do dono, 17:47):
//  1. "esse icone de esconder a side bar nao ficou tao intuitivo" —
//     o glifo sozinho (PanelLeftClose/Open a trocar conforme o
//     estado) lia-se como um símbolo críptico, não como um botão.
//     Agora o controlo tem tratamento de botão — borda visível,
//     fundo subtil, área de toque confortável e estado hover — um
//     ÚNICO ícone de painel (PanelLeft, que se lê como "barra
//     lateral" nos dois estados) e o rótulo visível "Menu" ao lado:
//     ninguém tem de adivinhar. O estado continua a ler-se no
//     movimento da própria barra e no aria-expanded; os rótulos
//     acessíveis Hide/Show (sbCollapse/sbExpand) mantêm-se.
//  2. "devíamos mover ele pra perto da barra lateral" — o botão
//     SAIU do cabeçalho e vive agora no TOPO DA ZONA DA BARRA,
//     colado por cima do cartão da AppSidebar (ver a montagem no
//     AppLayout): o olho liga o botão à barra que ele controla.
//     A zona é sticky em desktop, por isso o botão acompanha a
//     barra na rolagem e fica SEMPRE visível, aberta ou fechada —
//     fechada, a zona encolhe para a largura do botão, que fica no
//     mesmo sítio à esquerda, pronto a trazê-la de volta. Só desktop
//     (lg:): no móvel a barra já vive atrás do botão Menu do
//     próprio painel. Como a zona é clara (fundo da página), o
//     tratamento do botão usa a cromagem do cartão da barra.
const SIDEBAR_STORAGE_KEY = 'h101.sidebar.collapsed';

function SidebarToggle({
  collapsed,
  onToggle,
}: {
  collapsed: boolean;
  onToggle: () => void;
}) {
  const { t } = useLang();
  const label = collapsed ? t('sbExpand') : t('sbCollapse');
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onToggle}
      aria-expanded={!collapsed}
      aria-label={label}
      title={label}
      className="h-10 shrink-0 gap-2 rounded-xl border border-[#d7dee8] bg-white px-3 text-sm font-semibold text-[#0d213f] shadow-sm hover:bg-[#eef1f5] hover:text-[#0d213f]"
    >
      <PanelLeft className="h-5 w-5" />
      <span>{t('sbMenu')}</span>
    </Button>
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

  // Barra lateral recolhível (desktop): aberta por omissão; a
  // escolha do aluno persiste NESTE aparelho (localStorage — é uma
  // preferência da moldura, não um dado de conta) e é lida num
  // efeito, depois da primeira pintura, para não haver desencontro
  // de hidratação com o HTML do servidor (que nasce aberta).
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  React.useEffect(() => {
    try {
      if (window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === '1') {
        setSidebarCollapsed(true);
      }
    } catch {
      // sem storage disponível — a barra fica aberta
    }
  }, []);
  function toggleSidebar() {
    const next = !sidebarCollapsed;
    setSidebarCollapsed(next);
    try {
      window.localStorage.setItem(SIDEBAR_STORAGE_KEY, next ? '1' : '0');
    } catch {
      // a preferência simplesmente não persiste neste aparelho
    }
  }
  const isAdminArea = pathname?.startsWith('/app/admin') ?? false;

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
  //   /app (a ante-sala), /app/admin, /app/account, /app/news,
  //   /app/history e /app/cases (vida editorial) → HANGAR 101 (a casa e os serviços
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
          pathname?.startsWith('/app/cases') ||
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
      {/* Escolha obrigatória do nome nos rankings (19/dez/2026):
          ecrã rápido de um toque no próximo login de quem nunca escolheu. */}
      <NameChoiceGate />
      {/* Top App Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b1e3a]">
        <div className="mx-auto max-w-7xl px-4 py-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          {/* Left: Brand — a moldura é a da ÁREA atual (ver
              area/brand acima). O botão da barra lateral já NÃO vive
              aqui: mudou-se para o topo da zona da barra (feedback do
              dono, 16/dez/2026 17:47 — ver SidebarToggle acima). */}
          <div className="flex items-center gap-1.5 min-w-0">
            <Link href={brand.href} className="flex items-center gap-2 min-w-0">
            <div className="h-9 w-9 shrink-0 rounded-xl border border-white/15 bg-white/10 flex items-center justify-center overflow-hidden">
              {/* ✅ Your logo in public/logo.png */}
              <img
                src="/logo.png"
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
          </div>

          {/* Right: Actions — Etapa 1 do redesign: SÓ funções globais
              (caixa de correspondência, idioma compacto, avatar). O
              ranking vive em Community & Resources; a navegação entre
              áreas vive na sidebar; identidade/conta/Sign Out vivem no
              painel do avatar. */}
          <div className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2 min-w-0">
            <NotificationMailbox />

            <CompactLanguageMenu />

            <AvatarMenu />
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
        <div
          className={`lg:flex lg:items-start ${sidebarCollapsed ? 'lg:gap-0' : 'lg:gap-6'}`}
        >
          {/* Zona da barra lateral (desktop): o botão de recolher
              fica COLADO ao topo da barra que controla (feedback do
              dono, 16/dez/2026 17:47), dentro de um invólucro sticky
              que acompanha a barra na rolagem — o botão está sempre
              visível, nos dois estados, e nunca dentro do elemento
              que recolhe. Fechada a barra, o invólucro encolhe para a
              largura do botão, que fica no mesmo sítio à esquerda.
              Em /app/admin não há botão (casca própria; a AppSidebar
              também se omite sozinha). No móvel o invólucro é um
              bloco normal e só o painel da AppSidebar aparece. */}
          {/* contents no móvel: o botão Menu sticky da AppSidebar
              precisa de um ancestral com a altura da página inteira
              para acompanhar a rolagem; em desktop a zona volta a
              ser o bloco sticky de sempre. */}
          <div className="contents lg:block lg:sticky lg:top-24 lg:shrink-0">
            {!isAdminArea && (
              <div className="mb-3 hidden lg:block">
                <SidebarToggle collapsed={sidebarCollapsed} onToggle={toggleSidebar} />
              </div>
            )}
            <AppSidebar collapsed={sidebarCollapsed} />
          </div>
          <main className="min-w-0 flex-1">{children}</main>
        </div>
      </div>
    </div>
  );
}
