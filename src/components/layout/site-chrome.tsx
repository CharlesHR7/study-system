'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, Mail, Menu, Newspaper, User, X } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang, LanguageSwitcher, type DictKey } from '@/lib/i18n';
import { FAMILIES, getFamily } from '@/lib/families';
import { FAM_COURSES } from '@/lib/fam/courses';
import type { FunnelShelf } from '@/lib/funnel';
import { FunnelClickTracker } from '@/components/analytics/FunnelClickTracker';

import { Button } from '@/components/ui/button';

const SUPPORT_URL = process.env.NEXT_PUBLIC_SUPPORT_URL;

// Envelope da caixa de correspondência — MESMO comportamento do cabeçalho
// do app (src/app/app/layout.tsx), replicado aqui porque as páginas
// públicas não vivem dentro da casca do app: ícone de envelope sempre
// visível pra quem tem sessão, selo âmbar com o nº de NÃO lidos,
// atualizado a cada navegação. Só é montado quando há sessão.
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
      <Link href={ROUTES.notifications} aria-label={t('ntTitle')}>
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

/* ------------------------------------------------------------------ */
/* Navegação por prateleiras (Fase 1 da reorganização, decisões do    */
/* proprietário 16/dez/2026): o cabeçalho público passa a ser o mapa  */
/* do site — 5 prateleiras na ordem aprovada, cada uma a apontar para */
/* a secção da landing e para os destinos reais que já existem.       */
/* NENHUM URL novo: âncoras da landing + rotas actuais. Os cliques    */
/* levam data-funnel-shelf/target (D6 — o tracker delegado grava o    */
/* shelf_click).                                                      */
/* ------------------------------------------------------------------ */

interface ShelfItem {
  label: string;
  href: string;
  target: string;
}
interface Shelf {
  id: FunnelShelf;
  labelKey: DictKey;
  href: string;
  items: ShelfItem[];
}

function useShelves(): Shelf[] {
  const { t } = useLang();
  const licenceFamilies = FAMILIES.filter((f) => f.id !== 'fam');
  const famCourses = FAM_COURSES.filter((c) => c.category === 'fam');
  const trainingCourses = FAM_COURSES.filter((c) => c.category === 'training');
  return [
    {
      id: 'exams',
      labelKey: 'shExams',
      href: '/#exams',
      items: [
        ...licenceFamilies.map((f) => ({
          label: f.name,
          href: `${ROUTES.pricing}#${f.id}`,
          target: f.id,
        })),
        { label: 'Sample Quiz', href: ROUTES.sampleQuiz, target: 'sample-quiz' },
      ],
    },
    {
      id: 'fam',
      labelKey: 'shFam',
      href: '/#fam',
      items: [
        {
          label: getFamily('fam').name,
          href: `${ROUTES.pricing}#fam`,
          target: 'fam-overview',
        },
        ...famCourses.map((c) => ({
          label: c.aircraft,
          href: `${ROUTES.pricing}#fam`,
          target: c.slug,
        })),
      ],
    },
    {
      id: 'training',
      labelKey: 'shTraining',
      href: '/#training',
      items: trainingCourses.map((c) => ({
        label: c.title,
        href: `/app/training/${c.slug}`,
        target: c.slug,
      })),
    },
    {
      id: 'career',
      labelKey: 'shCareer',
      href: '/#career',
      items: [
        { label: t('baTitle'), href: ROUTES.becomeAme, target: 'guide-ame' },
        { label: t('bpTitle'), href: ROUTES.becomeAp, target: 'guide-ap' },
        { label: t('bmTitle'), href: ROUTES.becomeMma, target: 'guide-mma' },
        { label: t('hmProfLog'), href: ROUTES.pricing, target: 'logbook' },
      ],
    },
    {
      id: 'house',
      labelKey: 'shHouse',
      href: '/#house',
      items: [
        { label: 'Aviation Magazine', href: ROUTES.aviationHome, target: 'magazine' },
        { label: 'Hub One', href: ROUTES.hubOne, target: 'hub' },
        { label: 'History of Aviation', href: ROUTES.publicHistory, target: 'history' },
        { label: 'Aviation News', href: ROUTES.publicNews, target: 'news' },
        { label: 'Investigation Cases', href: ROUTES.publicCases, target: 'cases' },
        { label: 'Reference Library', href: ROUTES.library, target: 'library' },
        { label: 'Part-66 Handbook', href: ROUTES.handbook, target: 'handbook' },
        { label: t('shRankT'), href: ROUTES.ranking, target: 'ranking' },
      ],
    },
  ];
}

/**
 * SiteHeader / SiteFooter — the shared public chrome.
 * Navy is used ONLY as these bookends — page content lives on the light
 * blueprint background between them.
 *
 * Fase 1 (16/dez/2026): a navegação de texto (Pricing/Instructions/
 * About/Help) dá lugar aos 5 menus de prateleira aprovados pelo dono;
 * Instructions/About/Help descem para o rodapé. O comportamento de
 * sessão NÃO muda:
 *
 * Session-aware (owner-approved Option A, Etapa C, 4 Dec 2026): with a
 * valid session the Entrar/Criar conta buttons give way to "Voltar ao
 * Lobby", account access and the mailbox envelope — the same actions the
 * app header offers. Without a session the guest header renders the
 * sign-in/create actions. Pages that already resolve the session
 * server-side pass it in via the `signedIn` prop (no new server-side
 * resolution anywhere); the other pages leave the prop undefined and
 * the header asks the session endpoint client-side, like the app
 * shell's session guard does.
 */
export function SiteHeader({ signedIn: signedInProp }: { signedIn?: boolean }) {
  const { t } = useLang();
  const shelves = useShelves();
  const [signedIn, setSignedIn] = React.useState(!!signedInProp);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  // Session check for the pages that do NOT resolve the session
  // server-side. Mirrors the session guard in src/app/app/layout.tsx:
  // ask the endpoint the app already exposes (/api/auth/me — 200 for a
  // live session, 401 for a missing/expired/dead one). Fail-soft: a
  // network failure or any unexpected status leaves the header in the
  // guest state — a public page must never break or mislead because a
  // session fetch failed. When the page passes `signedIn`, the server
  // already answered and this fetch is skipped entirely.
  React.useEffect(() => {
    if (signedInProp !== undefined) return;
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/auth/me', { cache: 'no-store' });
        if (!alive) return;
        if (res.status === 200) setSignedIn(true);
        else if (res.status === 401) setSignedIn(false);
        // qualquer outro estado — fica como convidado (fail-soft)
      } catch {
        // offline / transient — leave the header as it is (guest)
      }
    })();
    return () => {
      alive = false;
    };
  }, [signedInProp]);
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b1e3a]">
      {/* D6: ouvinte delegado dos cliques nas prateleiras
          (data-funnel-shelf) — não renderiza nada. */}
      <FunnelClickTracker />
      {/* Correção M1 (varredura QA 22/dez/2026): a linha logótipo +
          5 prateleiras + acções não cabe abaixo de ~1280 px — o CTA
          «Create account» ficava cortado na borda em TODAS as páginas
          públicas (overflow até +88 px). Contentor alargado para
          max-w-7xl e, entre lg e xl, vale o padrão do painel móvel
          (hambúrguer): as prateleiras só entram em linha a partir
          de xl, onde a linha cabe inteira sem transbordar. */}
      <div className="mx-auto max-w-7xl px-4 py-3 flex flex-wrap lg:flex-nowrap items-center justify-between gap-2 xl:gap-3">
        <Link href={ROUTES.landing} className="flex items-center gap-3 shrink-0">
          <div className="h-10 w-10 rounded-2xl border border-white/14 bg-white/10 flex items-center justify-center overflow-hidden">
            <Image src="/logo.png" alt="HANGAR 101" width={26} height={26} priority />
          </div>

          <div className="leading-tight">
            <div className="text-sm font-semibold text-white">HANGAR 101</div>
            <div className="text-[11px] text-white/70">
              {t('hmTagline')}
            </div>
          </div>
        </Link>

        {/* Prateleiras — desktop: o nome da prateleira é um link para
            a sua secção da landing; o painel abre em hover/focus. */}
        <nav className="hidden xl:flex items-center gap-0.5 text-[13px] text-white/80 2xl:text-sm">
          {/* Catálogo no menu do topo (§8 do levantamento,
              20/dez/2026): só se chegava ao /catalog pela home e
              pelo pricing — agora é destino de primeira classe
              no chrome, ao lado das prateleiras. */}
          <Link
            href={ROUTES.catalog}
            data-funnel-shelf="house"
            data-funnel-target="catalog-menu"
            className="flex items-center gap-1 rounded-full px-2 py-2 font-semibold text-[#fbbf24] hover:bg-white/10 hover:text-[#fde68a]"
          >
            {t('nvCatalog')}
          </Link>
          {shelves.map((shelf, shelfIdx) => (
            <div key={shelf.id} className="group relative">
              <Link
                href={shelf.href}
                data-funnel-shelf={shelf.id}
                data-funnel-target="menu"
                className="flex items-center gap-1 rounded-full px-2 py-2 font-medium hover:bg-white/10 hover:text-white"
              >
                {t(shelf.labelKey)}
                <ChevronDown className="hidden h-3.5 w-3.5 shrink-0 opacity-70 transition-transform group-hover:rotate-180 2xl:block" />
              </Link>
              <div
                className={`invisible absolute top-full z-40 w-80 pt-1 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 ${
                  shelfIdx >= shelves.length - 2 ? 'right-0' : 'left-0'
                }`}
              >
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d2547] shadow-2xl">
                  {shelf.items.map((item) => (
                    <Link
                      key={item.target}
                      href={item.href}
                      data-funnel-shelf={shelf.id}
                      data-funnel-target={item.target}
                      className="block px-4 py-2.5 text-sm text-white/80 hover:bg-white/10 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher />
          {signedIn ? (
            <>
              <NotificationMailbox />
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="h-10 text-white/80 hover:text-white hover:bg-white/10 max-md:px-3 max-sm:hidden"
              >
                <Link href={ROUTES.account}>
                  <User className="h-4 w-4 mr-1" />
                  {t('myAccount')}
                </Link>
              </Button>
              <Button asChild className="rounded-full bg-[#f59e0b] text-[#111827] hover:bg-[#fbbf24] max-md:px-3 max-sm:hidden">
                <Link href={ROUTES.appHome}>{t('libBack')}</Link>
              </Button>
            </>
          ) : (
            <>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white max-md:px-3 max-sm:hidden"
              >
                <Link href={ROUTES.login}>{t('prSignIn')}</Link>
              </Button>
              <Button asChild className="rounded-full bg-[#f59e0b] text-[#111827] hover:bg-[#fbbf24] max-md:px-3">
                <Link href={ROUTES.register} className="flex items-center gap-2">
                  {t('prCreate')} <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={t('shMenu')}
            className="flex h-10 w-10 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Faixa da revista (Charles, 19/dez/2026: «ficou muito
          dificil pra quem chega encontrar o news») — a Aviation
          News vivia enterrada no menu House (desktop) e dentro do
          hamburger (telemóvel). Agora tem faixa própria, sempre
          visível sob o cabeçalho em todas as páginas públicas,
          sem tocar nos CTAs de venda. */}
      <div className="border-t border-white/10 bg-[#08172e]">
        <div className="mx-auto flex max-w-7xl items-center gap-3 overflow-x-auto whitespace-nowrap px-4 py-2 text-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f59e0b] opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f59e0b]" />
          </span>
          <Link
            href={ROUTES.publicNews}
            data-funnel-shelf="house"
            data-funnel-target="news-strip"
            className="flex shrink-0 items-center gap-1.5 font-bold text-[#fbbf24] hover:text-[#fde68a]"
          >
            <Newspaper className="h-4 w-4" />
            Aviation News
          </Link>
          <span className="hidden shrink-0 text-white/50 sm:inline">{t('mgLatest')}</span>
          <span className="shrink-0 text-white/25">·</span>
          <Link
            href={ROUTES.publicHistory}
            data-funnel-shelf="house"
            data-funnel-target="history-strip"
            className="shrink-0 font-medium text-white/75 hover:text-white"
          >
            {t('mgHistory')}
          </Link>
          <span className="shrink-0 text-white/25">·</span>
          <Link
            href={ROUTES.publicCases}
            data-funnel-shelf="house"
            data-funnel-target="cases-strip"
            className="shrink-0 font-medium text-white/75 hover:text-white"
          >
            {t('mgCases')}
          </Link>
          <Link
            href={ROUTES.aviationHome}
            data-funnel-shelf="house"
            data-funnel-target="magazine-strip"
            className="ml-auto hidden shrink-0 items-center gap-1 text-white/60 hover:text-white md:flex"
          >
            {t('mgReadFree')} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Prateleiras — mobile: painel com as 5 prateleiras agrupadas. */}
      {mobileOpen && (
        <nav className="border-t border-white/10 px-4 py-4 xl:hidden">
          {/* Ações de conta — em ecrãs <sm os botões de texto do
              cabeçalho escondem-se (não cabiam ao lado do logótipo,
              do dropdown de idioma e do hambúrguer) e vivem aqui,
              no topo do painel. */}
          <div className="mb-4 flex flex-wrap gap-2 sm:hidden">
            {signedIn ? (
              <>
                <Link
                  href={ROUTES.account}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 items-center justify-center rounded-full border border-white/25 px-4 text-sm font-medium text-white hover:bg-white/10"
                >
                  {t('myAccount')}
                </Link>
                <Link
                  href={ROUTES.appHome}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 items-center justify-center rounded-full bg-[#f59e0b] px-4 text-sm font-medium text-[#111827] hover:bg-[#fbbf24]"
                >
                  {t('libBack')}
                </Link>
              </>
            ) : (
              <>
                <Link
                  href={ROUTES.login}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 items-center justify-center rounded-full border border-white/25 px-4 text-sm font-medium text-white hover:bg-white/10"
                >
                  {t('prSignIn')}
                </Link>
                <Link
                  href={ROUTES.register}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 items-center justify-center rounded-full bg-[#f59e0b] px-4 text-sm font-medium text-[#111827] hover:bg-[#fbbf24]"
                >
                  {t('prCreate')}
                </Link>
              </>
            )}
          </div>
          <Link
            href={ROUTES.catalog}
            data-funnel-shelf="house"
            data-funnel-target="catalog-menu"
            onClick={() => setMobileOpen(false)}
            className="mb-4 block text-sm font-semibold text-[#fbbf24] hover:text-[#fde68a]"
          >
            {t('nvCatalog')}
          </Link>
          <div className="grid gap-5 sm:grid-cols-2">
            {shelves.map((shelf) => (
              <div key={shelf.id}>
                <Link
                  href={shelf.href}
                  data-funnel-shelf={shelf.id}
                  data-funnel-target="menu"
                  onClick={() => setMobileOpen(false)}
                  className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#fbbf24]"
                >
                  {t(shelf.labelKey)}
                </Link>
                <div className="mt-2 space-y-1">
                  {shelf.items.map((item) => (
                    <Link
                      key={item.target}
                      href={item.href}
                      data-funnel-shelf={shelf.id}
                      data-funnel-target={item.target}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1 text-sm text-white/80 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  const { t } = useLang();
  const shelves = useShelves();
  return (
    <footer className="bg-[#0b1e3a]">
      <div className="mx-auto max-w-7xl px-4 py-10">
        {/* Fase 1: o rodapé ganha as colunas das prateleiras; as
            páginas institucionais (Instructions/About/Help) que saem
            do cabeçalho vivem na linha de baixo, com Terms/Privacy. */}
        <div className="grid gap-8 md:grid-cols-[1.2fr_repeat(5,1fr)]">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-2xl border border-white/14 bg-white/10">
                <Image src="/logo.png" alt="HANGAR 101" width={26} height={26} />
              </div>
              <div className="text-sm font-semibold text-white">HANGAR 101</div>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[#cbd5e1]">{t('hmFooter')}</p>
          </div>
          {shelves.map((shelf) => (
            <div key={shelf.id}>
              <Link
                href={shelf.href}
                data-funnel-shelf={shelf.id}
                data-funnel-target="footer"
                className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#fbbf24]"
              >
                {t(shelf.labelKey)}
              </Link>
              <div className="mt-3 space-y-1.5">
                {shelf.items.slice(0, 5).map((item) => (
                  <Link
                    key={item.target}
                    href={item.href}
                    data-funnel-shelf={shelf.id}
                    data-funnel-target={item.target}
                    className="block text-sm text-[#cbd5e1] hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-sm text-[#cbd5e1] md:flex-row md:items-center">
          <div>© {new Date().getFullYear()} HANGAR 101</div>
          <div className="flex flex-wrap items-center gap-4">
            <Link className="hover:text-white" href={ROUTES.catalog}>
              {t('nvCatalog')}
            </Link>
            <Link className="hover:text-white" href={ROUTES.instructions}>
              {t('hmInstructions')}
            </Link>
            <Link className="hover:text-white" href={ROUTES.about}>
              {t('hmAbout')}
            </Link>
            <Link className="hover:text-white" href={ROUTES.help}>
              {t('hmHelp')}
            </Link>
            <Link className="hover:text-white" href={ROUTES.terms}>
              {t('prTerms')}
            </Link>
            <Link className="hover:text-white" href={ROUTES.privacy}>
              {t('prPrivacy')}
            </Link>
            <Link className="hover:text-white" href={ROUTES.feedback}>
              {t('hmFeedback')}
            </Link>
            {SUPPORT_URL ? (
              <a
                className="hover:text-white"
                href={SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('supFooter')}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
}
