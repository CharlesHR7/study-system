'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ChevronDown, Home, LogOut, Mail, Menu } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang, type DictKey } from '@/lib/i18n';
import { FAMILIES, getFamily } from '@/lib/families';
import { FAM_COURSES } from '@/lib/fam/courses';

/* ------------------------------------------------------------------ */
/* Barra lateral do aluno (Fase 2 da reorganização, despacho do       */
/* proprietário 16/dez/2026 — "Despacha a Fase 2 (área interna)",     */
/* autorização expressa de execução no repositório às 14:07 CST).     */
/*                                                                    */
/* A área interna passa a ter o MESMO mapa da montra pública: as 5    */
/* prateleiras aprovadas na Fase 1 (ordem e nomes iguais), seguidas   */
/* da zona pessoal "My Hangar". É APRESENTAÇÃO E NAVEGAÇÃO apenas:    */
/* nenhuma rota muda, nenhum acesso muda, nenhum dado muda — cada     */
/* destino do inventário ANTES (cabeçalho + Lobby + ChooserDoors)     */
/* continua alcançável, em paridade ou menos cliques (guarda:         */
/* scripts/test-site-reorg-phase2.mjs). O cabeçalho, a guarda de      */
/* sessão e o Lobby ficam INTOCADOS — isto é navegação ADITIVA.       */
/*                                                                    */
/* Os itens de curso/família saem dos REGISTOS (FAMILIES /            */
/* FAM_COURSES), como na cromagem pública: lançar um curso acende o   */
/* item sem tocar neste ficheiro. A sidebar NÃO se renderiza em       */
/* /app/admin (área própria, fora do âmbito "aluno").                 */
/* ------------------------------------------------------------------ */

interface SideItem {
  label: string;
  href: string;
  /** Selo numérico (não lidos da caixa de correspondência). */
  badge?: number;
  /** Ícone opcional à esquerda (só casa e caixa, como no mock). */
  icon?: 'mail';
}

interface SideGroup {
  id: string;
  titleKey?: DictKey;
  title?: string;
  /** Etiqueta mono à direita do cabeçalho do grupo (mock aprovado). */
  tag: string;
  items: SideItem[];
  subs?: SideItem[];
}

function isActive(pathname: string, href: string): boolean {
  const path = href.split('#')[0];
  if (!path.startsWith('/app')) return false;
  if (path === '/app') return pathname === '/app';
  return pathname === path || pathname.startsWith(`${path}/`);
}

function GroupHead({ title, tag }: { title: string; tag: string }) {
  return (
    <div className="mb-1.5 flex items-baseline justify-between px-3">
      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0d213f]">
        {title}
      </span>
      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
        {tag}
      </span>
    </div>
  );
}

function ItemLink({
  item,
  pathname,
  sub = false,
}: {
  item: SideItem;
  pathname: string;
  sub?: boolean;
}) {
  const active = isActive(pathname, item.href);
  if (sub) {
    return (
      <Link
        href={item.href}
        aria-current={active ? 'page' : undefined}
        className={`block rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition ${
          active
            ? 'font-bold text-[#92400e]'
            : 'text-[#64748b] hover:bg-[#f7f8fa] hover:text-[#0d213f]'
        }`}
      >
        {item.label}
      </Link>
    );
  }
  return (
    <Link
      href={item.href}
      aria-current={active ? 'page' : undefined}
      className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition ${
        active
          ? 'bg-[#fef3c7] text-[#92400e] shadow-[inset_3px_0_0_0_#f59e0b]'
          : 'text-[#475569] hover:bg-[#f7f8fa] hover:text-[#0d213f]'
      }`}
    >
      {item.icon === 'mail' && <Mail className="h-4 w-4 shrink-0" />}
      <span className="min-w-0 truncate">{item.label}</span>
      {item.badge != null && item.badge > 0 && (
        <span className="ml-auto flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#f59e0b] px-1.5 text-[10.5px] font-bold text-white">
          {item.badge}
        </span>
      )}
    </Link>
  );
}

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const { t } = useLang();
  const pathname = usePathname() ?? '';
  const router = useRouter();
  const [unread, setUnread] = React.useState(0);
  const [signingOut, setSigningOut] = React.useState(false);

  // Selo de não lidos da caixa de correspondência — MESMO fetch do
  // cabeçalho do app (NotificationMailbox em src/app/app/layout.tsx):
  // envelope sempre visível, selo âmbar, atualiza a cada navegação.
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
        // sem rede — o item fica, só o selo não atualiza
      }
    })();
    return () => {
      alive = false;
    };
  }, [pathname]);

  // Sign out com a lógica EXACTA do LogoutButton do cabeçalho
  // (POST /api/auth/logout → landing + refresh) — mesmo comportamento,
  // segunda porta.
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

  const licenceFamilies = FAMILIES.filter((f) => f.id !== 'fam');
  const famCourses = FAM_COURSES.filter((c) => c.category === 'fam');
  const trainingCourses = FAM_COURSES.filter((c) => c.category === 'training');

  const groups: SideGroup[] = [
    {
      id: 'exams',
      titleKey: 'shExams',
      tag: 'SHELF 01',
      items: licenceFamilies.map((f) => ({
        label: f.name,
        href: f.homeRoute!,
      })),
      subs: [
        { label: t('sbSheets'), href: ROUTES.compassSheets },
        { label: t('rcTitle'), href: '/app/easa/readiness' },
      ],
    },
    {
      id: 'fam',
      titleKey: 'shFam',
      tag: 'SHELF 02',
      items: [{ label: getFamily('fam').name, href: ROUTES.fam }],
      subs: famCourses.map((c) => ({
        label: c.aircraft,
        href: ROUTES.famCourse(c.slug),
      })),
    },
    {
      id: 'training',
      titleKey: 'shTraining',
      tag: 'SHELF 03',
      items: [{ label: t('trChip'), href: ROUTES.training }],
      subs: trainingCourses.map((c) => ({
        label: c.title,
        href: `/app/training/${c.slug}`,
      })),
    },
    {
      id: 'career',
      titleKey: 'shCareer',
      tag: 'SHELF 04',
      items: [
        { label: t('hmProfLog'), href: ROUTES.logbook },
        { label: t('baTitle'), href: ROUTES.becomeAme },
        { label: t('bpTitle'), href: ROUTES.becomeAp },
        { label: t('bmTitle'), href: ROUTES.becomeMma },
        { label: t('shConsultT'), href: ROUTES.feedback },
      ],
    },
    {
      id: 'house',
      titleKey: 'shHouseTitle',
      tag: 'SHELF 05',
      items: [
        { label: 'Hub One', href: ROUTES.hubOne },
        { label: t('sbForum'), href: ROUTES.forum },
        { label: 'History of Aviation', href: ROUTES.history },
        { label: 'Aviation News', href: ROUTES.news },
        { label: 'Reference Library', href: ROUTES.library },
      ],
    },
  ];

  const myHangar: SideItem[] = [
    { label: t('ntTitle'), href: ROUTES.notifications, badge: unread, icon: 'mail' },
    { label: t('rkTitle'), href: ROUTES.ranking },
    { label: t('sbMedals'), href: ROUTES.account },
    { label: t('myPlans'), href: ROUTES.plans },
    { label: t('hmProfLog'), href: ROUTES.logbook },
    { label: t('myAccount'), href: ROUTES.account },
    { label: t('pgAppInstructions'), href: ROUTES.instructions },
    { label: t('pgSupportHelp'), href: ROUTES.help },
  ];

  return (
    <nav aria-label={t('sbMyHangar')} onClick={onNavigate}>
      {/* Casa — o Lobby continua a ser o porteiro */}
      <Link
        href={ROUTES.appHome}
        aria-current={pathname === '/app' ? 'page' : undefined}
        className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-[15px] font-bold transition ${
          pathname === '/app'
            ? 'border-[#f59e0b] bg-[#fff8e6] text-[#92400e]'
            : 'border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] hover:bg-[#eef1f5]'
        }`}
      >
        <Home className="h-4.5 w-4.5 shrink-0" />
        {t('sbHome')}
      </Link>

      {groups.map((g) => (
        <div key={g.id} className="mt-5">
          <GroupHead title={g.titleKey ? t(g.titleKey) : g.title!} tag={g.tag} />
          <div className="space-y-0.5">
            {g.items.map((item) => (
              <ItemLink key={`${g.id}:${item.href}:${item.label}`} item={item} pathname={pathname} />
            ))}
          </div>
          {g.subs && g.subs.length > 0 && (
            <div className="mb-1 ml-4 mt-1 border-l border-dashed border-[#d7dee8] pl-2">
              {g.subs.map((item) => (
                <ItemLink
                  key={`${g.id}:sub:${item.href}`}
                  item={item}
                  pathname={pathname}
                  sub
                />
              ))}
            </div>
          )}
        </div>
      ))}

      <div className="mx-1.5 mb-1 mt-6 h-px bg-[#d7dee8]" />

      {/* My Hangar — as coisas do próprio aluno */}
      <div>
        <GroupHead title={t('sbMyHangar')} tag="ACCOUNT" />
        <div className="space-y-0.5">
          {myHangar.map((item) => (
            <ItemLink key={`hangar:${item.href}:${item.label}`} item={item} pathname={pathname} />
          ))}
          <button
            type="button"
            onClick={onSignOut}
            disabled={signingOut}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-semibold text-[#475569] transition hover:bg-[#f7f8fa] hover:text-[#0d213f] disabled:opacity-60"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {signingOut ? t('sbSigningOut') : t('sbSignOut')}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default function AppSidebar() {
  const { t } = useLang();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  // Fecha o painel móvel a cada navegação.
  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // A área de administração tem casca própria — fora do âmbito "aluno".
  if (pathname?.startsWith('/app/admin')) return null;

  return (
    <>
      {/* Móvel: botão + painel recolhível acima do conteúdo */}
      <div className="mb-4 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          className="flex w-full items-center gap-2 rounded-2xl border border-[#d7dee8] bg-white px-4 py-3 text-sm font-bold text-[#0d213f] shadow-sm"
        >
          <Menu className="h-4 w-4" />
          {t('sbMenu')}
          <ChevronDown
            className={`ml-auto h-4 w-4 transition ${mobileOpen ? 'rotate-180' : ''}`}
          />
        </button>
        {mobileOpen && (
          <div className="mt-2 rounded-[24px] border border-[#d7dee8] bg-white p-4 shadow-sm">
            <SidebarNav onNavigate={() => setMobileOpen(false)} />
          </div>
        )}
      </div>

      {/* Desktop: cartão sticky à esquerda do conteúdo */}
      <aside
        aria-label={t('sbMyHangar')}
        className="sticky top-24 hidden max-h-[calc(100vh-7.5rem)] w-[264px] shrink-0 overflow-y-auto rounded-[24px] border border-[#d7dee8] bg-white p-4 shadow-sm lg:block"
      >
        <SidebarNav />
      </aside>
    </>
  );
}
