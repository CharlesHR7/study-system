'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Home, Menu } from 'lucide-react';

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
      {/* Sem truncate (QA logado, 21/dez/2026 — P2.11): rótulos longos
          ("Os meus espaços de apre…") cortavam a meio da palavra; o
          texto quebra em duas linhas e respira. */}
      <span className="min-w-0 leading-snug">{item.label}</span>
    </Link>
  );
}

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const { t } = useLang();
  const pathname = usePathname() ?? '';

  // Etapa 1 do redesign (16/dez/2026): a caixa de correspondência e o
  // Sign out SAÍRAM da zona My Hangar — a caixa vive SÓ no envelope do
  // cabeçalho e o Sign out SÓ no painel do avatar ("uma função, uma
  // casa principal"). O fetch de não lidos e a lógica de logout que
  // aqui viviam foram removidos com os itens; nada mais muda nesta
  // etapa (a zona pessoal é substituída pela rota My Hangar na
  // Etapa 2).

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
      // 19/dez/2026 (Charles): a antiga prateleira 05 divide-se em
      // duas — a revista editorial e a casa/comunidade.
      id: 'magazine',
      titleKey: 'shMagazine',
      tag: 'SHELF 05',
      items: [
        { label: 'History of Aviation', href: ROUTES.history },
        { label: 'Aviation News', href: ROUTES.news },
        { label: 'Investigation Cases', href: ROUTES.cases },
      ],
    },
    {
      id: 'house',
      titleKey: 'shHouseTitle',
      tag: 'SHELF 06',
      items: [
        { label: 'Hub One', href: ROUTES.hubOne },
        { label: t('rkTitle'), href: ROUTES.ranking },
        { label: t('sbForum'), href: ROUTES.forum },
        { label: 'Reference Library', href: ROUTES.library },
      ],
    },
    {
      // 19/dez/2026 (Charles): prateleira própria do curso de inglês,
      // a ligar às 2 lições de amostra públicas.
      id: 'english',
      titleKey: 'shEnglish',
      tag: 'SHELF 07',
      items: [
        { label: 'English for Mechanics', href: ROUTES.english },
      ],
    },
    {
      // 20/dez/2026 (Charles): prateleira própria do Math for
      // Mechanics, espelho da Shelf 07 do inglês.
      id: 'math',
      titleKey: 'shMath',
      tag: 'SHELF 08',
      items: [
        { label: 'Math for Mechanics', href: ROUTES.math },
      ],
    },
    {
      // 20/dez/2026 (Charles): prateleira própria do Metrology for
      // Mechanics, espelho da Shelf 08 do Math.
      id: 'metrology',
      titleKey: 'shMetrology',
      tag: 'SHELF 09',
      items: [
        { label: 'Metrology for Mechanics', href: ROUTES.metrology },
      ],
    },
  ];

  // Etapa 2 do redesign (16/dez/2026): a zona My Hangar passa a ser a
  // rota real — "My learning spaces" → /app/my-hangar + os espaços
  // ACTIVOS do aluno (da MESMA read-model da Student Home, via
  // /api/me/spaces; o servidor limita a 6 e a lista completa vive na
  // rota). Os duplicados pessoais antigos (Medals & progress, My
  // plans, Account) saíram: a casa deles é a página da conta / painel
  // do avatar. O Ranking vive na Shelf 06 (The House).
  const [mySpaces, setMySpaces] = React.useState<SideItem[]>([]);
  React.useEffect(() => {
    let alive = true;
    fetch('/api/me/spaces')
      .then((r) => r.json())
      .then((j) => {
        if (!alive || !j?.ok || !Array.isArray(j.spaces)) return;
        setMySpaces(j.spaces.map((sp: { name: string; home: string }) => ({ label: sp.name, href: sp.home })));
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const myHangar: SideItem[] = [
    { label: t('sbMySpaces'), href: ROUTES.myHangar },
    ...mySpaces,
  ];

  const houseHelp: SideItem[] = [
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

      {/* My Hangar — o índice de espaços do aluno (rota real) */}
      <div>
        <GroupHead title={t('sbMyHangar')} tag="SPACES" />
        <div className="space-y-0.5">
          {myHangar.map((item) => (
            <ItemLink key={`hangar:${item.href}:${item.label}`} item={item} pathname={pathname} />
          ))}
        </div>
      </div>

      {/* Recursos da casa — Instruções + Ajuda, grupo final pequeno */}
      <div className="mt-5">
        <GroupHead title={t('chResources')} tag={t('sbTagHouse')} />
        <div className="space-y-0.5">
          {houseHelp.map((item) => (
            <ItemLink key={`house:${item.href}:${item.label}`} item={item} pathname={pathname} />
          ))}
        </div>
      </div>
    </nav>
  );
}

export default function AppSidebar({ collapsed = false }: { collapsed?: boolean }) {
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
      {/* Móvel: botão Menu FIXO sob o cabeçalho (sticky) + painel em
          OVERLAY com rolagem interna. Antes o painel vivia no fluxo:
          abrir o menu empurrava destaques e conteúdo vários ecrãs
          para baixo e o botão perdia-se na rolagem — "os destaques
          tavam perturbando a vista dos menus" (dono, 19/dez/2026,
          no telemóvel). Agora o botão fica sempre visível/tocável
          sob o cabeçalho, o painel abre POR CIMA do conteúdo sem
          deslocar nada, e a lista longa rola dentro do próprio
          painel. Desktop intacto. */}
      <div className="sticky top-[4.25rem] z-20 mb-4 lg:hidden">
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
          <div className="absolute inset-x-0 top-full z-20 mt-2 max-h-[calc(100dvh-10rem)] overflow-y-auto overscroll-contain rounded-[24px] border border-[#d7dee8] bg-white p-4 shadow-xl">
            <SidebarNav onNavigate={() => setMobileOpen(false)} />
          </div>
        )}
      </div>

      {/* Desktop: cartão sticky à esquerda do conteúdo. Recolhível
          (pedido do dono, 16/dez/2026 — "uma função de abrir e fechar
          para o lado, igual à aba da conversa", para libertar a área
          de estudo): o estado vive no layout (o botão vive no topo
          da zona da barra, colado por cima deste cartão — mudança de
          sítio a pedido do dono, 17:47 do mesmo dia) e chega por
          prop. Fechada, a
          casca anima a largura para 0 e o cartão desliza para fora;
          o conteúdo interior mantém os 264px (não espreme durante a
          animação) e fica inert — fora da ordem de tabulação e da
          árvore de acessibilidade. Aberta, é exactamente o cartão de
          sempre (paridade de destinos intacta). */}
      {/* QA logado, 21/dez/2026 (P2.13): o invólucro no layout já é
          sticky (top-24) e contém o botão SidebarToggle ACIMA deste
          cartão; com o sticky próprio também activo em desktop, o
          cartão deslizava dentro do invólucro até à altura do botão
          e a pílula "Menu" cortava o topo da sidebar. Correção: em
          lg o top do sticky próprio é neutralizado (lg:top-auto) —
          quem fixa a zona é o invólucro, o cartão acompanha sem
          deslizar por cima do botão — e a altura máxima conta com
          o botão. As classes base ficam (o sticky continua a ser o
          mecanismo em qualquer contexto sem invólucro). */}
      <aside
        aria-label={t('sbMyHangar')}
        aria-hidden={collapsed || undefined}
        className={`sticky top-24 hidden shrink-0 overflow-hidden transition-all duration-300 ease-in-out lg:top-auto lg:block ${
          collapsed ? 'w-0 opacity-0' : 'w-[264px] opacity-100'
        }`}
      >
        <div
          inert={collapsed}
          className={`max-h-[calc(100dvh-11rem)] w-[264px] overflow-y-auto rounded-[24px] border border-[#d7dee8] bg-white p-4 shadow-sm transition-transform duration-300 ease-in-out ${
            collapsed ? '-translate-x-6' : 'translate-x-0'
          }`}
        >
          <SidebarNav />
        </div>
      </aside>
    </>
  );
}
