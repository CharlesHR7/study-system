'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Plane,
  Radio,
  Wrench,
  Wind,
  Check,
  Heart,
} from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang, type DictKey } from '@/lib/i18n';
import {
  MONTHLY_PRICE,
  ONE_TIME_PRICE,
  REGULAR_PRICE,
  checkoutReviewHref,
  hasMonthly,
  type CheckoutPlan,
  type CheckoutProduct,
} from '@/lib/checkoutClient';
import {
  FAMILIES,
  getFamily,
  getProduct,
  licenceProducts,
  bundleProduct,
  familyUniqueQuestions,
  minOneTimeFounding,
  oneTimeCut,
  bundleSaveVsSeparately,
  type Family,
  type FamilyId,
} from '@/lib/families';
import { FAM_COURSES, isDemoCourse, isFoundingFreeCourse, isTrainingCourse } from '@/lib/fam/courses';
import { EASA_TRACKS, trackAvailability } from '@/lib/easa';
import { FamBuyButton } from '@/components/fam/FamGate';
import { PlanOption } from '@/components/student/PlansSection';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

// Superfícies da casa (padrão aprovado 20/dez/2026): substituem o
// GlassCard/GlassPanel nesta página — mesmo papel, raio e sombra do
// padrão (cartão 20px, painel 24px, sombra suave da casa).
function HouseCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] ${className ?? ''}`}
    >
      <div className="relative">{children}</div>
    </div>
  );
}

function HousePanel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[24px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] ${className ?? ''}`}
    >
      <div className="relative">{children}</div>
    </div>
  );
}

/**
 * /pricing — Esqueleto da Vitrine, estágio 1 (30/nov/2026, design
 * aprovado pelo Charles): alternador de famílias + um painel visível
 * por vez. Overview compara (cartões-família gerados do registro
 * único, lib/families); o painel de cada família vende com o cartão
 * canônico (seletor de irmãos, fundador grande + regular riscado +
 * selo do corte EXATO, forma dentro do cartão, bundle por último e
 * destacado, Buy com o preço no rótulo carregando a seleção EXATA pra
 * revisão de compra). Família 'coming' tem painel informativo que
 * não vende nada; o EASA ganha o painel de venda (EasaPanel) no dia
 * em que o registro virar 'live' — a troca é por ESTADO do registro,
 * sem código novo nesse dia (fiação comercial, 12/dez/2026). FAM é
 * grade de cursos; Logbook é faixa transversal (sem aba).
 * Âncora profunda: /pricing#faa abre direto no painel do FAA.
 */

type PanelId = 'overview' | FamilyId;

const PANEL_IDS: PanelId[] = ['overview', 'ame', 'faa', 'anac', 'easa', 'fam'];

function isPanelId(v: string): v is PanelId {
  return (PANEL_IDS as string[]).includes(v);
}

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

const REG_KEY: Partial<Record<FamilyId, DictKey>> = {
  ame: 'pvRegAme',
  faa: 'pvRegFaa',
  anac: 'pvRegAnac',
  easa: 'pvRegEasa',
};

function Feature({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-2 text-sm text-[#334155]">
      <Check className="h-4 w-4 text-[#b45309] shrink-0 mt-0.5" />
      <span>{children}</span>
    </div>
  );
}

/** Cartão informativo sem compra (o tier gratuito das famílias). */
function Plan({
  title,
  price,
  subtitle,
  features,
  footer,
  highlight,
}: {
  title: string;
  price: string;
  subtitle: string;
  features: string[];
  footer?: React.ReactNode;
  highlight?: boolean;
}) {
  return (
    <HouseCard className={highlight ? 'border-[#0b1e3a] ring-2 ring-[#0b1e3a] shadow-[0_10px_35px_rgba(13,33,63,0.14)]' : ''}>
      <div className="p-7 space-y-3">
        <div className="text-[#0b1e3a] font-semibold text-lg">{title}</div>
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-mono text-3xl font-bold text-[#0b1e3a]">{price}</span>
        </div>
        <div className="text-[#64748b] text-sm">{subtitle}</div>
        <div className="space-y-2.5">
          {features.map((f) => (
            <Feature key={f}>{f}</Feature>
          ))}
        </div>
        {footer}
      </div>
    </HouseCard>
  );
}

/**
 * Cartão COMPRÁVEL canônico (design, seção 5.4): a escolha acontece
 * AQUI — QUAL produto (seletor de irmãos, quando o cartão cobre mais
 * de um do mesmo preço/formato) e a FORMA (único × mensal, só quando
 * o produto tem mensal) — e o preço exibido acompanha a seleção. O
 * selo é o corte EXATO fundador × regular, computado do registro. O
 * botão Buy carrega EXATAMENTE essa seleção (produto + forma) pra
 * revisão de compra (/app/checkout), passando por registro/login se
 * precisar. Sem mensal = sem seletor de forma, sem linha de mensal.
 */
function BuyPlanCard({
  products,
  selectorLabels,
  selectorTextClass = 'text-sm',
  title,
  subtitle,
  monthlyHint,
  features,
  highlight,
}: {
  products: CheckoutProduct[];
  selectorLabels?: string[];
  selectorTextClass?: string;
  title: string;
  subtitle: string;
  monthlyHint?: string;
  features: string[];
  highlight?: boolean;
}) {
  const { t, lang } = useLang();
  const [selected, setSelected] = useState<CheckoutProduct>(products[0]);
  const [plan, setPlan] = useState<CheckoutPlan>('one-time');

  const product = products.includes(selected) ? selected : products[0];
  const monthlyAvailable = hasMonthly(product);
  const effPlan: CheckoutPlan = monthlyAvailable ? plan : 'one-time';
  const price =
    effPlan === 'monthly'
      ? `${MONTHLY_PRICE[product]}${t('stPerMonth')}`
      : ONE_TIME_PRICE[product];
  const regular = effPlan === 'one-time' ? REGULAR_PRICE[product] : undefined;

  const registryProduct = getProduct(product)?.product;
  const cut =
    effPlan === 'one-time' && registryProduct
      ? oneTimeCut(registryProduct, lang)
      : null;
  const bundleSave =
    effPlan === 'one-time' && registryProduct?.bundleOf
      ? bundleSaveVsSeparately(registryProduct, lang)
      : null;

  return (
    <HouseCard className={highlight ? 'border-[#0b1e3a] ring-2 ring-[#0b1e3a] shadow-[0_10px_35px_rgba(13,33,63,0.14)]' : ''}>
      <div className="p-7 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="text-[#0b1e3a] font-semibold text-lg">{title}</div>
          {cut ? (
            <span className="shrink-0 rounded-full bg-amber-500 px-2.5 py-1 text-xs font-bold text-[#0b1e3a]">
              −{cut}
            </span>
          ) : null}
        </div>

        {products.length > 1 && (
          <div className="flex gap-2" role="radiogroup" aria-label={t('coChooseProduct')}>
            {products.map((k, i) => (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={product === k}
                onClick={() => setSelected(k)}
                className={[
                  `h-10 flex-1 rounded-xl border ${selectorTextClass} font-bold transition-colors`,
                  product === k
                    ? 'border-[#0b1e3a] bg-[#0b1e3a] text-white'
                    : 'border-[#d7dee8] bg-white text-[#0b1e3a] hover:bg-[#f7f8fa]',
                ].join(' ')}
              >
                {selectorLabels?.[i] ?? k.toUpperCase()}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-mono text-3xl font-bold text-[#0b1e3a]">{price}</span>
          {regular ? (
            <s className="text-base font-medium text-[#94a3b8]">{regular}</s>
          ) : null}
        </div>

        <div>
          {effPlan === 'monthly' ? (
            <div className="text-sm font-semibold text-[#b45309]">
              {t('acnPlanMonthly')}
            </div>
          ) : (
            <>
              <div className="text-[#64748b] text-sm">{subtitle}</div>
              {monthlyHint ? (
                <div className="text-sm font-semibold text-[#b45309] mt-0.5">
                  {monthlyHint}
                </div>
              ) : null}
            </>
          )}
          {bundleSave && registryProduct?.bundleOf ? (
            <div className="text-sm font-semibold text-[#b45309] mt-0.5">
              {fill(t('pvSaveVs'), {
                save: bundleSave,
                count: registryProduct.bundleOf.length,
              })}
            </div>
          ) : null}
        </div>

        {monthlyAvailable && (
          <div className="space-y-2" role="radiogroup" aria-label={t('plChoosePlan')}>
            <PlanOption
              active={effPlan === 'one-time'}
              onSelect={() => setPlan('one-time')}
              title={`${t('plFoundingPass')} — ${ONE_TIME_PRICE[product]}`}
              subtitle={t('plOneTimeLabel')}
            />
            <PlanOption
              active={effPlan === 'monthly'}
              onSelect={() => setPlan('monthly')}
              title={`${t('stMonthly')} — ${MONTHLY_PRICE[product]}${t('stPerMonth')}`}
              subtitle={t('acnPlanMonthly')}
            />
          </div>
        )}

        <div className="space-y-2.5">
          {features.map((f) => (
            <Feature key={f}>{f}</Feature>
          ))}
        </div>

        <Button asChild className="w-full rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
          <Link href={checkoutReviewHref(product, effPlan)}>
            {t('prBuy')} — {price}
          </Link>
        </Button>
      </div>
    </HouseCard>
  );
}

/** Cartão do tier gratuito de uma família (design 5.4: depois do bundle). */
function FreeCard() {
  const { t } = useLang();
  return (
    <Plan
      title={t('prFreeTitle')}
      price="C$0"
      subtitle={t('prSubFree')}
      features={[t('prF16'), t('prF17'), t('prF18')]}
      footer={
        <Button asChild variant="outline" className="w-full rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
          <Link href={ROUTES.register}>{t('prCreate')}</Link>
        </Button>
      }
    />
  );
}

/**
 * Linha do Logbook (design 5.4/5.3): produto transversal, sem painel
 * próprio — uma linha com o Buy avulso. Mora no fim dos painéis de
 * licença e, com o texto completo, na faixa transversal do Overview
 * (um painel visível por vez: nunca dois controles na mesma tela).
 */
function LogbookBuy() {
  const { t } = useLang();
  return (
    <Button asChild className="shrink-0 rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
      <Link href={checkoutReviewHref('logbook', 'one-time')}>
        {t('prBuy')} — {ONE_TIME_PRICE.logbook} {t('prPerYear')}
      </Link>
    </Button>
  );
}

function LogbookLine() {
  const { t } = useLang();
  return (
    <div className="flex flex-col gap-3 rounded-[20px] border border-[#d7dee8] bg-white p-5 shadow-[0_8px_28px_rgba(13,33,63,0.05)] sm:flex-row sm:items-center">
      <p className="flex-1 text-sm font-medium text-[#0b1e3a]">
        {fill(t('pvLogbookLine'), { price: ONE_TIME_PRICE.logbook })}
      </p>
      <LogbookBuy />
    </div>
  );
}

/**
 * English, Math & Metrology for Mechanics (20/dez/2026, Charles):
 * as Shelves 07, 08 e 09 ganham cartões no /pricing. Seis cartões
 * consistentes: inglês avulso, Math avulso, Metrology avulso
 * (C$39,90/12 meses, add-on — os bundles NÃO o incluem, dito nos
 * cartões de bundle), bundle Licença M + Inglês (C$14,90/mês, SEM
 * Math), bundle Licença M + Math (C$14,90/mês, SEM Inglês) e o
 * bundle completo Licença M + Inglês + Math (C$16,90/mês,
 * destacado).
 * Preços dos mapas do checkoutClient (fonte da vitrine); Buy carrega
 * produto+forma exactos pra revisão de compra, e os avulsos ligam
 * também às amostras grátis públicas. Renderiza no Overview e no
 * painel AME (um painel visível por vez — nunca duplicado no ecrã).
 */
function EnglishMathSection() {
  const { t } = useLang();
  const buy = (product: CheckoutProduct, plan: CheckoutPlan, price: string) => (
    <Button asChild className="w-full rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
      <Link href={checkoutReviewHref(product, plan)}>
        {t('prBuy')} — {price}
      </Link>
    </Button>
  );
  const sample = (href: string, label: string) => (
    <Button asChild variant="outline" className="w-full rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
      <Link href={href}>{label}</Link>
    </Button>
  );
  return (
    <div className="space-y-4">
      <ShelfCaption
        shelf={`${t('shEnglish')} · ${t('shMath')} · ${t('shMetrology')}`}
        caption={t('pvEngMathD')}
      />
      <div className="grid gap-6 md:grid-cols-2 items-start">
        <Plan
          title={t('shEnglish')}
          price={ONE_TIME_PRICE.english}
          subtitle={t('pvAloneSub')}
          features={[t('pvEnglishF1'), t('pvEnglishFree')]}
          footer={
            <div className="space-y-2">
              {buy('english', 'one-time', ONE_TIME_PRICE.english)}
              {sample('/english-for-mechanics', t('hmEnglishCta'))}
            </div>
          }
        />
        <Plan
          title={t('shMath')}
          price={ONE_TIME_PRICE.math}
          subtitle={t('pvAloneSub')}
          features={[t('pvMathF1'), t('pvMathFree')]}
          footer={
            <div className="space-y-2">
              {buy('math', 'one-time', ONE_TIME_PRICE.math)}
              {sample('/math-for-mechanics', t('hmMathCta'))}
            </div>
          }
        />
        <Plan
          title={t('shMetrology')}
          price={ONE_TIME_PRICE.metrology}
          subtitle={t('pvAloneSub')}
          features={[t('pvMetrologyF1'), t('pvMetrologyFree'), t('pvMetrologyNoBundle')]}
          footer={
            <div className="space-y-2">
              {buy('metrology', 'one-time', ONE_TIME_PRICE.metrology)}
              {sample('/metrology-for-mechanics', t('hmMetrologyCta'))}
            </div>
          }
        />
        <Plan
          title="Study Sheets"
          price={t('pvSheetsIncludedPrice')}
          subtitle={t('pvSheetsIncludedSub')}
          features={[t('pvSheetsF1'), t('ctSheetsFree')]}
          footer={
            <div className="space-y-2">
              {sample('/study-sheets', t('pvSheetsCta'))}
            </div>
          }
        />
        <Plan
          title={t('pvBundleEnglishT')}
          price={`${MONTHLY_PRICE['english-bundle']}${t('stPerMonth')}`}
          subtitle={t('acnPlanMonthly')}
          features={[t('pvBundleEnglishF1'), t('pvBundleNoMath'), t('pvBundleNoMetrology')]}
          footer={buy(
            'english-bundle',
            'monthly',
            `${MONTHLY_PRICE['english-bundle']}${t('stPerMonth')}`,
          )}
        />
        <Plan
          title={t('pvBundleMathT')}
          price={`${MONTHLY_PRICE['licence-math-bundle']}${t('stPerMonth')}`}
          subtitle={t('acnPlanMonthly')}
          features={[t('pvBundleMathF1'), t('pvBundleNoEnglish'), t('pvBundleNoMetrology')]}
          footer={buy(
            'licence-math-bundle',
            'monthly',
            `${MONTHLY_PRICE['licence-math-bundle']}${t('stPerMonth')}`,
          )}
        />
        <Plan
          title={t('pvBundleAllT')}
          price={`${MONTHLY_PRICE['math-bundle']}${t('stPerMonth')}`}
          subtitle={t('acnPlanMonthly')}
          highlight
          features={[t('pvBundleAllF1'), t('pvBundleAllF2'), t('pvBundleNoMetrology')]}
          footer={buy(
            'math-bundle',
            'monthly',
            `${MONTHLY_PRICE['math-bundle']}${t('stPerMonth')}`,
          )}
        />
      </div>
    </div>
  );
}

/** Alternador de famílias: pills com medalhão; família 'coming' é
 *  pill morta (medalhão dessaturado + Soon) — o painel informativo
 *  dela se alcança pelo cartão do Overview ou por link direto
 *  (decisão 5 do design, default recomendado). */
function Switcher({
  active,
  onSelect,
}: {
  active: PanelId;
  onSelect: (p: PanelId) => void;
}) {
  const { t } = useLang();
  const pillBase =
    'inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-bold transition-colors';
  return (
    <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Families">
      <button
        type="button"
        role="tab"
        aria-selected={active === 'overview'}
        onClick={() => onSelect('overview')}
        className={`${pillBase} ${
          active === 'overview'
            ? 'border-[#0b1e3a] bg-[#0b1e3a] text-white'
            : 'border-[#d7dee8] bg-white text-[#0b1e3a] hover:bg-[#f7f8fa]'
        }`}
      >
        {t('pvOverview')}
      </button>
      {FAMILIES.map((f) => {
        if (f.status === 'coming') {
          return (
            <span
              key={f.id}
              aria-disabled="true"
              className={`${pillBase} cursor-not-allowed border-dashed border-[#d7dee8] bg-[#f7f8fa] text-[#94a3b8]`}
            >
              <Image
                src={f.emblem}
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 opacity-75 saturate-[.55]"
                aria-hidden
              />
              {f.name}
              <span className="rounded-full border border-dashed border-[#cbd5e1] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
                {t('pvSoon')}
              </span>
            </span>
          );
        }
        const isActive = active === f.id;
        return (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(f.id)}
            className={`${pillBase} ${
              isActive
                ? 'border-[#0b1e3a] bg-[#0b1e3a] text-white'
                : 'border-[#d7dee8] bg-white text-[#0b1e3a] hover:bg-[#f7f8fa]'
            }`}
          >
            <Image src={f.emblem} alt="" width={20} height={20} className="h-5 w-5" aria-hidden />
            {f.name}
          </button>
        );
      })}
    </div>
  );
}

/** Cartão-família do Overview (design 5.3), gerado do registro. */
function OverviewFamilyCard({
  family,
  onOpen,
}: {
  family: Family;
  onOpen: (p: PanelId) => void;
}) {
  const { t, lang } = useLang();
  const fmtNum = (n: number) =>
    new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA').format(n);
  const regKey = REG_KEY[family.id];

  if (family.status === 'coming') {
    return (
      <HouseCard className="border-dashed">
        <div className="space-y-3 p-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <Image
                src={family.emblem}
                alt={family.name}
                width={48}
                height={48}
                className="h-12 w-12 opacity-75 saturate-[.55]"
              />
              <div className="text-lg font-semibold text-[#0b1e3a]">{family.name}</div>
            </div>
            <span className="rounded-full border border-dashed border-[#cbd5e1] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
              {t('hmComingSoon')}
            </span>
          </div>
          {regKey ? <div className="text-sm text-[#64748b]">{t(regKey)}</div> : null}
          <div className="text-sm font-medium text-[#0b1e3a]">
            {t(family.id === 'anac' ? 'pvAnacMeta' : 'pvEasaMeta')}
          </div>
          <Button asChild variant="outline" className="w-full rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
            <button type="button" onClick={() => onOpen(family.id)}>
              {fill(t('pvHowWorks'), { family: family.name })}
            </button>
          </Button>
        </div>
      </HouseCard>
    );
  }

  const licences = licenceProducts(family);
  const bundle = bundleProduct(family);
  const from = minOneTimeFounding(family);
  const save = bundle ? bundleSaveVsSeparately(bundle, lang) : null;
  const counts =
    family.id === 'faa'
      ? `${licences.length} ${t('pvExams')} · ${fmtNum(familyUniqueQuestions(family))} ${t('pvQuestions')}`
      : `${licences.length} ${t('pvLicences')} · ${fmtNum(familyUniqueQuestions(family))} ${t('pvQuestions')}`;

  return (
    <HouseCard>
      <div className="space-y-3 p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <Image src={family.emblem} alt={family.name} width={48} height={48} className="h-12 w-12" />
            <div className="text-lg font-semibold text-[#0b1e3a]">{family.name}</div>
          </div>
          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
            {t('pvLive')}
          </span>
        </div>
        {regKey ? <div className="text-sm text-[#64748b]">{t(regKey)}</div> : null}
        <div className="text-sm text-[#334155]">{counts}</div>
        {from ? (
          <div className="font-mono text-base font-bold text-[#0b1e3a]">
            {fill(t('pvPassesFrom'), { price: from })}
          </div>
        ) : null}
        {bundle?.oneTime ? (
          <div className="text-sm text-[#334155]">
            {fill(t('pvBundleLine'), { price: bundle.oneTime.founding })}
            {save ? (
              <span className="font-semibold text-[#b45309]">
                {' '}
                · {fill(t('pvSaveVs'), { save, count: bundle.bundleOf?.length ?? 0 })}
              </span>
            ) : null}
          </div>
        ) : null}
        <Button asChild className="w-full rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
          <button type="button" onClick={() => onOpen(family.id)}>
            {fill(t('pvSeePlans'), { family: family.name })}
          </button>
        </Button>
      </div>
    </HouseCard>
  );
}

/* Fase 1 da reorganização (16/dez/2026): cada painel do /pricing
   declara a prateleira a que pertence + a linha "o que você compra"
   da prateleira — o visitante sabe sempre onde está no mapa e o que
   está a comprar, sem mudar preços, produtos nem acessos. */
function ShelfCaption({ shelf, caption }: { shelf: string; caption: string }) {
  return (
    <div className="space-y-0.5">
      <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
        {shelf}
      </div>
      <p className="text-sm text-[#64748b]">{caption}</p>
    </div>
  );
}

function OverviewPanel({ onOpen }: { onOpen: (p: PanelId) => void }) {
  const { t } = useLang();
  const fam = getFamily('fam');
  const famFrom = minOneTimeFounding(fam);
  return (
    <div className="space-y-4">
      <ShelfCaption shelf={t('shExams')} caption={t('shBuyExams')} />
      <div className="grid gap-4 sm:grid-cols-2">
        {FAMILIES.filter((f) => f.id !== 'fam').map((f) => (
          <OverviewFamilyCard key={f.id} family={f} onOpen={onOpen} />
        ))}
      </div>
      {/* Faixa transversal: Logbook e FAM sem aba própria de planos.
          Fase 1: cada faixa declara a sua prateleira (o logbook é
          Career; o FAM é a Prateleira 2). */}
      <div className="space-y-3">
        <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
          {t('shCareer')}
        </div>
        <div className="flex flex-col gap-3 rounded-[20px] border border-[#d7dee8] bg-white p-5 shadow-[0_8px_28px_rgba(13,33,63,0.05)] sm:flex-row sm:items-center">
          <p className="flex-1 text-sm font-medium text-[#0b1e3a]">
            {fill(t('pvLogbookStrip'), { price: ONE_TIME_PRICE.logbook })}
          </p>
          <LogbookBuy />
        </div>
        <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
          {t('shFam')}
        </div>
        <div className="flex flex-col gap-3 rounded-[20px] border border-[#d7dee8] bg-white p-5 shadow-[0_8px_28px_rgba(13,33,63,0.05)] sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-3">
            <Image src={fam.emblem} alt={fam.name} width={32} height={32} className="h-8 w-8 shrink-0" />
            <p className="text-sm font-medium text-[#0b1e3a]">
              {famFrom ? fill(t('pvFamStrip'), { price: famFrom }) : fam.name}
            </p>
          </div>
          <Button asChild variant="outline" className="shrink-0 rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
            <button type="button" onClick={() => onOpen('fam')}>
              {t('pvSeeCourses')}
            </button>
          </Button>
        </div>
      </div>
      <EnglishMathSection />
    </div>
  );
}

function AmePanel() {
  const { t } = useLang();
  return (
    <div className="space-y-4">
      <ShelfCaption shelf={t('shExams')} caption={t('shBuyExams')} />
      <h2 className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">
        {t('pvAmeHeading')}
      </h2>

      {/* Licence tiles */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 items-start">
        <HouseCard className="p-6">
          <div className="flex items-center gap-2 text-[#0b1e3a]">
            <ShieldCheck className="h-4 w-4" />
            <span className="font-semibold">REGS</span>
            <Badge className="ml-auto border-[#d7dee8] bg-[#f7f8fa] text-[#0b1e3a]" variant="outline">
              {t('prGlobal')}
            </Badge>
          </div>
          <p className="text-sm text-[#64748b] mt-2">{t('prRegsTile')}</p>
        </HouseCard>
        <HouseCard className="p-6">
          <div className="flex items-center gap-2 text-[#0b1e3a]"><Plane className="h-4 w-4" /><span className="font-semibold">M</span></div>
          <p className="text-sm text-[#64748b] mt-2">{t('prMTile')}</p>
        </HouseCard>
        <HouseCard className="p-6">
          <div className="flex items-center gap-2 text-[#0b1e3a]"><Radio className="h-4 w-4" /><span className="font-semibold">E</span></div>
          <p className="text-sm text-[#64748b] mt-2">{t('prETile')}</p>
        </HouseCard>
        <HouseCard className="p-6">
          <div className="flex items-center gap-2 text-[#0b1e3a]"><Wrench className="h-4 w-4" /><span className="font-semibold">S</span></div>
          <p className="text-sm text-[#64748b] mt-2">{t('prSTile')}</p>
        </HouseCard>
        <HouseCard className="p-6">
          <div className="flex items-center gap-2 text-[#0b1e3a]"><Wind className="h-4 w-4" /><span className="font-semibold">{t('hmBalloons')}</span></div>
          <p className="text-sm text-[#64748b] mt-2">{t('prBTile')}</p>
        </HouseCard>
      </div>

      {/* Cartões compráveis: avulsos → bundle por último e destacado →
          tier gratuito → linha do Logbook (design 5.4). */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-start">
        <BuyPlanCard
          products={['m', 'e', 's']}
          selectorLabels={['M', 'E', 'S']}
          title={t('hmPlanLicence')}
          subtitle={t('prSub99')}
          monthlyHint={t('prOrMonthly1199')}
          features={[t('prF1'), t('prF2'), t('prF3'), t('prF4')]}
        />
        <BuyPlanCard
          products={['regs']}
          title={t('hmPlanRegs')}
          subtitle={t('prSub39')}
          monthlyHint={t('prOrMonthly499')}
          features={[t('prF9'), t('prF10'), t('prF11')]}
        />
        <BuyPlanCard
          products={['balloons']}
          title={t('hmPlanBalloons')}
          subtitle={t('prSub39')}
          monthlyHint={t('prOrMonthly499')}
          features={[t('prF12'), t('prF2'), t('prF11')]}
        />
        <BuyPlanCard
          products={['bundle']}
          title={t('hmPlanBundle')}
          subtitle={t('prSub199')}
          monthlyHint={t('prOrMonthly2199')}
          highlight
          features={[t('prF5'), t('prF6'), t('prF7'), t('prF8')]}
        />
        <FreeCard />
      </div>

      <EnglishMathSection />

      <LogbookLine />
    </div>
  );
}

function FaaPanel() {
  const { t } = useLang();
  return (
    <div className="space-y-4">
      <ShelfCaption shelf={t('shExams')} caption={t('shBuyExams')} />
      <h2 className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">
        {t('prFaaHeading')}
      </h2>
      {/* Prova avulsa é COMPRA ÚNICA (sem mensal — o cartão não mostra
          seletor de forma); o mensal mora só no pacote A&P. */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-start">
        <BuyPlanCard
          products={['faa-general', 'faa-airframe', 'faa-powerplant']}
          selectorLabels={['General', 'Airframe', 'Powerplant']}
          selectorTextClass="text-[13px]"
          title={t('hmPlanFaaLicence')}
          subtitle={t('prSub99')}
          features={[t('prFaaF1'), t('prFaaF2'), t('prFaaF3'), t('prFaaF4')]}
        />
        <BuyPlanCard
          products={['faa-bundle']}
          title={t('hmPlanFaaBundle')}
          subtitle={t('prSub199')}
          monthlyHint={t('prOrMonthlyFaaBundle')}
          highlight
          features={[t('prFaaB1'), t('prFaaF1'), t('prFaaF2'), t('prFaaF4')]}
        />
        <FreeCard />
      </div>

      <LogbookLine />
    </div>
  );
}

function AnacPanel() {
  const { t } = useLang();
  return (
    <div className="space-y-4">
      <ShelfCaption shelf={t('shExams')} caption={t('shBuyExams')} />
      <h2 className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">
        {t('prAnacHeading')}
      </h2>
      {/* Módulo avulso é COMPRA ÚNICA (sem mensal — o cartão não mostra
          seletor de forma); o mensal mora só no pacote MMA. O Básico é
          o módulo comum: avulso E incluído em cada habilitação. */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-start">
        <BuyPlanCard
          products={['anac-basico', 'anac-cel', 'anac-gmp', 'anac-avi']}
          selectorLabels={['Básico', 'Célula', 'GMP', 'Aviônicos']}
          selectorTextClass="text-[13px]"
          title={t('hmPlanAnacLicence')}
          subtitle={t('prSub99')}
          features={[t('prAnacF1'), t('prAnacF2'), t('prAnacF3'), t('prAnacF4')]}
        />
        <BuyPlanCard
          products={['anac-bundle']}
          title={t('hmPlanAnacBundle')}
          subtitle={t('prSub199')}
          monthlyHint={t('prOrMonthlyAnacBundle')}
          highlight
          features={[t('prAnacB1'), t('prAnacF1'), t('prAnacF2'), t('prAnacF4')]}
        />
        <FreeCard />
      </div>

      <LogbookLine />
    </div>
  );
}

/**
 * Disponibilidade ANTES da compra (condição do lançamento pago,
 * 12/dez/2026): por trilha, os módulos disponíveis agora vs os que
 * abrem depois — TUDO derivado das flags via lib/easa
 * (trackAvailability), nunca texto escrito à mão. O passe inclui os
 * módulos futuros sem custo extra (é o que a linha-resumo diz).
 */
function EasaAvailability() {
  const { t } = useLang();
  return (
    <div className="space-y-3">
      <h3 className="text-base font-bold tracking-tight text-[#0b1e3a]">
        {t('pvEasaAvailTitle')}
      </h3>
      <div className="grid gap-4 md:grid-cols-2">
        {EASA_TRACKS.map((track) => {
          const avail = trackAvailability(track.licenceId);
          return (
            <HouseCard key={track.licenceId}>
              <div className="space-y-3 p-5">
                <div className="text-sm font-semibold text-[#0b1e3a]">
                  {track.name} · {track.subcategories}
                </div>
                <p className="text-sm text-[#334155]">
                  {fill(t('easaAvailSummary'), {
                    available: avail.available.length,
                    total: avail.total,
                  })}
                </p>
                <ul className="space-y-1.5">
                  {track.modules.map((m) => {
                    const isAvailable = avail.available.some((a) => a.id === m.id);
                    return (
                      <li
                        key={m.id}
                        className="flex items-center justify-between gap-3 text-sm"
                      >
                        <span className="text-[#334155]">
                          M{m.number} · {m.title}
                        </span>
                        <span
                          className={
                            isAvailable
                              ? 'shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800'
                              : 'shrink-0 rounded-full border border-dashed border-[#cbd5e1] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]'
                          }
                        >
                          {isAvailable ? t('pvLive') : t('hmComingSoon')}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </HouseCard>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Painel de VENDA do EASA One — só renderiza quando a família está
 * 'live' no registro (o flip é do dono; ver PricingPage). Espelha o
 * FAA/ANAC: cartão de trilhas (com mensal em CADA trilha, decisão do
 * dono de 12/dez/2026), pacote destacado, tier gratuito — e a
 * disponibilidade por módulo ANTES da compra (EasaAvailability).
 */
function EasaPanel() {
  const { t } = useLang();
  return (
    <div className="space-y-4">
      <ShelfCaption shelf={t('shExams')} caption={t('shBuyExams')} />
      <h2 className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">
        {t('prEasaHeading')}
      </h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-start">
        <BuyPlanCard
          products={['easa-a', 'easa-b1', 'easa-b2', 'easa-b3']}
          selectorLabels={['A', 'B1', 'B2', 'B3']}
          title={t('hmPlanEasaLicence')}
          subtitle={t('prSub99')}
          monthlyHint={t('prOrMonthlyEasaTrack')}
          features={[t('prEasaF1'), t('prEasaF2'), t('prEasaF3'), t('prEasaF4')]}
        />
        <BuyPlanCard
          products={['easa-bundle']}
          title={t('hmPlanEasaBundle')}
          subtitle={t('prSub199')}
          monthlyHint={t('prOrMonthlyEasaBundle')}
          highlight
          features={[t('prEasaB1'), t('prEasaF1'), t('prEasaF3'), t('prEasaF4')]}
        />
        <FreeCard />
      </div>

      <EasaAvailability />

      <LogbookLine />
    </div>
  );
}

function FamPanel() {
  const { t, lang } = useLang();
  return (
    <div className="space-y-4">
      <ShelfCaption shelf={t('shFam')} caption={t('shBuyFam')} />
      <h2 className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">
        {t('pvFamHeading')}
      </h2>
      <p className="text-xs font-medium text-[#92400e]">{t('fmNotCertShort')}</p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 items-start">
        {FAM_COURSES.filter((c) => !isTrainingCourse(c)).map((course) => {
          const foundingFree = isFoundingFreeCourse(course);
          const rp = foundingFree ? null : getProduct(course.product)?.product;
          const cut = rp ? oneTimeCut(rp, lang) : null;
          return (
            <HouseCard key={course.slug}>
              <div className="space-y-3 p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">
                    {course.aircraft}
                  </div>
                  {cut ? (
                    <span className="shrink-0 rounded-full bg-amber-500 px-2.5 py-1 text-xs font-bold text-[#0b1e3a]">
                      −{cut}
                    </span>
                  ) : null}
                </div>
                <div className="text-sm font-semibold text-[#0b1e3a]">{course.title}</div>
                <div className="text-sm text-[#64748b]">
                  {course.moduleCount} {t('fmModules')} · {course.lessonCount} {t('fmLessons')} ·{' '}
                  {course.questionCount} {t('fmQuestions')}
                </div>
                {isDemoCourse(course) ? (
                  <>
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span className="font-display text-2xl font-extrabold tracking-tight text-[#15803d]">
                        {t('fmDemoCourse')}
                      </span>
                    </div>
                    <div className="text-sm text-[#64748b]">{t('fmDemoNote')}</div>
                  </>
                ) : foundingFree ? (
                  <>
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span className="font-display text-2xl font-extrabold tracking-tight text-[#15803d]">
                        {t('fmFoundingFreeChip')}
                      </span>
                    </div>
                    <div className="text-sm text-[#64748b]">{t('fmFoundingFreeNote')}</div>
                  </>
                ) : (
                  <>
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span className="font-mono text-3xl font-bold text-[#0b1e3a]">
                        {course.foundingPrice}
                      </span>
                      <s className="text-base font-medium text-[#94a3b8]">{course.price}</s>
                    </div>
                    <div className="text-sm text-[#64748b]">
                      {t('fmOneTime')} · {t('fmSixMonths')}
                    </div>
                    {/* A implementação ÚNICA de compra do FAM (FamGate):
                        nunca duplicar — o botão carrega o curso exato pro
                        checkout do Stripe e degrada sem quebrar. */}
                    <FamBuyButton course={course} />
                  </>
                )}
              </div>
            </HouseCard>
          );
        })}
      </div>
      <div className="text-center">
        <Button asChild variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
          <Link href={ROUTES.fam}>{t('pvSeeAllCourses')}</Link>
        </Button>
      </div>
    </div>
  );
}

/**
 * Painel de TREINAMENTO (decisão do proprietário, 6/dez/2026): os cursos
 * de treinamento têm secção própria no /pricing, fora da grade de
 * familiarização de aeronaves, com o aviso próprio de treinamento.
 * O motor é o mesmo; a apresentação é outra. (14/dez/2026: já são 4
 * cursos — HF, DGR, CS, Inspection — e o título do painel foi corrigido
 * de «Training — Human Factors» para o nome da prateleira.)
 */
function TrainingPanel() {
  const { t, lang } = useLang();
  const courses = FAM_COURSES.filter((c) => isTrainingCourse(c));
  if (!courses.length) return null;
  return (
    <div className="space-y-4">
      {/* Fase 1 (decisão 1 do dono): o painel do Training passa a
          chamar-se pelo nome da prateleira — Continuing Training —
          com a linha "o que você compra" da prateleira (grátis na
          fundação). A chave antiga pvTrainingHeading fica no
          dicionário por compatibilidade. */}
      <ShelfCaption shelf={t('shTraining')} caption={t('shBuyTraining')} />
      <h2 className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">
        {t('shTraining')}
      </h2>
      <p className="text-xs font-medium text-[#92400e]">{t('trNotCertShort')}</p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 items-start">
        {courses.map((course) => {
          const foundingFree = isFoundingFreeCourse(course);
          const rp = foundingFree ? null : getProduct(course.product)?.product;
          const cut = rp ? oneTimeCut(rp, lang) : null;
          return (
            <HouseCard key={course.slug}>
              <div className="space-y-3 p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">
                    {course.title}
                  </div>
                  {cut ? (
                    <span className="shrink-0 rounded-full bg-amber-500 px-2.5 py-1 text-xs font-bold text-[#0b1e3a]">
                      −{cut}
                    </span>
                  ) : null}
                </div>
                <div className="text-sm text-[#64748b]">
                  {course.moduleCount} {t('fmModules')} · {course.lessonCount} {t('fmLessons')} ·{' '}
                  {course.questionCount} {t('fmQuestions')}
                </div>
                {isDemoCourse(course) ? (
                  <>
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span className="font-display text-2xl font-extrabold tracking-tight text-[#15803d]">
                        {t('fmDemoCourse')}
                      </span>
                    </div>
                    <div className="text-sm text-[#64748b]">{t('fmDemoNote')}</div>
                  </>
                ) : foundingFree ? (
                  <>
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span className="font-display text-2xl font-extrabold tracking-tight text-[#15803d]">
                        {t('fmFoundingFreeChip')}
                      </span>
                    </div>
                    <div className="text-sm text-[#64748b]">{t('fmFoundingFreeNote')}</div>
                  </>
                ) : (
                  <>
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span className="font-mono text-3xl font-bold text-[#0b1e3a]">
                        {course.foundingPrice}
                      </span>
                      <s className="text-base font-medium text-[#94a3b8]">{course.price}</s>
                    </div>
                    <div className="text-sm text-[#64748b]">
                      {t('fmOneTime')} · {t('fmSixMonths')}
                    </div>
                    <FamBuyButton course={course} />
                  </>
                )}
              </div>
            </HouseCard>
          );
        })}
      </div>
      <div className="text-center">
        <Button asChild variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
          <Link href={ROUTES.training}>{t('pvSeeAllTrainingCourses')}</Link>
        </Button>
      </div>
    </div>
  );
}

/** Painel informativo de família 'coming' (design 5.6): existe desde
 *  já, não vende NADA — nenhum preço exibido. Um CTA só: a conta
 *  gratuita, que deixa a pessoa pronta pro dia do lançamento. */
function ComingPanel({ family }: { family: Family }) {
  const { t } = useLang();
  const isAnac = family.id === 'anac';
  return (
    <HousePanel className="p-8">
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <Image
            src={family.emblem}
            alt={family.name}
            width={64}
            height={64}
            className="h-16 w-16 opacity-75 saturate-[.55]"
          />
          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0b1e3a]">
              {family.name}
            </h2>
            <div className="text-sm text-[#64748b]">
              {t(REG_KEY[family.id] ?? 'pvRegAnac')}
            </div>
          </div>
          <span className="ml-auto rounded-full border border-dashed border-[#cbd5e1] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
            {t('hmComingSoon')}
          </span>
        </div>

        {isAnac ? (
          <p className="font-semibold text-[#0b1e3a]">{t('pvAnacL1')}</p>
        ) : null}

        <div className="space-y-2">
          <div className="text-[#0b1e3a] font-semibold">
            {t(isAnac ? 'pvAnacHowTitle' : 'pvEasaHowTitle')}
          </div>
          <p className="text-sm text-[#334155] max-w-2xl">
            {t(isAnac ? 'pvAnacHow' : 'pvEasaHow')}
          </p>
          <p className="text-sm text-[#64748b] max-w-2xl">{t('pvNoPriceNote')}</p>
        </div>

        <Button asChild className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
          <Link href={ROUTES.register}>
            {t('prCreate')} <ArrowRight className="h-4 w-4 ml-2" />
          </Link>
        </Button>
      </div>
    </HousePanel>
  );
}

const SUPPORT_URL = process.env.NEXT_PUBLIC_SUPPORT_URL;

/**
 * Voluntary-support block — renders ONLY when NEXT_PUBLIC_SUPPORT_URL is
 * set (Charles's campaign link). Unset/empty = nothing, no dead space.
 */
function SupportBlock() {
  const { t } = useLang();
  if (!SUPPORT_URL) return null;
  return (
    <div className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] p-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-start gap-3 flex-1">
          <Heart className="h-5 w-5 text-[#b45309] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="text-[#0b1e3a] font-semibold">{t('supTitle')}</div>
            <p className="text-sm text-[#334155]">{t('supBody')}</p>
          </div>
        </div>
        <Button asChild className="shrink-0 rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
          <a href={SUPPORT_URL} target="_blank" rel="noopener noreferrer">
            {t('supButton')}
          </a>
        </Button>
      </div>
    </div>
  );
}

function readHashPanel(): PanelId {
  if (typeof window === 'undefined') return 'overview';
  const h = window.location.hash.replace('#', '');
  return isPanelId(h) ? h : 'overview';
}

export default function PricingPage() {
  const { t } = useLang();
  const [panel, setPanel] = useState<PanelId>('overview');

  useEffect(() => {
    // Âncora profunda (/pricing#faa) aplicada após a hidratação.
    setPanel(readHashPanel());
    const onHash = () => setPanel(readHashPanel());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const select = (p: PanelId) => {
    setPanel(p);
    window.history.replaceState(
      null,
      '',
      p === 'overview' ? ROUTES.pricing : `${ROUTES.pricing}#${p}`,
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 space-y-6">
        <HousePanel className="p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309] flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" />
                {t('prBadge')}
              </div>
              <h1 className="font-display text-3xl font-black tracking-tight text-[#0b1e3a] md:text-4xl">
                {t('prH1')}
              </h1>
              <p className="text-[#334155] max-w-2xl">
                {t('prHero')}
              </p>
            </div>

            <div className="flex gap-2">
              <Button asChild className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
                <Link href={ROUTES.register}>
                  {t('prCreate')} <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
                <Link href={ROUTES.login}>{t('prSignIn')}</Link>
              </Button>
            </div>
          </div>
        </HousePanel>

        {/* Faixa fundador ÚNICA, vale pra página inteira (design 5.2). */}
        <p className="text-center text-sm font-medium text-[#b45309]">
          {t('foundingEndsNote')}
        </p>

        {/* Catálogo por objetivo (20/dez/2026): quem prefere escolher
            pela meta em vez de pela família entra por aqui. */}
        <div className="text-center">
          <Link
            href={ROUTES.catalog}
            className="text-sm font-semibold text-[#b45309] underline underline-offset-4 hover:text-[#92400e]"
          >
            {t('ctBadge')} — {t('ctH1')}
          </Link>
        </div>

        <Switcher active={panel} onSelect={select} />

        {panel === 'overview' && <OverviewPanel onOpen={select} />}
        {panel === 'ame' && <AmePanel />}
        {panel === 'faa' && <FaaPanel />}
        {panel === 'anac' && <AnacPanel />}
        {panel === 'easa' &&
          (getFamily('easa').status === 'live' ? (
            <EasaPanel />
          ) : (
            <ComingPanel family={getFamily('easa')} />
          ))}
        {panel === 'fam' && <FamPanel />}
        {panel === 'fam' && <TrainingPanel />}

        <HousePanel className="p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <div className="text-[#0b1e3a] font-semibold">{t('prWhyTitle')}</div>
              <p className="text-sm text-[#334155]">
                {t('prWhyBody')}
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-[#0b1e3a] font-semibold">{t('prRegsTitle')}</div>
              <p className="text-sm text-[#334155]">
                {t('prRegsBody')}
              </p>
            </div>
          </div>
        </HousePanel>

        <SupportBlock />

        <div className="flex items-center justify-between text-sm text-[#64748b]">
          <Button asChild variant="outline" size="sm" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
            <Link href={ROUTES.landing}>
              <ArrowLeft className="h-4 w-4" />
              {t('prBack')}
            </Link>
          </Button>
          <div className="flex items-center gap-4">
            <Link className="hover:text-[#0b1e3a]" href={ROUTES.terms}>{t('prTerms')}</Link>
            <Link className="hover:text-[#0b1e3a]" href={ROUTES.privacy}>{t('prPrivacy')}</Link>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
