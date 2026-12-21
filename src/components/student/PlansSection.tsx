'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import { ROUTES } from '@/lib/routes';
import { useLang, type DictKey } from '@/lib/i18n';
import {
  ONE_TIME_PRICE,
  checkoutReviewHref,
  type CheckoutProduct,
} from '@/lib/checkoutClient';
import {
  getLicenseExperience,
  getStudentState,
  type StudentState,
} from '@/lib/entitlementsClient';
import type { LicenseExperience } from '@/lib/planEntitlements';
import {
  bundleProduct,
  bundleSaveVsSeparately,
  getFamily,
  licenceProducts,
  type Family,
} from '@/lib/families';
import { FAM_COURSES, isTrainingCourse } from '@/lib/fam/courses';

import { BookOpen, Check, ChevronDown, ChevronUp } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

type LicenseId = 'regs' | 'm' | 'e' | 's' | 'balloons';
type FaaLicenseId = 'faa-general' | 'faa-airframe' | 'faa-powerplant';
type AnacLicenseId = 'anac-basico' | 'anac-cel' | 'anac-gmp' | 'anac-avi';
type EasaLicenseId = 'easa-a' | 'easa-b1' | 'easa-b2' | 'easa-b3';

// Ordem de exibição das licenças AME é apresentação; QUEM existe (e os
// preços, via checkoutClient) vem do registro único (lib/families).
const AME_DISPLAY_ORDER: LicenseId[] = ['m', 'e', 's', 'balloons', 'regs'];
const AME_LICENSE_IDS: LicenseId[] = AME_DISPLAY_ORDER.filter((id) =>
  licenceProducts(getFamily('ame')).some((p) => p.id === id),
);
const FAA_LICENSE_IDS: FaaLicenseId[] = licenceProducts(getFamily('faa')).map(
  (p) => p.id as FaaLicenseId,
);
const ANAC_LICENSE_IDS: AnacLicenseId[] = licenceProducts(getFamily('anac')).map(
  (p) => p.id as AnacLicenseId,
);
const EASA_LICENSE_IDS: EasaLicenseId[] = licenceProducts(getFamily('easa')).map(
  (p) => p.id as EasaLicenseId,
);

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

/**
 * Uma opção de plano selecionável: a LINHA INTEIRA é o alvo do toque
 * (nada de botãozinho h-8), com estado de seleção visível (fundo navy +
 * bolinha marcada). Tocar só seleciona — nunca dispara rede.
 * (Peça compartilhada: revisão de compra e cartão de desbloqueio.)
 */
export function PlanOption({
  active,
  onSelect,
  title,
  subtitle,
}: {
  active: boolean;
  onSelect: () => void;
  title: string;
  subtitle: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      onClick={onSelect}
      className={[
        'flex min-h-[56px] w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition-colors',
        active
          ? 'border-[#0b1e3a] bg-[#0b1e3a] text-white'
          : 'border-[#d7dee8] bg-white text-[#0b1e3a] hover:bg-[#f7f8fa]',
      ].join(' ')}
    >
      <span
        className={[
          'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border',
          active
            ? 'border-white bg-white text-[#0b1e3a]'
            : 'border-[#94a3b8] text-transparent',
        ].join(' ')}
      >
        <Check className="h-3 w-3" strokeWidth={3.5} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold">{title}</span>
        <span
          className={`block text-xs ${active ? 'text-white/75' : 'text-[#64748b]'}`}
        >
          {subtitle}
        </span>
      </span>
    </button>
  );
}

// ---------------------------------------------------------------------------
// Esqueleto da Vitrine, estágio 3 (30/nov/2026, design seção 7): Meus
// Planos agrupado POR FAMÍLIA, na ordem do registro — uma LINHA por
// produto, com selo de estado, a data que importa e UMA ação, a certa
// pro estado:
//   - não tem / venceu → Buy (link pra MESMA revisão de compra dos
//     estágios 1–2, com o produto pré-selecionado; a forma único ×
//     mensal é escolhida lá, onde há mensal);
//   - mensal → Manage billing (portal do Stripe, como na seção de
//     faturamento da conta);
//   - passe único ativo → ação nenhuma (gestão nenhuma é precisa).
// Bundle NÃO duplica linhas: a linha do pacote existe uma vez e as
// licenças-membro ganham só o marcador "via Bundle" (a origem vem do
// histórico de compras ativo, exposto pelo /api/me/student). Família
// `coming` (ANAC/EASA) não aparece — não há o que gerir. Grupo com
// mais de 6 linhas nasce colapsado no resumo (a régua que salva o
// EASA). O Logbook mora no grupo "Ferramentas da casa": é transversal,
// não pertence a família nenhuma.
// ---------------------------------------------------------------------------

type BadgeTone = 'amber' | 'emerald' | 'slate' | 'red';

const BADGE_CLS: Record<BadgeTone, string> = {
  amber: 'border-amber-300 bg-amber-100 text-amber-800',
  emerald: 'border-emerald-300 bg-emerald-100 text-emerald-800',
  slate: 'border-[#d7dee8] bg-[#f7f8fa] text-[#334155]',
  red: 'border-red-300 bg-red-100 text-red-800',
};

type PlanRow = {
  key: string;
  name: string;
  badge: { label: string; tone: BadgeTone } | null;
  /** Marcador de origem (ex.: "via All Licences Bundle"). */
  marker?: string | null;
  secondary?: string | null;
  detail?: string | null;
  dateLine?: string | null;
  dateTone?: 'ok' | 'bad';
  action?: React.ReactNode;
  /** Conta como ativo no resumo do grupo. */
  active: boolean;
};

function StateBadge({ label, tone }: { label: string; tone: BadgeTone }) {
  return (
    <Badge className={`rounded-full border ${BADGE_CLS[tone]}`}>{label}</Badge>
  );
}

function BuyLink({ product, label }: { product: CheckoutProduct; label: string }) {
  return (
    <Button
      asChild
      size="sm"
      className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400"
    >
      <Link href={checkoutReviewHref(product, 'one-time')}>{label}</Link>
    </Button>
  );
}

/** Manage billing = portal hospedado do Stripe (o mesmo da seção de
 *  faturamento da conta): métodos, faturas e cancelar o mensal. */
function ManageBillingButton() {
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
    <span className="flex items-center gap-2">
      <Button
        size="sm"
        className="border border-[#d7dee8] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
        onClick={open}
        disabled={opening}
      >
        {opening ? t('acnBillingOpening') : t('acnManageBilling')}
      </Button>
      {err && <span className="text-xs font-medium text-red-700">{err}</span>}
    </span>
  );
}

function PlanRowItem({ row }: { row: PlanRow }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-[#0b1e3a]">{row.name}</span>
          {row.badge && <StateBadge label={row.badge.label} tone={row.badge.tone} />}
          {row.marker && (
            <span className="text-xs font-medium text-[#b45309]">{row.marker}</span>
          )}
        </div>
        {row.secondary && (
          <div className="mt-0.5 text-sm text-[#64748b]">{row.secondary}</div>
        )}
        {row.detail && (
          <div className="mt-0.5 text-xs text-[#0b1e3a]/55">{row.detail}</div>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-3">
        {row.dateLine && (
          <span
            className={`text-xs font-medium ${
              row.dateTone === 'bad' ? 'text-red-700' : 'text-emerald-700'
            }`}
          >
            {row.dateLine}
          </span>
        )}
        {row.action}
      </div>
    </li>
  );
}

/**
 * Grupo de família (ou das ferramentas da casa): cartão branco com o
 * medalhão e o resumo "X de Y ativos" no cabeçalho. Etapa 1 do
 * redesign (16/dez/2026, mock conta.html): TODOS os grupos nascem
 * colapsados no resumo — o detalhe completo por passe vive dentro da
 * expansão ("resumos primeiro; o detalhe está a uma expansão"). Antes
 * só grupos com mais de 6 linhas colapsavam (régua do design 7.4).
 */
function FamilyGroup({
  emblem,
  icon,
  title,
  summary,
  rows,
  emptyLine,
  footer,
}: {
  emblem?: string;
  icon?: React.ReactNode;
  title: string;
  summary?: string | null;
  rows: PlanRow[];
  emptyLine?: string | null;
  footer?: React.ReactNode;
}) {
  const { t } = useLang();
  const collapsible = true;
  const [open, setOpen] = useState(false);
  const showRows = !collapsible || open;

  return (
    <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
      <CardHeader className="px-5 pt-4 pb-2">
        <div className="flex items-center gap-3">
          {emblem ? (
            <Image
              src={emblem}
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 shrink-0"
              aria-hidden
            />
          ) : (
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0b1e3a] text-white">
              {icon}
            </span>
          )}
          <CardTitle className="font-display font-extrabold tracking-tight text-[#0b1e3a]">{title}</CardTitle>
          {summary && (
            <span className="ml-auto text-xs text-[#64748b]">{summary}</span>
          )}
        </div>
      </CardHeader>

      <CardContent className="px-0 pb-3 pt-0">
        {showRows &&
          (rows.length > 0 ? (
            <ul className="divide-y divide-[#eef1f5]">
              {rows.map((row) => (
                <PlanRowItem key={row.key} row={row} />
              ))}
            </ul>
          ) : emptyLine ? (
            <p className="px-5 py-2 text-sm text-[#64748b]">{emptyLine}</p>
          ) : null)}

        {footer}

        {collapsible && (
          <div className="px-5 pt-2">
            <Button
              variant="outline"
              size="sm"
              className="border-[#d7dee8] bg-[#f7f8fa] text-[#0b1e3a] hover:bg-[#e6ebf1]"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? (
                <>
                  <ChevronUp className="mr-1 h-4 w-4" />
                  {t('plCollapse')}
                </>
              ) : (
                <>
                  <ChevronDown className="mr-1 h-4 w-4" />
                  {t('plExpand')}
                </>
              )}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Nomes e descrições exibidos saem do dicionário, como sempre.
const LICENCE_TITLE_KEY: Record<string, DictKey> = {
  m: 'apMName',
  e: 'apEName',
  s: 'apSName',
  balloons: 'hmBalloons',
  'faa-general': 'apFaaGeneralName',
  'faa-airframe': 'apFaaAirframeName',
  'faa-powerplant': 'apFaaPowerplantName',
  'anac-basico': 'apAnacBasicoName',
  'anac-cel': 'apAnacCelName',
  'anac-gmp': 'apAnacGmpName',
  'anac-avi': 'apAnacAviName',
  'easa-a': 'apEasaAName',
  'easa-b1': 'apEasaB1Name',
  'easa-b2': 'apEasaB2Name',
  'easa-b3': 'apEasaB3Name',
};
const LICENCE_DESC_KEY: Record<string, DictKey> = {
  m: 'apMDesc',
  e: 'apEDesc',
  s: 'apSDesc',
  balloons: 'apBDesc',
  regs: 'apRegsDesc',
  'faa-general': 'apFaaGeneralDesc',
  'faa-airframe': 'apFaaAirframeDesc',
  'faa-powerplant': 'apFaaPowerplantDesc',
  'anac-basico': 'apAnacBasicoDesc',
  'anac-cel': 'apAnacCelDesc',
  'anac-gmp': 'apAnacGmpDesc',
  'anac-avi': 'apAnacAviDesc',
  'easa-a': 'apEasaADesc',
  'easa-b1': 'apEasaB1Desc',
  'easa-b2': 'apEasaB2Desc',
  'easa-b3': 'apEasaB3Desc',
};
const BUNDLE_NAME_KEY: Record<string, DictKey> = {
  ame: 'hmPlanBundle',
  faa: 'apFaaBundleName',
  anac: 'apAnacBundleName',
  easa: 'apEasaBundleName',
};

/**
 * "My plans" — a metade de gestão de planos de Minha Conta
 * (/app/account, seção id="plans"). Desde o estágio 3 do Esqueleto da
 * Vitrine (30/nov/2026): agrupada por família, na ordem do registro.
 * O premium só é concedido pelo webhook depois do pagamento — nada é
 * liberado no cliente. Navegação pras licenças mora nos cartões do
 * Study Hub (um controle por destino).
 */
export default function PlansSection({
  hideRefreshButton = false,
  refreshSignal = 0,
}: {
  /** Etapa 1 do redesign: montada dentro de My Account, a secção NÃO
   *  mostra o seu próprio Refresh — o Refresh único da página (que
   *  actualiza conta + snapshot de planos) é o único controlo. */
  hideRefreshButton?: boolean;
  /** Incrementado pelo Refresh da página: cada incremento dispara um
   *  refresh forçado do snapshot de planos. */
  refreshSignal?: number;
} = {}) {
  const { t, lang } = useLang();
  const [ready, setReady] = useState(false);
  const [student, setStudent] = useState<StudentState | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  async function refresh(force = false) {
    setRefreshing(true);
    try {
      const s = await getStudentState({ force });
      setStudent(s);
    } finally {
      setRefreshing(false);
      setReady(true);
    }
  }

  useEffect(() => {
    refresh(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Refresh único da página da conta (Etapa 1): o sinal do pai
  // actualiza ESTE snapshot também — a lógica de refresh fica, o
  // controlo duplicado é que desaparece.
  useEffect(() => {
    if (refreshSignal > 0) refresh(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshSignal]);

  const fmtDate = (iso: string | null | undefined) => {
    if (!iso) return null;
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return null;
    return new Intl.DateTimeFormat(
      lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA',
      { year: 'numeric', month: 'short', day: 'numeric' },
    ).format(d);
  };

  const groups = useMemo(() => {
    if (!student) return null;
    const now = Date.now();

    const licenceTitle = (id: string): string => {
      if (id === 'regs') return `REGS (${t('prGlobal')})`;
      const key = LICENCE_TITLE_KEY[id];
      return key ? t(key) : id.toUpperCase();
    };

    /** Passe que JÁ venceu: a linha crua guarda planType/expiresAt,
     *  mas a experiência efetiva voltou a basic no snapshot. */
    const isExpired = (exp: LicenseExperience | null): boolean =>
      !!exp &&
      exp.plan !== 'premium' &&
      !!exp.planType &&
      !!exp.expiresAt &&
      Date.parse(exp.expiresAt) <= now;

    const capabilities = (exp: LicenseExperience): string =>
      `${t('plFlashcards')}: ${exp.flashcards} • ${t('plPractice')}: ${exp.practice} • ${t('plTest')}: ${exp.test} • ${t('plLogbook')}: ${exp.logbook ? t('plYes') : t('plNo')}`;

    const licenceRow = (family: Family, id: string): PlanRow => {
      const exp = getLicenseExperience(student, id);
      const tier = exp?.plan ?? 'basic';
      const premium = tier === 'premium';
      const monthly = premium && exp?.planType === 'monthly';
      const expired = isExpired(exp);
      const bundle = bundleProduct(family);
      const viaBundle =
        premium &&
        !!bundle?.bundleOf?.includes(id) &&
        student.bundlesOwned.includes(bundle.id);

      const badge = monthly
        ? { label: t('plStatusMonthly'), tone: 'emerald' as BadgeTone }
        : premium
          ? { label: t('plStatusPremium'), tone: 'amber' as BadgeTone }
          : expired
            ? { label: t('plStatusExpired'), tone: 'red' as BadgeTone }
            : tier === 'standard'
              ? { label: t('plStatusStandard'), tone: 'emerald' as BadgeTone }
              : { label: t('plStatusFree'), tone: 'slate' as BadgeTone };

      let dateLine: string | null = null;
      let dateTone: 'ok' | 'bad' = 'ok';
      if (monthly && exp?.expiresAt) {
        dateLine = fill(t('plRenews'), { date: fmtDate(exp.expiresAt)! });
      } else if (premium && exp?.expiresAt) {
        dateLine = `${t('acnValidUntil')} ${fmtDate(exp.expiresAt)}`;
      } else if (premium && exp?.grantedAt) {
        dateLine = `${t('acnActiveSince')} ${fmtDate(exp.grantedAt)}`;
      } else if (premium) {
        dateLine = t('acnStatusActive');
      } else if (expired && exp?.expiresAt) {
        dateLine = `${t('acnValidUntil')} ${fmtDate(exp.expiresAt)}`;
        dateTone = 'bad';
      }

      const action = !premium ? (
        <BuyLink
          product={id as CheckoutProduct}
          label={`${expired ? t('plRenew') : t('prBuy')} — ${ONE_TIME_PRICE[id as CheckoutProduct]}`}
        />
      ) : monthly && !viaBundle ? (
        <ManageBillingButton />
      ) : null;

      return {
        key: id,
        name: licenceTitle(id),
        badge,
        marker:
          viaBundle && bundle
            ? fill(t('plViaBundle'), { name: t(BUNDLE_NAME_KEY[family.id]) })
            : null,
        secondary: t(LICENCE_DESC_KEY[id]),
        detail: exp ? capabilities(exp) : null,
        dateLine,
        dateTone,
        action,
        active: premium,
      };
    };

    const bundleRow = (family: Family): PlanRow | null => {
      const bundle = bundleProduct(family);
      if (!bundle?.bundleOf) return null;
      const members = bundle.bundleOf;
      const memberExps = members.map((id) => getLicenseExperience(student, id));
      const allPremium = memberExps.every((e) => e?.plan === 'premium');
      const ownedPurchase = student.bundlesOwned.includes(bundle.id);
      // Mensal DE PACOTE: compra de pacote ativa + membros no mensal.
      // (Membros mensais comprados avulsos gerem-se nas próprias
      // linhas — o pacote, nesse caso, nem foi comprado.)
      const monthly =
        allPremium &&
        ownedPurchase &&
        memberExps.some((e) => e?.planType === 'monthly');
      const sharedExpiry = memberExps.find((e) => e?.expiresAt)?.expiresAt ?? null;
      const save = bundleSaveVsSeparately(bundle, lang);
      const subtitle =
        family.id === 'ame'
          ? `${t('prF5')} • ${t('prF7')}`
          : family.id === 'anac'
            ? t('apAnacBundleDesc')
            : family.id === 'easa'
              ? t('apEasaBundleDesc')
              : t('apFaaBundleDesc');

      return {
        key: bundle.id,
        name: t(BUNDLE_NAME_KEY[family.id]),
        badge: allPremium
          ? monthly
            ? { label: t('plStatusMonthly'), tone: 'emerald' as BadgeTone }
            : { label: t('plStatusPremium'), tone: 'amber' as BadgeTone }
          : { label: t('plNotOwned'), tone: 'slate' as BadgeTone },
        secondary: allPremium
          ? ownedPurchase
            ? subtitle
            : family.id === 'ame'
              ? t('plBundleOwned')
              : family.id === 'anac'
                ? t('plAnacBundleOwned')
                : family.id === 'easa'
                  ? t('plEasaBundleOwned')
                  : t('plFaaBundleOwned')
          : subtitle,
        detail:
          !allPremium && save
            ? fill(t('plBundleSave'), { save, count: members.length })
            : null,
        dateLine: allPremium
          ? monthly && sharedExpiry
            ? fill(t('plRenews'), { date: fmtDate(sharedExpiry)! })
            : sharedExpiry
              ? `${t('acnValidUntil')} ${fmtDate(sharedExpiry)}`
              : null
          : null,
        action: !allPremium ? (
          <BuyLink
            product={bundle.id as CheckoutProduct}
            label={`${t('prBuy')} — ${ONE_TIME_PRICE[bundle.id as CheckoutProduct]}`}
          />
        ) : monthly ? (
          <ManageBillingButton />
        ) : null,
        active: allPremium,
      };
    };

    const licenceGroup = (family: Family, order: string[]) => {
      const ids = order.filter((id) =>
        licenceProducts(family).some((p) => p.id === id),
      );
      const rows = ids.map((id) => licenceRow(family, id));
      const bRow = bundleRow(family);
      if (bRow) rows.push(bRow);
      const activeCount = rows.filter(
        (r) => r.active && ids.includes(r.key),
      ).length;
      return {
        key: family.id,
        emblem: family.emblem,
        title: family.name,
        summary: fill(t('plGroupSummary'), {
          active: activeCount,
          total: ids.length,
        }),
        rows,
      };
    };

    // FAM One: só os cursos DELE entram (comprados ou já vencidos) —
    // descoberta é na área FAM e no /pricing, gestão é aqui.
    // Cursos de TREINAMENTO (decisão do proprietário, 6/dez/2026) têm
    // grupo próprio, fora do grupo FAM One — não são familiarização.
    const famFamily = getFamily('fam');
    const famRows: PlanRow[] = [];
    const trainingRows: PlanRow[] = [];
    for (const course of FAM_COURSES) {
      const exp = getLicenseExperience(student, course.product);
      const premium = exp?.plan === 'premium';
      const expired = isExpired(exp);
      if (!premium && !expired) continue;
      (isTrainingCourse(course) ? trainingRows : famRows).push({
        key: course.product,
        name: course.title,
        badge: premium
          ? { label: t('plStatusOwned'), tone: 'amber' as BadgeTone }
          : { label: t('plStatusExpired'), tone: 'red' as BadgeTone },
        dateLine: premium
          ? exp?.expiresAt
            ? `${t('acnValidUntil')} ${fmtDate(exp.expiresAt)}`
            : exp?.grantedAt
              ? `${t('acnActiveSince')} ${fmtDate(exp.grantedAt)}`
              : t('acnStatusActive')
          : exp?.expiresAt
            ? `${t('acnValidUntil')} ${fmtDate(exp.expiresAt)}`
            : null,
        dateTone: premium ? 'ok' : 'bad',
        action: expired ? (
          <Link
            href={ROUTES.famCourse(course.slug)}
            className="text-sm font-semibold text-[#b45309] underline underline-offset-2 hover:text-[#92400e]"
          >
            {t('plRenew')}
          </Link>
        ) : null,
        active: premium,
      });
    }
    const famGroup = {
      key: famFamily.id,
      emblem: famFamily.emblem,
      title: famFamily.name,
      summary: fill(t('plGroupSummary'), {
        active: famRows.filter((r) => r.active).length,
        total: FAM_COURSES.filter((c) => !isTrainingCourse(c)).length,
      }),
      rows: famRows,
      emptyLine: t('plFamNone'),
      footer: (
        <div className="px-5 pt-2">
          <Link
            href={ROUTES.fam}
            className="text-sm font-semibold text-[#b45309] underline underline-offset-2 hover:text-[#92400e]"
          >
            {t('pvSeeAllCourses')}
          </Link>
        </div>
      ),
    };

    // Grupo de TREINAMENTO: estatuto próprio (decisão do proprietário,
    // 6/dez/2026) — o Human Factors One não é um curso FAM One. O
    // medalhão é a moeda própria da área (arte aprovada pelo
    // proprietário, 6/dez/2026 ~23:19); até ela existir, o grupo
    // tomava emprestado o emblema da família FAM.
    const trainingGroup = {
      key: 'training',
      emblem: '/emblems/training.png',
      title: t('trChip'),
      summary: fill(t('plGroupSummary'), {
        active: trainingRows.filter((r) => r.active).length,
        total: FAM_COURSES.filter((c) => isTrainingCourse(c)).length,
      }),
      rows: trainingRows,
      emptyLine: t('plTrainingNone'),
      footer: (
        <div className="px-5 pt-2">
          <Link
            href={ROUTES.training}
            className="text-sm font-semibold text-[#b45309] underline underline-offset-2 hover:text-[#92400e]"
          >
            {t('pvSeeAllTrainingCourses')}
          </Link>
        </div>
      ),
    };

    // Ferramentas da casa: o Logbook. Incluído num passe vigente diz
    // em qual; avulso é assinatura anual própria (portal do Stripe);
    // sem nada, a compra é a do produto 'logbook' na revisão.
    const ame = getFamily('ame');
    const faa = getFamily('faa');
    const anac = getFamily('anac');
    const easa = getFamily('easa');
    let includedIn: string | null = null;
    for (const family of [ame, faa, anac, easa]) {
      const bundle = bundleProduct(family);
      for (const p of licenceProducts(family)) {
        const exp = getLicenseExperience(student, p.id);
        if (exp?.plan === 'premium' && exp.logbook) {
          includedIn =
            bundle &&
            bundle.bundleOf?.includes(p.id) &&
            student.bundlesOwned.includes(bundle.id)
              ? t(BUNDLE_NAME_KEY[family.id])
              : licenceTitle(p.id);
          break;
        }
      }
      if (includedIn) break;
    }
    const grantLogbook =
      student.licenseEntitlements['logbook']?.plan === 'premium';
    let standaloneExpiry: string | null = null;
    for (const id of AME_LICENSE_IDS) {
      const exp = getLicenseExperience(student, id);
      if (
        exp?.logbookExpiresAt &&
        (!standaloneExpiry || exp.logbookExpiresAt > standaloneExpiry)
      ) {
        standaloneExpiry = exp.logbookExpiresAt;
      }
    }
    const standaloneActive =
      !!standaloneExpiry && Date.parse(standaloneExpiry) > now;

    const logbookRow: PlanRow =
      includedIn || grantLogbook
        ? {
            key: 'logbook',
            name: t('acnLogbookAccess'),
            badge: { label: t('plStatusIncluded'), tone: 'emerald' },
            secondary: includedIn
              ? fill(t('plIncludedIn'), { name: includedIn })
              : null,
            active: true,
          }
        : standaloneActive
          ? {
              key: 'logbook',
              name: t('acnLogbookAccess'),
              badge: { label: t('acnStatusActive'), tone: 'emerald' },
              dateLine: `${t('acnValidUntil')} ${fmtDate(standaloneExpiry)}`,
              action: <ManageBillingButton />,
              active: true,
            }
          : {
              key: 'logbook',
              name: t('acnLogbookAccess'),
              badge: standaloneExpiry
                ? { label: t('plStatusExpired'), tone: 'red' }
                : { label: t('plNotOwned'), tone: 'slate' },
              dateLine: standaloneExpiry
                ? `${t('acnValidUntil')} ${fmtDate(standaloneExpiry)}`
                : null,
              dateTone: standaloneExpiry ? 'bad' : 'ok',
              action: (
                <BuyLink
                  product="logbook"
                  label={`${standaloneExpiry ? t('plRenew') : t('prBuy')} — ${ONE_TIME_PRICE.logbook} ${t('prPerYear')}`}
                />
              ),
              active: false,
            };

    const toolsGroup = {
      key: 'tools',
      emblem: undefined,
      title: t('plHouseTools'),
      summary: null,
      rows: [logbookRow],
      emptyLine: null,
      footer: null,
    };

    // Ordem do registro; família `coming` não aparece (nada a gerir).
    // EASA (fiação comercial, 12/dez/2026): o grupo entra SOZINHO no
    // dia do flip — enquanto a família estiver 'coming', Meus Planos
    // não mostra nem vende nada dela.
    return [
      licenceGroup(ame, AME_DISPLAY_ORDER as string[]),
      licenceGroup(faa, FAA_LICENSE_IDS as string[]),
      licenceGroup(anac, ANAC_LICENSE_IDS as string[]),
      ...(easa.status === 'live'
        ? [licenceGroup(easa, EASA_LICENSE_IDS as string[])]
        : []),
      famGroup,
      trainingGroup,
      toolsGroup,
    ];
  }, [student, t, lang]);

  return (
    <section id="plans" className="space-y-4 scroll-mt-28">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">{t('myPlans')}</div>
          <h2 className="mt-1.5 font-display text-2xl font-black tracking-tight text-[#0b1e3a]">
            {t('plHeading')}
          </h2>
          <p className="text-sm text-[#64748b]">{t('plSubtitle')}</p>
          <p className="mt-1 text-sm font-medium text-[#b45309]">
            {t('foundingEndsNote')}
          </p>
        </div>

        {!hideRefreshButton && (
          <Button
            variant="outline"
            className="border-[#d7dee8] bg-[#f7f8fa] text-[#0b1e3a] hover:bg-[#f7f8fa]"
            onClick={() => refresh(true)}
            disabled={!ready || refreshing}
          >
            {refreshing ? t('plRefreshing') : t('apRefresh')}
          </Button>
        )}
      </div>

      {/* While entitlements load, show a neutral skeleton — never render
          ownership / "Not owned" / "Locked" states before the data settles. */}
      {!ready ? (
        <div className="space-y-4" aria-busy="true">
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardContent className="px-5 py-4 text-sm text-[#64748b]">
              {t('plLoading')}
            </CardContent>
          </Card>
          {AME_LICENSE_IDS.map((id) => (
            <Card
              key={id}
              className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]"
            >
              <CardContent className="px-5 py-4">
                <div className="h-4 w-44 animate-pulse rounded bg-[#e6ebf1]" />
                <div className="mt-2 h-3 w-72 max-w-full animate-pulse rounded bg-[#eef1f5]" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : !student ? (
        <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardContent className="space-y-3 px-5 py-4 text-sm text-[#64748b]">
            <p>{t('plLoadError')}</p>
            <Button
              size="sm"
              className="border border-[#d7dee8] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
              onClick={() => refresh(true)}
              disabled={refreshing}
            >
              {refreshing ? t('plRefreshing') : t('plTryAgain')}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {groups?.map((g) => (
            <FamilyGroup
              key={g.key}
              emblem={'emblem' in g ? g.emblem : undefined}
              icon={<BookOpen className="h-5 w-5" />}
              title={g.title}
              summary={'summary' in g ? g.summary : null}
              rows={g.rows}
              emptyLine={'emptyLine' in g ? g.emptyLine : null}
              footer={'footer' in g ? g.footer : null}
            />
          ))}
        </div>
      )}
    </section>
  );
}
