'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

import { ROUTES } from '@/lib/routes';
import { useLang } from '@/lib/i18n';
import { getStudentState, type StudentState } from '@/lib/entitlementsClient';
import { FAM_COURSES, isTrainingCourse } from '@/lib/fam/courses';
import { bundleProduct, getFamily, licenceProducts } from '@/lib/families';

// Famílias do registro único (lib/families) — estágio 0 do Esqueleto
// da Vitrine: nome, medalhão, rota e o estado live/coming das portas
// saem daqui. Lançar uma família é virar o `status` no registro; a
// porta acende na mesma posição.
const AME = getFamily('ame');
const FAA = getFamily('faa');
const ANAC = getFamily('anac');
const EASA = getFamily('easa');
const FAM = getFamily('fam');
const AME_PRODUCT_IDS = licenceProducts(AME).map((p) => p.id);
const FAA_PRODUCT_IDS = licenceProducts(FAA).map((p) => p.id);
import type { HubPinDescriptor } from '@/lib/hub/constants';
import type { HubLobbyActivity } from '@/lib/hub/server';
import type { ForumLobbyActivity } from '@/lib/forum/server';
import { forumBoardBySlug } from '@/lib/forum/constants';
import { LevelPins } from '@/components/hub/LevelPin';
import { HUB_LAST_VISIT_KEY } from '@/components/hub/HubVisitMarker';
import { FORUM_LAST_VISIT_KEY } from '@/components/forum/ForumVisitMarker';
// As peças da porta (Medallion/DoorShell/DoorHead) moram em
// ./DoorCard desde o estágio 4 do Esqueleto da Vitrine — o MESMO
// componente alimenta o saguão e a faixa de portas da landing.
import { Medallion, DoorShell, DoorHead } from './DoorCard';

const LICENCE_LABEL: Record<string, string> = {
  m: 'M',
  e: 'E',
  s: 'S',
  balloons: 'Balloons',
  regs: 'REGS',
};

// FAA One (LIVE 30/nov/2026): as três provas escritas — mapa próprio pra
// a linha de estado da porta não se misturar com a do AME.
const FAA_LICENCE_LABEL: Record<string, string> = {
  'faa-general': 'General',
  'faa-airframe': 'Airframe',
  'faa-powerplant': 'Powerplant',
};

const ANAC_PRODUCT_IDS = licenceProducts(ANAC).map((p) => p.id);

// ANAC One (LIVE 30/nov/2026): os quatro módulos do MMA — mapa próprio
// pra linha de estado da porta, como o do FAA.
const ANAC_LICENCE_LABEL: Record<string, string> = {
  'anac-basico': 'Básico',
  'anac-cel': 'Célula',
  'anac-gmp': 'GMP',
  'anac-avi': 'Aviônicos',
};

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

export default function ChooserDoors({
  hubPins,
  hubPoints,
  hubValidated,
  hubPendingCount = 0,
  hubActivity,
  forumStats,
  forumActivity,
}: {
  hubPins: HubPinDescriptor[];
  hubPoints: number;
  hubValidated: number;
  hubPendingCount?: number;
  hubActivity?: HubLobbyActivity;
  forumStats?: { topics: number };
  forumActivity?: ForumLobbyActivity;
}) {
  const { t, lang } = useLang();
  const [state, setState] = useState<StudentState | null>(null);
  const [hubNewCount, setHubNewCount] = useState(0);
  const [forumNewCount, setForumNewCount] = useState(0);

  const fmtDate = (iso: string | null | undefined) => {
    if (!iso) return null;
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return null;
    return new Intl.DateTimeFormat(
      lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA',
      { year: 'numeric', month: 'short', day: 'numeric' },
    ).format(d);
  };

  useEffect(() => {
    let alive = true;
    getStudentState().then((s) => {
      if (alive) setState(s);
    });
    return () => {
      alive = false;
    };
  }, []);

  // Selo de novidades do Hub (Charles, 2026-12-02): posts de OUTROS
  // autores desde a última visita do usuário ao Hub (carimbo local
  // gravado pelo HubVisitMarker). Sem carimbo neste aparelho, janela
  // fixa honesta: os últimos 7 dias. Os instantes vêm do servidor
  // (janela de 30 dias) — número nenhum é inventado no cliente.
  useEffect(() => {
    if (!hubActivity) return;
    let cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
    try {
      const raw = window.localStorage.getItem(HUB_LAST_VISIT_KEY);
      if (raw) {
        const parsed = Date.parse(raw);
        if (!Number.isNaN(parsed)) cutoff = parsed;
      }
    } catch {
      // sem storage — fica a janela de 7 dias
    }
    setHubNewCount(hubActivity.recentAts.filter((at) => Date.parse(at) > cutoff).length);
  }, [hubActivity]);

  // Selo de novidades do fórum (Charles, 2026-12-03): o MESMO padrão
  // do Hub — tópicos de OUTROS autores desde a última visita do
  // usuário ao fórum (carimbo local gravado pelo ForumVisitMarker).
  // Sem carimbo neste aparelho, janela fixa honesta: os últimos 7
  // dias. Os instantes vêm do servidor (janela de 30 dias).
  useEffect(() => {
    if (!forumActivity) return;
    let cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
    try {
      const raw = window.localStorage.getItem(FORUM_LAST_VISIT_KEY);
      if (raw) {
        const parsed = Date.parse(raw);
        if (!Number.isNaN(parsed)) cutoff = parsed;
      }
    } catch {
      // sem storage — fica a janela de 7 dias
    }
    setForumNewCount(forumActivity.recentAts.filter((at) => Date.parse(at) > cutoff).length);
  }, [forumActivity]);

  // Quadro do tópico mais recente do fórum (rótulo do aperitivo).
  const forumLatestBoard = forumActivity?.latest
    ? forumBoardBySlug(forumActivity.latest.board)
    : null;

  // GUARDA-CHUVA (dono, 4/dez, direcção A): a comunidade tem UMA
  // porta só. A novidade do cartão único é a SOMA das duas leituras
  // (casos + perguntas) e o aperitivo é o mais recente das duas
  // casas — os carimbos de visita continuam separados por dentro.
  const communityNewCount = hubNewCount + forumNewCount;
  const communityLatest = ((): 'hub' | 'forum' | null => {
    const h = hubActivity?.latest;
    const f = forumActivity?.latest;
    if (h && f) return Date.parse(h.at) >= Date.parse(f.at) ? 'hub' : 'forum';
    if (h) return 'hub';
    if (f) return 'forum';
    return null;
  })();

  // Estado real da porta AME: licenças com plano pago (premium/standard
  // gravado no entitlement) — a MESMA fonte que /api/me/student serve.
  const premiumLicences = state
    ? AME_PRODUCT_IDS.filter((id) => {
        const plan = state.licenseEntitlements?.[id]?.plan;
        return plan && plan !== 'basic';
      })
    : [];
  const ameState = !state
    ? ' '
    : premiumLicences.length > 0
      ? fill(t('chAmeActive'), { list: premiumLicences.map((id) => LICENCE_LABEL[id]).join(', ') })
      : t('chAmeFree');

  // Preview do dono (12/dez/2026): admins do site (isAdmin vem do
  // servidor via /api/me/student) entram nas famílias 'coming'; para
  // todos os outros, o cartão continua exactamente como hoje.
  const adminPreview = state?.isAdmin === true;

  // Estado real da porta FAA: provas com plano pago, mesma fonte.
  const faaPremium = state
    ? FAA_PRODUCT_IDS.filter((id) => {
        const plan = state.licenseEntitlements?.[id]?.plan;
        return plan && plan !== 'basic';
      })
    : [];
  const faaState = !state
    ? '\u00a0'
    : faaPremium.length > 0
      ? fill(t('chAmeActive'), { list: faaPremium.map((id) => FAA_LICENCE_LABEL[id]).join(', ') })
      : t('chAmeFree');

  // Estado real da porta ANAC: módulos com plano pago, mesma fonte.
  const anacPremium = state
    ? ANAC_PRODUCT_IDS.filter((id) => {
        const plan = state.licenseEntitlements?.[id]?.plan;
        return plan && plan !== 'basic';
      })
    : [];
  const anacState = !state
    ? '\u00a0'
    : anacPremium.length > 0
      ? fill(t('chAmeActive'), { list: anacPremium.map((id) => ANAC_LICENCE_LABEL[id]).join(', ') })
      : t('chAmeFree');

  // Estado real da porta FAM: cursos com premium no mapa de produtos.
  // Os cursos de TREINAMENTO não contam aqui (decisão do proprietário,
  // 6/dez/2026): o Human Factors One saiu do FAM One — sem este filtro,
  // o acesso fundador dele ('fam-hf1' premium em /api/me/student)
  // fazia a porta FAM anunciar um curso que já não é dela.
  const famOwned = state
    ? FAM_COURSES.filter((c) => !isTrainingCourse(c) && state.products?.[c.product] === 'premium').length
    : 0;
  const famState = !state
    ? ' '
    : famOwned === 1
      ? t('chFamOne')
      : famOwned > 1
        ? fill(t('chFamMany'), { count: famOwned })
        : t('chFamFree');

  // Estado real da porta do Logbook — a MESMA derivação de Meus
  // Planos (estágio 3) sobre o mesmo snapshot: incluído num passe
  // vigente (diz qual), avulso ativo (diz até quando) ou ainda não.
  // Sem preço e sem botão de compra na porta — vender é no /pricing,
  // em Meus Planos e nos cartões de desbloqueio (régua da portaria).
  const logbookState = (() => {
    if (!state) return ' ';
    const now = Date.now();
    for (const family of [AME, FAA, ANAC]) {
      const bundle = bundleProduct(family);
      for (const p of licenceProducts(family)) {
        const exp = state.licenseEntitlements?.[p.id];
        if (exp?.plan === 'premium' && exp.logbook) {
          if (
            bundle &&
            bundle.bundleOf?.includes(p.id) &&
            state.bundlesOwned.includes(bundle.id)
          ) {
            return fill(t('plIncludedIn'), {
              name: t(
                family.id === 'ame'
                  ? 'hmPlanBundle'
                  : family.id === 'anac'
                    ? 'apAnacBundleName'
                    : 'apFaaBundleName',
              ),
            });
          }
          const label =
            family.id === 'ame'
              ? LICENCE_LABEL[p.id]
              : family.id === 'anac'
                ? ANAC_LICENCE_LABEL[p.id]
                : FAA_LICENCE_LABEL[p.id];
          return fill(t('chLogbookIncluded'), { name: label ?? p.id });
        }
      }
    }
    if (state.licenseEntitlements?.['logbook']?.plan === 'premium') {
      return t('chLogbookActive');
    }
    let standaloneExpiry: string | null = null;
    for (const id of AME_PRODUCT_IDS) {
      const exp = state.licenseEntitlements?.[id];
      if (
        exp?.logbookExpiresAt &&
        (!standaloneExpiry || exp.logbookExpiresAt > standaloneExpiry)
      ) {
        standaloneExpiry = exp.logbookExpiresAt;
      }
    }
    if (standaloneExpiry && Date.parse(standaloneExpiry) > now) {
      return `${t('acnValidUntil')} ${fmtDate(standaloneExpiry)}`;
    }
    return t('chLogbookNone');
  })();

  const hubStats = fill(t(hubValidated === 1 ? 'chHubStats1' : 'chHubStatsN'), {
    points: hubPoints,
    validated: hubValidated,
  });

  return (
    <div className="space-y-8">
      {/* AD-01 (Missão 4): rótulos de grupo importados do padrão da
          landing (eyebrow mono uppercase, globals.css) — Licenças /
          Comunidade / Ferramentas — sobre sub-grelhas da MESMA grelha
          de portas. A ORDEM das portas não muda: é a ordem validada
          pelo dono (licenças, comunidade, ferramentas). */}
      <section aria-label={t('chGroupLicences')}>
        <div className="eyebrow mb-4">{t('chGroupLicences')}</div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {/* AME One — no ar */}
      <Link href={AME.homeRoute ?? ROUTES.appHub} className="card-link-focus block transition hover:-translate-y-0.5">
        <DoorShell>
          <DoorHead emblem={<Medallion src={AME.emblem} alt={AME.name} />} name={AME.name} />
          <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chAmeDesc')}</p>
          <p className="mt-auto pt-3 text-sm font-semibold text-[var(--h101-ink)]">{ameState}</p>
        </DoorShell>
      </Link>

      {/* FAA One — no ar (30/nov/2026) */}
      <Link href={FAA.homeRoute ?? ROUTES.faa} className="card-link-focus block transition hover:-translate-y-0.5">
        <DoorShell>
          <DoorHead emblem={<Medallion src={FAA.emblem} alt={FAA.name} />} name={FAA.name} />
          <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chFaaDesc')}</p>
          <p className="mt-auto pt-3 text-sm font-semibold text-[var(--h101-ink)]">{faaState}</p>
        </DoorShell>
      </Link>

      {/* ANAC One — no ar (30/nov/2026): o estado vem do registro;
          a porta acendeu nesta mesma posição no lançamento. */}
      {ANAC.status === 'coming' ? (
        <div aria-disabled="true">
          {/* AD-04 (Missão 4): tratamento "coming" ÚNICO da casa —
              o da landing (DoorCard ramo `coming`): casca tracejada,
              medalhão dessaturado, selo tracejado. Sem opacity-75. */}
          <DoorShell dashed>
            <DoorHead emblem={<Medallion src={ANAC.emblem} alt={ANAC.name} dimmed />} name={ANAC.name} badge={t('fmComingSoon')} badgeClassName="rounded-full border border-dashed border-[var(--h101-on-navy-soft)] px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#64748b]" />
            <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chAnacDesc')}</p>
            {/* AD-03/AD-20: reserva da linha de estado (cartão sem
                estado) — a grelha não muda de altura entre cartões. */}
            <p aria-hidden="true" className="mt-auto pt-3 text-sm font-semibold">{'\u00a0'}</p>
          </DoorShell>
        </div>
      ) : (
        <Link href={ANAC.homeRoute ?? ROUTES.anac} className="card-link-focus block transition hover:-translate-y-0.5">
          <DoorShell>
            <DoorHead emblem={<Medallion src={ANAC.emblem} alt={ANAC.name} />} name={ANAC.name} />
            <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chAnacDesc')}</p>
            <p className="mt-auto pt-3 text-sm font-semibold text-[var(--h101-ink)]">{anacState}</p>
          </DoorShell>
        </Link>
      )}

      {/* FAM One — no ar */}
      <Link href={FAM.homeRoute ?? ROUTES.fam} className="card-link-focus block transition hover:-translate-y-0.5">
        <DoorShell>
          <DoorHead emblem={<Medallion src={FAM.emblem} alt={FAM.name} />} name={FAM.name} />
          <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chFamDesc')}</p>
          <p className="mt-auto pt-3 text-sm font-semibold text-[var(--h101-ink)]">{famState}</p>
        </DoorShell>
      </Link>

      {/* EASA One — idem, o último da fila */}
      {EASA.status === 'coming' && adminPreview ? (
        // Preview do dono (12/dez/2026): a família continua 'coming'
        // (o selo fica visível), mas o admin ENTRA — a porta leva à
        // home EASA e os módulos abrem em preview (ModuleGate /
        // EntitlementGuard / rotas /api/study). Para não-admins, os
        // ramos abaixo são byte-idênticos aos de hoje.
        <Link href={EASA.homeRoute ?? ROUTES.appHub} className="card-link-focus block transition hover:-translate-y-0.5">
          <DoorShell dashed>
            <DoorHead emblem={<Medallion src={EASA.emblem} alt={EASA.name} />} name={EASA.name} badge={t('fmComingSoon')} badgeClassName="rounded-full border border-dashed border-[var(--h101-on-navy-soft)] px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#64748b]" />
            <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chEasaDesc')}</p>
            <p className="mt-auto pt-3 text-sm font-semibold text-[var(--h101-ink)]">{t('chAdminPreview')}</p>
          </DoorShell>
        </Link>
      ) : EASA.status === 'coming' ? (
        <div aria-disabled="true">
          {/* AD-04 (Missão 4): tratamento "coming" ÚNICO da casa —
              o da landing (DoorCard ramo `coming`): casca tracejada,
              medalhão dessaturado, selo tracejado. Sem opacity-75. */}
          <DoorShell dashed>
            <DoorHead emblem={<Medallion src={EASA.emblem} alt={EASA.name} dimmed />} name={EASA.name} badge={t('fmComingSoon')} badgeClassName="rounded-full border border-dashed border-[var(--h101-on-navy-soft)] px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#64748b]" />
            <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chEasaDesc')}</p>
            {/* AD-03/AD-20: reserva da linha de estado (cartão sem
                estado) — a grelha não muda de altura entre cartões. */}
            <p aria-hidden="true" className="mt-auto pt-3 text-sm font-semibold">{'\u00a0'}</p>
          </DoorShell>
        </div>
      ) : (
        <Link href={EASA.homeRoute ?? ROUTES.appHub} className="card-link-focus block transition hover:-translate-y-0.5">
          <DoorShell>
            <DoorHead emblem={<Medallion src={EASA.emblem} alt={EASA.name} />} name={EASA.name} />
            <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chEasaDesc')}</p>
            <p aria-hidden="true" className="mt-auto pt-3 text-sm font-semibold">{'\u00a0'}</p>
          </DoorShell>
        </Link>
      )}

      {/* Training — porta própria da área de treinamento (decisão do
          proprietário, 6/dez/2026 ~22:02): fecha o bloco de estudo,
          depois das licenças e antes da Comunidade — o Human Factors
          One saiu de dentro do FAM One e a área tem porta e índice
          próprios (/app/training). O medalhão é a moeda própria da
          área (arte aprovada pelo proprietário, 6/dez/2026 ~23:19 —
          engrenagem dourada, livro aberto e chave navy, "TRAINING /
          AIRCRAFT MAINTENANCE"), extraída como os medalhões das
          outras portas; substitui o selo provisório (moeda navy com
          o boné de graduação) que destoava do conjunto. */}
      <Link href={ROUTES.training} className="card-link-focus block transition hover:-translate-y-0.5">
        <DoorShell>
          <DoorHead
            emblem={<Medallion src="/emblems/training.png" alt={t('trChip')} />}
            name={t('trChip')}
          />
          <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chTrainingDesc')}</p>
          <p className="mt-auto pt-3 text-sm font-semibold text-[var(--h101-ink)]">{t('chTrainingState')}</p>
        </DoorShell>
      </Link>

        </div>
      </section>

      <section aria-label={t('chGroupCommunity')}>
        <div className="eyebrow mb-4">{t('chGroupCommunity')}</div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {/* Hub One — A PORTA ÚNICA da comunidade (guarda-chuva,
          direcção A aprovada pelo dono a 4/dez; o cartão do Fórum
          saiu do Lobby — /app/forum fica intacto e alcança-se pela
          área de Dúvidas e Respostas). Pro especialista/moderador
          com trabalho esperando, a porta mostra a contagem e entra
          DIRETO na fila de validação (a fila tem o caminho de volta
          pra home do Hub). */}
      <Link
        href={hubPendingCount > 0 ? ROUTES.hubQueue : ROUTES.hubOne}
        className="card-link-focus block transition hover:-translate-y-0.5"
      >
        <DoorShell>
          <DoorHead emblem={<Medallion src="/emblems/hub.png" alt="Hub One" />} name="Hub One" />
          <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('huDoorDesc')}</p>
          <p className="mt-1 text-xs font-bold tracking-wide text-[var(--h101-ink)]">{t('huAreasLine')}</p>
          {/* AD-03/AD-20: todo o bloco de estado/indicadores ancora
              ao fundo do cartão (mt-auto); a pílula de novidade —
              calculada no cliente após o mount — tem a altura final
              RESERVADA (min-h) para a grelha não saltar entre a
              primeira pintura e o efeito. */}
          <div className="mt-auto">
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <LevelPins pins={hubPins} />
            <span className="text-sm font-semibold text-[var(--h101-ink)]">{hubStats}</span>
          </div>
          {forumStats && forumStats.topics > 0 && (
            <p className="mt-1 text-sm font-semibold text-[var(--h101-ink)]">
              {fill(t(forumStats.topics === 1 ? 'fmDoorState1' : 'fmDoorStateN'), {
                count: forumStats.topics,
              })}
            </p>
          )}
          <div aria-hidden={communityNewCount === 0} className="mt-2 min-h-[28px]">
            {communityNewCount > 0 && (
              <p className="inline-flex items-center gap-1.5 rounded-full border border-[#16a34a] bg-[#dcfce7] px-2.5 py-1 text-xs font-bold text-[#166534]">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#16a34a]" />
                {fill(t(communityNewCount === 1 ? 'huNew1' : 'huNewN'), {
                  count: communityNewCount > 99 ? '99+' : communityNewCount,
                })}
              </p>
            )}
          </div>
          {communityLatest === 'hub' && hubActivity?.latest && (
            <div className="mt-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#64748b]">
                {t('chHubLatest')} · {hubActivity.latest.aircraftLabel}
              </div>
              <p
                className="truncate text-sm font-semibold text-[var(--h101-ink)]"
                title={hubActivity.latest.title}
              >
                {hubActivity.latest.title}
              </p>
            </div>
          )}
          {communityLatest === 'forum' && forumActivity?.latest && (
            <div className="mt-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#64748b]">
                {t('chForumLatest')}
                {forumLatestBoard ? ` · ${t(forumLatestBoard.nameKey)}` : ''}
              </div>
              <p
                className="truncate text-sm font-semibold text-[var(--h101-ink)]"
                title={forumActivity.latest.title}
              >
                {forumActivity.latest.title}
              </p>
            </div>
          )}
          {hubPendingCount > 0 && (
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[var(--h101-amber)] bg-[var(--h101-amber-soft)] px-2.5 py-1 text-xs font-bold text-[var(--h101-amber-ink)]">
              {/* AD-15 (Missão 4): a pílula âmbar promovida a
                  explicação — diz que ESTA porta abre a fila de
                  validação, não a home do Hub. O destino (href) não
                  muda. */}
              {hubPendingCount} {t(hubPendingCount === 1 ? 'chHubWaiting1' : 'chHubWaitingN')}
              {' · '}
              {t('chHubQueueNote')}
            </p>
          )}
          </div>
        </DoorShell>
      </Link>

        </div>
      </section>

      <section aria-label={t('chGroupTools')}>
        <div className="eyebrow mb-4">{t('chGroupTools')}</div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {/* Logbook — porta da casa (Esqueleto da Vitrine, seção 4):
          produto transversal (incluído em todo passe ou avulso), por
          isso mora na fileira da casa, ao lado de FAM e Hub — achável
          sem passar por licença nenhuma. A porta leva pra entrada do
          logbook que já existe (/app/logbook); os logbooks em si
          continuam dentro de cada licença. Sem preço, sem botão de
          compra: a porta navega e situa. */}
      <Link href={ROUTES.logbook} className="card-link-focus block transition hover:-translate-y-0.5">
        <DoorShell>
          <DoorHead emblem={<Medallion src="/emblems/logbook.png" alt="Logbook" />} name={t('acnLogbookTitle')} />
          <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chLogbookDesc')}</p>
          <p className="mt-auto pt-3 text-sm font-semibold text-[var(--h101-ink)]">{logbookState}</p>
        </DoorShell>
      </Link>

      {/* Compass — porta da casa (Charles, 30/nov/2026): o resumão das
          4 áreas universais (General/Básico, Powerplant, Airframe,
          Avionics) mora no nível do Hangar porque o conhecimento é o
          mesmo em todas as agências — só o nome muda. A porta leva pro
          índice da casa (/app/compass), que aponta pros guias
          canônicos dentro dos mundos; as Bússolas por licença e seus
          cartões de entrada continuam onde estão. Sem preço e sem
          botão de compra: a porta navega e situa. */}
      <Link href={ROUTES.compass} className="card-link-focus block transition hover:-translate-y-0.5">
        <DoorShell>
          <DoorHead emblem={<Medallion src="/emblems/compass.png" alt="Compass" />} name={t('cpTitle')} />
          <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chCompassDesc')}</p>
          <p className="mt-auto pt-3 text-sm font-semibold text-[var(--h101-ink)]">{t('chCompassState')}</p>
        </DoorShell>
      </Link>
        </div>
      </section>
    </div>
  );
}
