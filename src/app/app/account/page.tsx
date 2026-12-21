'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, RefreshCw, X } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang } from '@/lib/i18n';
import { FAM_COURSES, isTrainingCourse } from '@/lib/fam/courses';
import { completedFamCourses } from '@/lib/fam/completion';
import { HUB_AIRCRAFT, HUB_SPECIALIST_THRESHOLD, hubAircraftShortLabel, type HubPinDescriptor } from '@/lib/hub/constants';
import { loadLogbookEntries } from '@/lib/logbookStorage';
import { LevelPins } from '@/components/hub/LevelPin';
import PlansSection from '@/components/student/PlansSection';
import MeritCard from '@/components/merit/MeritCard';
import CourseMedalsCard from '@/components/merit/CourseMedalsCard';
import CertificatesCard from '@/components/merit/CertificatesCard';
import CertificateProfileFields from '@/components/student/CertificateProfileFields';
import ProgressCard from '@/components/progress/ProgressCard';
import { SpaceTabs, useSpaceTab } from '@/components/spaces/SpaceChrome';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

// ---------------------------------------------------------------------------
// Painel completo do usuário. Mostra SOMENTE o que o sistema guarda:
// - Conta: User (nome/e-mail/criado em) — o schema NÃO guarda o provedor
//   de login (e-mail × Google), então nenhum método é exibido.
// - Acessos/compras: LicenseEntitlement e ReviewerGrant (com
//   expiração real). Desde 29/nov/2026 o webhook grava tipo de plano
//   (único × mensal), valor pago e expiresAt do passe — a lista mostra
//   "ativo desde", "válido até" e o valor quando a compra os gravou;
//   compras anteriores a isso seguem sem valor/vencimento (null).
// - Faturamento: portal hospedado do Stripe (métodos, faturas, cancelar
//   mensal). Status/renovação da assinatura vivem só no Stripe.
// - Hub One: perfil calculado das tabelas (getHubProfile no servidor).
// - Estudo e lançamentos do logbook: o histórico de provas e os
//   lançamentos de experiência moram no localStorage DESTE aparelho
//   (mesmas chaves que o motor de estudo e o logbook usam); os logbooks
//   oficiais (signatários/assinaturas) vêm do banco.
// ---------------------------------------------------------------------------

type AccountData = {
  user: {
    name: string | null;
    fullName?: string | null;
    country?: string | null;
    licenceType?: string | null;
    licenceNumber?: string | null;
    employer?: string | null;
    email: string;
    memberSince: string;
  };
  access: {
    licenseId: string;
    plan: 'basic' | 'standard' | 'premium';
    logbook: boolean;
    grantedAt: string | null;
    planType: string | null;
    expiresAt: string | null;
    amountCents: number | null;
    currency: string | null;
    logbookExpiresAt: string | null;
  }[];
  reviewer: { active: boolean; grantedAt?: string; expiresAt?: string };
  hub: {
    level: string;
    validatedTotal: number;
    validatedByAircraft: Record<string, number>;
    specialistAircraft: string[];
    pointsBalance: number;
    couponCreditCents: number;
    postsCount: number;
    isAdmin: boolean;
    isFoundingModerator: boolean;
    pins: HubPinDescriptor[];
    aircraftList?: { slug: string; name: string }[];
  };
  forum: { accepted: number; topics: number; following: number };
  logbooks: {
    licenceKey: string | null;
    signatoriesTotal: number;
    signatoriesVerified: number;
    tasksSigned: number;
    tasksPending: number;
  }[];
  billing: { hasStripeCustomer: boolean };
  purchases?: {
    id: string;
    productKey: string;
    planType: string | null;
    amountCents: number;
    currency: string;
    status: string;
    purchasedAt: string;
    expiresAt: string | null;
    invoiceUrl: string | null;
  }[];
  admin?: { isSiteAdmin: boolean };
};

type StudyRow = {
  key: string;
  tests: number;
  best: number | null;
  latest: number | null;
  practiced: number;
};

const STUDY_MODULES: { licence: string; modules: string[] }[] = [
  { licence: 'm', modules: ['airframe', 'powerplant', 'standard-practices'] },
  { licence: 'e', modules: ['rating-avionics', 'standard-practices-avionics'] },
  { licence: 's', modules: ['rating-structures', 'standard-practices-structures'] },
  { licence: 'balloons', modules: ['balloons'] },
  { licence: 'regs', modules: ['regs'] },
];

function readStudyProgress(): StudyRow[] {
  if (typeof window === 'undefined') return [];
  const rows: StudyRow[] = [];

  const aggregate = (key: string, moduleIds: string[]) => {
    let tests = 0;
    let best: number | null = null;
    let latest: number | null = null;
    let latestTs = -1;
    let practiced = 0;

    for (const mid of moduleIds) {
      try {
        const hist = JSON.parse(
          window.localStorage.getItem(`${mid}_testHistory_v1`) ?? '[]',
        ) as { ts: number; percentage: number }[];
        if (Array.isArray(hist)) {
          tests += hist.length;
          for (const h of hist) {
            if (typeof h.percentage === 'number') {
              best = best === null ? h.percentage : Math.max(best, h.percentage);
              if (h.ts >= latestTs) {
                latestTs = h.ts;
                latest = h.percentage;
              }
            }
          }
        }
      } catch { /* chave ausente/corrompida = sem atividade */ }
      try {
        const scores = JSON.parse(
          window.localStorage.getItem(`${mid}_questionScores_v2`) ?? '{}',
        ) as Record<string, number>;
        if (scores && typeof scores === 'object') {
          practiced += Object.keys(scores).length;
        }
      } catch { /* idem */ }
    }

    if (tests > 0 || practiced > 0) rows.push({ key, tests, best, latest, practiced });
  };

  for (const g of STUDY_MODULES) aggregate(g.licence, g.modules);

  // FAM One: módulos fam-<curso>-m<id> — agrega todos num grupo só.
  const famModules = new Set<string>();
  for (let i = 0; i < window.localStorage.length; i++) {
    const k = window.localStorage.key(i) ?? '';
    const m = k.match(/^(fam-.+)_(?:testHistory_v1|questionScores_v2)$/);
    if (m) famModules.add(m[1]);
  }
  if (famModules.size > 0) aggregate('fam', [...famModules]);

  return rows;
}

// SEPARADORES REAIS (dono, 21/dez/2026 — "o site todo", o mesmo
// princípio da Licence M em a0be9f2): as quatro secções primárias da
// conta deixam de ser uma folha corrida — cada uma é uma vista
// isolada, endereçável pelo hash. Os hashes antigos continuam a
// abrir o separador certo: #profile → Perfil, #plans → Compras e
// acesso (é lá que os resumos de planos vivem desde 29/nov/2026),
// #billing → Faturação, #achievements → Conquistas. Os cartões
// satélite mantêm a casa: Hub One no separador Conquistas (mérito),
// Logbook e Admin no fim do separador Perfil.
type AccountTab = 'profile' | 'purchases' | 'billing' | 'achievements';
const ACCOUNT_HASH_TO_TAB: Record<string, AccountTab> = {
  profile: 'profile',
  plans: 'purchases',
  purchases: 'purchases',
  billing: 'billing',
  achievements: 'achievements',
};
const ACCOUNT_TAB_TO_HASH: Record<AccountTab, string> = {
  profile: 'profile',
  purchases: 'plans',
  billing: 'billing',
  achievements: 'achievements',
};

export default function MyAccountPage() {
  const { t, lang } = useLang();
  const [tab, select] = useSpaceTab(ACCOUNT_HASH_TO_TAB, ACCOUNT_TAB_TO_HASH, 'profile');
  const [ready, setReady] = useState(false);
  const [data, setData] = useState<AccountData | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [studyRows, setStudyRows] = useState<StudyRow[]>([]);
  const [deviceEntries, setDeviceEntries] = useState(0);
  const [famWings, setFamWings] = useState<HubPinDescriptor[]>([]);
  // Etapa 1 do redesign: o Refresh ÚNICO da página actualiza a conta
  // (/api/me/account) E o snapshot de planos (/api/me/student, via
  // PlansSection) — cada clique incrementa o sinal da secção de planos.
  const [plansRefreshSignal, setPlansRefreshSignal] = useState(0);
  // Aviso suave de perfil (extensão da Fase 1, 16/dez/2026): quem
  // ainda não tem nome legal guardado vê um convite dispensável a
  // completá-lo — sem nome, o certificado cai pro nome da conta.
  // Dispensa guardada neste aparelho (localStorage); começa
  // escondido pra não piscar antes da leitura do estado.
  const [namePromptDismissed, setNamePromptDismissed] = useState(true);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem('h101_profile_name_prompt_dismissed')) {
        setNamePromptDismissed(false);
      }
    } catch {
      setNamePromptDismissed(false);
    }
  }, []);

  function dismissNamePrompt() {
    setNamePromptDismissed(true);
    try {
      window.localStorage.setItem('h101_profile_name_prompt_dismissed', '1');
    } catch { /* aparelho sem storage = aviso some só nesta visita */ }
  }

  const fmtDate = useMemo(
    () =>
      (iso: string | null | undefined): string | null => {
        if (!iso) return null;
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) return null;
        return new Intl.DateTimeFormat(
          lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA',
          { year: 'numeric', month: 'short', day: 'numeric' },
        ).format(d);
      },
    [lang],
  );

  async function refresh() {
    setPlansRefreshSignal((n) => n + 1);
    setReady(false);
    setLoadError(false);
    try {
      const res = await fetch('/api/me/account', { cache: 'no-store' });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.ok) throw new Error('load');
      setData(json as AccountData);
    } catch {
      setLoadError(true);
    } finally {
      setReady(true);
    }
  }

  useEffect(() => {
    refresh();
    setStudyRows(readStudyProgress());
    setDeviceEntries(loadLogbookEntries().length);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Asas FAM: cursos concluídos NESTE aparelho (regra em lib/fam/
  // completion) cruzados com o acesso premium real da conta.
  useEffect(() => {
    if (!data) {
      setFamWings([]);
      return;
    }
    const owned = new Set(
      data.access.filter((a) => a.plan === 'premium').map((a) => a.licenseId),
    );
    setFamWings(
      completedFamCourses()
        .filter((c) => owned.has(c.product))
        .map((c) => ({
          kind: 'fam' as const,
          aircraft: hubAircraftShortLabel(c.slug),
        })),
    );
  }, [data]);

  const licenceTitle = (id: string): string => {
    if (id === 'regs') return `REGS (${t('prGlobal')})`;
    if (id === 'm') return t('apMName');
    if (id === 'e') return t('apEName');
    if (id === 's') return t('apSName');
    if (id === 'balloons') return t('hmBalloons');
    if (id === 'fam') return 'FAM One';
    const course = FAM_COURSES.find((c) => c.product === id);
    // Cursos de treinamento têm rótulo próprio (decisão do proprietário,
    // 6/dez/2026): nunca "FAM One — …".
    if (course) return isTrainingCourse(course) ? `${t('trChip')} — ${course.title}` : `FAM One — ${course.title}`;
    return id;
  };

  const fmtMoney = (cents: number | null, currency: string | null): string | null => {
    if (cents === null || cents === undefined) return null;
    try {
      return new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA', {
        style: 'currency',
        currency: (currency || 'cad').toUpperCase(),
      }).format(cents / 100);
    } catch {
      return null;
    }
  };

  const planTypeLabel = (planType: string | null): string | null => {
    if (planType === 'monthly') return t('acnPlanMonthly');
    if (planType === 'one-time') return t('acnPlanOneTime');
    return null;
  };

  // Título amigável da compra: pacote e logbook têm rótulo próprio; os
  // demais (licenças e cursos FAM) passam pelo licenceTitle da página.
  const purchaseTitle = (productKey: string): string => {
    if (productKey === 'bundle') return t('hmPlanBundle');
    if (productKey === 'english-bundle') return t('pvBundleEnglishT');
    if (productKey === 'licence-math-bundle') return t('pvBundleMathT');
    if (productKey === 'math-bundle') return t('pvBundleAllT');
    if (productKey === 'english') return t('shEnglish');
    if (productKey === 'math') return t('shMath');
    if (productKey === 'metrology') return t('shMetrology');
    if (productKey === 'sheets-ame') return t('shSheetsAme');
    if (productKey === 'sheets-faa') return t('shSheetsFaa');
    if (productKey === 'sheets-anac') return t('shSheetsAnac');
    if (productKey === 'sheets-easa') return t('shSheetsEasa');
    if (productKey === 'logbook') return t('acnLogbookAccess');
    return licenceTitle(productKey);
  };

  const purchaseStatusLabel = (status: string): string => {
    if (status === 'active') return t('acnStatusActive');
    if (status === 'refunded') return t('acnStatusRefunded');
    if (status === 'cancelled') return t('acnStatusCancelled');
    return status;
  };

  const purchaseStatusCls = (status: string): string => {
    if (status === 'active')
      return 'rounded-full border border-emerald-300 bg-emerald-100 text-emerald-800';
    if (status === 'refunded')
      return 'rounded-full border border-red-300 bg-red-100 text-red-800';
    return 'rounded-full border border-slate-300 bg-slate-100 text-slate-700';
  };

  const paidItems = (data?.access ?? []).filter((a) => a.plan === 'premium');
  const standaloneLogbook = (data?.access ?? [])
    .filter((a) => a.logbook && a.plan !== 'premium')
    .sort((a, b) => String(a.grantedAt).localeCompare(String(b.grantedAt)))[0];

  const levelLabel =
    data?.hub.level === 'Contributor'
      ? t('hbLevelContributor')
      : data?.hub.level === 'Aircraft Specialist'
        ? t('hbLevelSpecialist')
        : t('hbLevelBeginner');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button
          asChild
          variant="outline"
          size="sm"
          className="btn-outline-light"
        >
          <Link href={ROUTES.appHome} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            {t('libBack')}
          </Link>
        </Button>

        <Button
          onClick={refresh}
          variant="outline"
          size="sm"
          className="border-[#d7dee8] bg-[#f7f8fa] text-[#0b1e3a] hover:bg-[#e6ebf1]"
          disabled={!ready}
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          {t('apRefresh')}
        </Button>
      </div>

      <section className="rounded-[24px] bg-[#0b1e3a] p-6 text-white shadow-[0_8px_28px_rgba(13,33,63,0.12)] md:p-8">
        <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">{t('acnAccountSection')}</div>
        <h1 className="mt-2 font-display text-3xl font-black tracking-tight">{t('myAccount')}</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-slate-200">{t('acnProfileSettings')} · {t('acnPurchasesAccess')} · {t('acnBillingTitle')} · {t('acnAchievementsTitle')}</p>
      </section>

      {!ready ? (
        <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardContent className="px-5 py-6 text-sm text-[#64748b]">{t('acnLoading')}</CardContent>
        </Card>
      ) : loadError || !data ? (
        <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardContent className="space-y-3 px-5 py-6 text-sm text-[#64748b]">
            <p>{t('acnLoadError')}</p>
            <Button
              size="sm"
              className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400"
              onClick={refresh}
            >
              {t('plTryAgain')}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* ══ Etapa 1 do redesign (16/dez/2026, mock conta.html): a
              página reorganiza-se em QUATRO secções primárias —
              (a) Profile & Settings · (b) My Purchases & Access ·
              (c) Billing · (d) Achievements — seguidas dos blocos
              Hub One, Logbook e Admin, inalterados no conteúdo.
              NENHUMA capacidade foi removida: só a ordem, os resumos
              e as expansões mudaram. ══ */}

          <SpaceTabs
            label={t('myAccount')}
            tabs={[
              { labelKey: 'acnProfileSettings', href: '#profile', active: tab === 'profile', onSelect: () => select('profile') },
              { labelKey: 'acnPurchasesAccess', href: '#plans', active: tab === 'purchases', onSelect: () => select('purchases') },
              { labelKey: 'acnBillingTitle', href: '#billing', active: tab === 'billing', onSelect: () => select('billing') },
              { labelKey: 'acnAchievementsTitle', href: '#achievements', active: tab === 'achievements', onSelect: () => select('achievements') },
            ]}
          />

          {tab === 'profile' && (
          <>
          {/* ── (a) PROFILE & SETTINGS ──────────────────────────── */}
          <section id="profile" className="space-y-4 scroll-mt-28">
          <h2 className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">{t('acnProfileSettings')}</h2>

          {/* Convite dispensável (sem gate): só aparece enquanto não
              houver nome legal guardado. Quem dispensa não volta a
              ver neste aparelho; o certificado mantém o aviso âmbar
              da Fase 1 até o nome existir. */}
          {!data.user.fullName && !namePromptDismissed && (
            <div className="flex items-start justify-between gap-3 rounded-[20px] border border-amber-300 bg-amber-50 px-4 py-3">
              <div className="text-sm text-amber-900">
                <p className="font-semibold">{t('profilePromptName')}</p>
                <p>{t('profilePromptBody')}</p>
              </div>
              <button
                type="button"
                onClick={dismissNamePrompt}
                aria-label={t('profilePromptDismiss')}
                className="rounded-full p-1 text-amber-900 hover:bg-amber-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader className="pb-2">
              <CardTitle className="font-display font-extrabold tracking-tight text-[#0b1e3a]">{t('acnAccountSection')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <dl className="grid gap-3 sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-[#64748b]">{t('acnName')}</dt>
                  <dd className="text-sm font-medium text-[#0b1e3a]">{data.user.name || '—'}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#64748b]">{t('acnEmail')}</dt>
                  <dd className="text-sm font-medium text-[#0b1e3a]">{data.user.email}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#64748b]">{t('acnMemberSince')}</dt>
                  <dd className="text-sm font-medium text-[#0b1e3a]">{fmtDate(data.user.memberSince) || '—'}</dd>
                </div>
              </dl>

              {/* Perfil do certificado (Fase 1 FAA + extensão
                  16/dez/2026): nome legal — o nome impresso nos
                  certificados de conclusão — e os detalhes opcionais
                  (país, licença, empregador) que o alimentam. Sem o
                  nome, o certificado cai pro nome da conta com aviso. */}
              <div className="border-t border-[#e6ebf1] pt-4">
                <CertificateProfileFields
                  initial={{
                    fullName: data.user.fullName ?? null,
                    country: data.user.country ?? null,
                    licenceType: data.user.licenceType ?? null,
                    licenceNumber: data.user.licenceNumber ?? null,
                    employer: data.user.employer ?? null,
                  }}
                />
              </div>

              <div className="border-t border-[#e6ebf1] pt-4">
                <ChangePassword />
              </div>

              <div className="border-t border-[#e6ebf1] pt-4 text-sm text-[#334155]">
                <span className="font-semibold text-[#0b1e3a]">{t('hdrLanguage')}</span>
                {' · '}
                <span className="text-[#64748b]">{t('acnLangNote')}</span>
              </div>
            </CardContent>
          </Card>
          </section>
          </>
          )}

          {tab === 'purchases' && (
          <>
          {/* ── (b) MY PURCHASES & ACCESS ─────────────────────────
              PlansSection (id="plans") reapresentada como resumos por
              família com o detalhe por passe dentro de expansões, SEM
              o seu próprio Refresh (o da página chega para os dois
              snapshots); a seguir, o cartão de acessos/compras com o
              detalhe de direitos dentro de <details> e o grant de
              revisor como linha discreta. */}
          <section className="space-y-4">
          <h2 className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">{t('acnPurchasesAccess')}</h2>
          <PlansSection hideRefreshButton refreshSignal={plansRefreshSignal} />

          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader className="pb-2">
              <CardTitle className="font-display font-extrabold tracking-tight text-[#0b1e3a]">{t('acnAccessTitle')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {paidItems.length === 0 && !standaloneLogbook && !data.reviewer.active ? (
                <p className="text-sm text-[#64748b]">{t('acnNoPaid')}</p>
              ) : (
                <>
                {(paidItems.length > 0 || standaloneLogbook) && (
                <details>
                  <summary className="cursor-pointer text-sm font-semibold text-[#0b1e3a]">
                    {t('acnAccessDetails')}
                  </summary>
                <ul className="divide-y divide-[#eef1f5]">
                  {paidItems.map((a) => (
                    <li key={a.licenseId} className="flex flex-wrap items-center justify-between gap-2 py-2">
                      <span className="text-sm font-medium text-[#0b1e3a]">{licenceTitle(a.licenseId)}</span>
                      <span className="flex items-center gap-2 text-xs text-[#64748b]">
                        <Badge className="rounded-full border border-amber-300 bg-amber-100 text-amber-800">PREMIUM</Badge>
                        {planTypeLabel(a.planType) && <span>{planTypeLabel(a.planType)}</span>}
                        {fmtMoney(a.amountCents, a.currency) && (
                          <span>{fmtMoney(a.amountCents, a.currency)}</span>
                        )}
                        {fmtDate(a.grantedAt) ? (
                          <span>{t('acnActiveSince')} {fmtDate(a.grantedAt)}</span>
                        ) : (
                          <span>{t('acnStatusActive')}</span>
                        )}
                        {fmtDate(a.expiresAt) && (
                          <span>· {t('acnValidUntil')} {fmtDate(a.expiresAt)}</span>
                        )}
                      </span>
                    </li>
                  ))}

                  {standaloneLogbook && (
                    <li className="flex flex-wrap items-center justify-between gap-2 py-2">
                      <span className="text-sm font-medium text-[#0b1e3a]">{t('acnLogbookAccess')}</span>
                      <span className="text-xs text-[#64748b]">
                        {fmtDate(standaloneLogbook.grantedAt)
                          ? `${t('acnActiveSince')} ${fmtDate(standaloneLogbook.grantedAt)}`
                          : t('acnStatusActive')}
                        {fmtDate(standaloneLogbook.logbookExpiresAt)
                          ? ` · ${t('acnValidUntil')} ${fmtDate(standaloneLogbook.logbookExpiresAt)}`
                          : ''}
                      </span>
                    </li>
                  )}
                </ul>
                </details>
                )}

                {/* Grant de revisor: linha discreta, fora do detalhe
                    expansível (mock conta.html). */}
                {data.reviewer.active && (
                  <div className="flex flex-wrap items-center justify-between gap-2 py-1">
                    <span className="text-sm text-[#334155]">{t('acnReviewerTitle')}</span>
                    <span className="text-xs text-[#64748b]">
                      {fmtDate(data.reviewer.expiresAt)
                        ? `${t('acnValidUntil')} ${fmtDate(data.reviewer.expiresAt)}`
                        : t('acnStatusActive')}
                    </span>
                  </div>
                )}
                </>
              )}

              {/* Histórico de compras (WS2): linhas gravadas pelo webhook
                  do Stripe. Sem compras gravadas, NADA extra aparece —
                  a página fica exatamente como era antes do histórico. */}
              {(data.purchases ?? []).length > 0 && (
                <div className="border-t border-[#e6ebf1] pt-3">
                  <div className="text-sm font-semibold text-[#0b1e3a]">{t('acnPurchaseHistory')}</div>
                  <ul className="divide-y divide-[#eef1f5]">
                    {(data.purchases ?? []).map((p) => (
                      <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                        <span className="text-sm font-medium text-[#0b1e3a]">{purchaseTitle(p.productKey)}</span>
                        <span className="flex flex-wrap items-center gap-2 text-xs text-[#64748b]">
                          <Badge className={purchaseStatusCls(p.status)}>
                            {purchaseStatusLabel(p.status)}
                          </Badge>
                          {planTypeLabel(p.planType) && <span>{planTypeLabel(p.planType)}</span>}
                          {fmtMoney(p.amountCents, p.currency) && (
                            <span>{fmtMoney(p.amountCents, p.currency)}</span>
                          )}
                          {fmtDate(p.purchasedAt) && <span>{fmtDate(p.purchasedAt)}</span>}
                          {fmtDate(p.expiresAt) && (
                            <span>· {t('acnValidUntil')} {fmtDate(p.expiresAt)}</span>
                          )}
                          {p.invoiceUrl && (
                            <a
                              href={p.invoiceUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="font-medium text-[#0b1e3a] underline"
                            >
                              {t('acnInvoice')}
                            </a>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>

          </section>
          </>
          )}

          {tab === 'billing' && (
          <>
          {/* ── (c) BILLING ─────────────────────────────────────── */}
          <section id="billing" className="space-y-4 scroll-mt-28">
          <h2 className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">{t('acnBillingTitle')}</h2>
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader className="pb-2">
              <CardTitle className="font-display font-extrabold tracking-tight text-[#0b1e3a]">{t('acnBillingTitle')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {data.billing.hasStripeCustomer ? (
                <>
                  <p className="text-sm text-[#334155]">{t('acnBillingBody')}</p>
                  <ManageBilling />
                </>
              ) : (
                <p className="text-sm text-[#64748b]">{t('acnBillingNone')}</p>
              )}
            </CardContent>
          </Card>

          </section>
          </>
          )}

          {tab === 'achievements' && (
          <>
          {/* ── (d) ACHIEVEMENTS ────────────────────────────────
              Resumo + os cartões completos (mérito, medalhas de
              curso e o ProgressCard INTEIRO, com os dois indicadores
              — vistos vs dominado — cirurgicamente separados, como
              já vivem dentro dele). A mudança do ProgressCard para
              os Learning Spaces é a Etapa 3 — aqui ele NÃO sai. */}
          <section id="achievements" className="space-y-4 scroll-mt-28">
          <h2 className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">{t('acnAchievementsTitle')}</h2>
          <p className="text-sm text-[#64748b]">{t('acnAchSummary')}</p>
          {/* ── MERIT BADGES (caixa de medalhas) ──────────────────
              Badges de mérito por licença (ranking Top 10) + o
              opt-out dos quadros públicos. Componente próprio: os
              dados são de servidor (/api/merit/me). */}
          <MeritCard />

          {/* ── MEDALHAS DE CURSO (K-17) ──────────────────────────
              Vitrine própria, distinta do mérito das licenças: por
              curso, os quatro escalões (Latão→Ouro) com a coleção
              acumulada do aluno. Dados de servidor
              (/api/course-medals/me). */}
          <CourseMedalsCard />

          {/* ── CERTIFICADOS DE CONCLUSÃO (Fase 1 FAA) ───────────
              Documento formal de conclusão, distinto da medalha
              K-17: lista as conclusões registadas no servidor e liga
              ao certificado dos cursos já com horas declaradas.
              Sem conclusões, o cartão não renderiza. */}
          <CertificatesCard />

          {/* ── MEU PROGRESSO (servidor; local = cache/fallback) ──
              Evolução da antiga seção Study Progress (30/nov/2026):
              o progresso vem do servidor, agrupado por agência →
              licença → matéria, com histórico datado de sessões.
              Enquanto as tabelas não forem aplicadas em produção, o
              cartão mostra o progresso local deste aparelho, como
              antes. As linhas locais (readStudyProgress) seguem como
              fallback e como fonte da subseção "neste aparelho". */}
          <ProgressCard localRows={studyRows} licenceTitle={licenceTitle} />

          </section>

          {/* ── HUB ONE ─────────────────────────────────────────── */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader className="pb-2">
              <CardTitle className="flex flex-wrap items-center gap-2 font-display font-extrabold tracking-tight text-[#0b1e3a]">
                {t('acnHubTitle')}
                <LevelPins pins={data.hub.pins} />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm text-[#334155]">
                <span className="text-[#64748b]">{t('acnHubTitle')} — </span>
                <span className="font-semibold text-[#0b1e3a]">{levelLabel}</span>
              </div>

              {/* Validade do moderador fundador ao lado do status (o pin
                  está no título do cartão): é o rótulo do pin, não um
                  segundo controle. */}
              {data.hub.isFoundingModerator &&
                data.reviewer.active &&
                fmtDate(data.reviewer.expiresAt) && (
                  <p className="text-sm text-[#334155]">
                    <span className="font-medium text-[#0b1e3a]">{t('hbFoundingMod')}</span>
                    {' — '}
                    {t('acnValidUntil')} {fmtDate(data.reviewer.expiresAt)}
                  </p>
                )}

              <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <dt className="text-xs text-[#64748b]">{t('acnPoints')}</dt>
                  <dd className="text-lg font-semibold text-[#0b1e3a]">{data.hub.pointsBalance}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#64748b]">{t('acnValidated')}</dt>
                  <dd className="text-lg font-semibold text-[#0b1e3a]">{data.hub.validatedTotal}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#64748b]">{t('acnPosts')}</dt>
                  <dd className="text-lg font-semibold text-[#0b1e3a]">{data.hub.postsCount}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#64748b]">{t('acnCouponCredit')}</dt>
                  <dd className="text-lg font-semibold text-[#0b1e3a]">
                    C${(data.hub.couponCreditCents / 100).toFixed(2)}
                  </dd>
                </div>
              </dl>

              {/* Fórum Dúvidas & Respostas — o reconhecimento aqui é a
                  resposta aceite (regra do dono: sem pontos no fórum). */}
              {data.forum && (
                <div className="border-t border-[#e2e8f0] pt-3">
                  <p className="text-xs font-bold tracking-wide text-[#64748b] uppercase">{t('fmTitle')}</p>
                  <dl className="mt-2 grid grid-cols-3 gap-3">
                    <div>
                      <dt className="text-xs text-[#64748b]">{t('fmStatAccepted')}</dt>
                      <dd className="text-lg font-semibold text-[#0b1e3a]">{data.forum.accepted}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#64748b]">{t('fmStatTopics')}</dt>
                      <dd className="text-lg font-semibold text-[#0b1e3a]">{data.forum.topics}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#64748b]">{t('fmStatFollowing')}</dt>
                      <dd className="text-lg font-semibold text-[#0b1e3a]">{data.forum.following}</dd>
                    </div>
                  </dl>
                </div>
              )}

              {/* Asas de conclusão FAM, junto das outras conquistas. */}
              {famWings.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-[#64748b]">{t('fmWingsEarned')}</span>
                  <LevelPins pins={famWings} />
                </div>
              )}

              <div className="space-y-1 text-sm text-[#334155]">
                {data.hub.validatedTotal === 0 && (
                  <p>0 {t('acnOf')} 1 {t('acnTowardContributor')}</p>
                )}
                {(data.hub.aircraftList ?? HUB_AIRCRAFT).map((ac) => {
                  const n = data.hub.validatedByAircraft[ac.slug] ?? 0;
                  if (n <= 0 || n >= HUB_SPECIALIST_THRESHOLD) return null;
                  return (
                    <p key={ac.slug}>
                      {n} {t('acnOf')} {HUB_SPECIALIST_THRESHOLD} {t('acnTowardSpecialist')} — {ac.name}
                    </p>
                  );
                })}
                {data.hub.specialistAircraft.map((slug) => {
                  const ac = (data.hub.aircraftList ?? HUB_AIRCRAFT).find((a) => a.slug === slug);
                  const n = data.hub.validatedByAircraft[slug] ?? 0;
                  return (
                    <p key={slug}>
                      {ac ? ac.name : slug} — {n} {t('acnValidated').toLowerCase()}
                    </p>
                  );
                })}
              </div>
            </CardContent>
          </Card>
          </>
          )}

          {tab === 'profile' && (
          <>
          {/* ── LOGBOOK ─────────────────────────────────────────── */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader className="pb-2">
              <CardTitle className="font-display font-extrabold tracking-tight text-[#0b1e3a]">{t('acnLogbookTitle')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {data.logbooks.length === 0 && deviceEntries === 0 ? (
                <p className="text-sm text-[#64748b]">{t('acnNoLogbook')}</p>
              ) : (
                <ul className="divide-y divide-[#eef1f5]">
                  {data.logbooks.map((lb, i) => (
                    <li key={`${lb.licenceKey ?? 'x'}-${i}`} className="flex flex-wrap items-center justify-between gap-2 py-2">
                      <span className="text-sm font-medium text-[#0b1e3a]">
                        {lb.licenceKey ? licenceTitle(lb.licenceKey) : t('acnLogbookTitle')}
                      </span>
                      <span className="text-xs text-[#64748b]">
                        {t('acnSignatories')}: <span className="text-[#0b1e3a]">{lb.signatoriesVerified}/{lb.signatoriesTotal}</span> {t('acnVerified')}
                        {' · '}<span className="text-[#0b1e3a]">{lb.tasksSigned}</span> {t('acnTasksSigned')}
                        {lb.tasksPending > 0 && (
                          <>{' · '}<span className="text-[#0b1e3a]">{lb.tasksPending}</span> {t('acnTasksPending')}</>
                        )}
                      </span>
                    </li>
                  ))}
                  {deviceEntries > 0 && (
                    <li className="flex flex-wrap items-center justify-between gap-2 py-2">
                      <span className="text-sm font-medium text-[#0b1e3a]">{t('acnLogbookEntriesDevice')}</span>
                      <span className="text-xs text-[#64748b]">{deviceEntries}</span>
                    </li>
                  )}
                </ul>
              )}
            </CardContent>
          </Card>

          {/* ── ADMIN (WS6) ───────────────────────────────────────
              Entrada discreta pro painel de administração, no FIM da
              página. Render condicional de verdade: quem não é admin
              (isSiteAdmin calculado no servidor) não recebe nada no DOM. */}
          {data.admin?.isSiteAdmin && (
            <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
              <CardHeader className="pb-2">
                <CardTitle className="font-display font-extrabold tracking-tight text-[#0b1e3a]">{t('acnAdminPanel')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-[#64748b]">{t('acnAdminPanelBody')}</p>
                <Button
                  asChild
                  size="sm"
                  className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400"
                >
                  <Link href="/app/admin">{t('acnAdminPanel')}</Link>
                </Button>
              </CardContent>
            </Card>
          )}
          </>
          )}
        </>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------

function ChangePassword() {
  const { t } = useLang();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [saving, setSaving] = useState(false);
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function submit() {
    setOk(false);
    setErr(null);
    if (next.length < 8) {
      setErr(t('acnPasswordShort'));
      return;
    }
    if (next !== confirm) {
      setErr(t('acnPasswordMismatch'));
      return;
    }
    setSaving(true);
    try {
      const res = await fetch('/api/me/password', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ currentPassword: current, newPassword: next }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        throw new Error(data?.message || 'error');
      }
      setOk(true);
      setCurrent('');
      setNext('');
      setConfirm('');
    } catch (e: any) {
      const msg = String(e?.message || '');
      setErr(msg.includes('Current password') ? t('acnPasswordWrong') : t('acnPasswordError'));
    } finally {
      setSaving(false);
    }
  }

  const inputCls =
    'w-full rounded-xl border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#0b1e3a] outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/30';

  return (
    <div className="space-y-3">
      <div className="text-sm font-semibold text-[#0b1e3a]">{t('acnPasswordTitle')}</div>

      <div className="grid gap-3 sm:grid-cols-3">
        <label className="block">
          <span className="mb-1 block text-xs text-[#64748b]">{t('acnCurrentPassword')}</span>
          <input
            type="password"
            autoComplete="current-password"
            className={inputCls}
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs text-[#64748b]">{t('acnNewPassword')}</span>
          <input
            type="password"
            autoComplete="new-password"
            className={inputCls}
            value={next}
            onChange={(e) => setNext(e.target.value)}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs text-[#64748b]">{t('acnConfirmPassword')}</span>
          <input
            type="password"
            autoComplete="new-password"
            className={inputCls}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button
          size="sm"
          className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400"
          onClick={submit}
          disabled={saving || !current || !next || !confirm}
        >
          {saving ? t('acnPasswordSaving') : t('acnPasswordBtn')}
        </Button>
        {ok && <span className="text-xs font-medium text-emerald-700">{t('acnPasswordOk')}</span>}
        {err && <span className="text-xs font-medium text-red-700">{err}</span>}
      </div>

      <p className="text-xs text-[#64748b]">{t('acnGoogleHint')}</p>
    </div>
  );
}

// ---------------------------------------------------------------------------

function ManageBilling() {
  const { t } = useLang();
  const [opening, setOpening] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function open() {
    setOpening(true);
    setErr(null);
    try {
      const res = await fetch('/api/me/billing-portal', { method: 'POST' });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.url) throw new Error(data?.error || 'portal');
      window.location.href = data.url as string;
    } catch {
      setErr(t('acnBillingError'));
      setOpening(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        size="sm"
        className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400"
        onClick={open}
        disabled={opening}
      >
        {opening ? t('acnBillingOpening') : t('acnManageBilling')}
      </Button>
      {err && <span className="text-xs font-medium text-red-700">{err}</span>}
    </div>
  );
}
