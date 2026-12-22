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
  checkoutReviewHref,
  hasMonthly,
  monthlyPriceOf,
  oneTimePriceOf,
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
  minOneTimePrice,
  bundleSaveVsSeparately,
  type Family,
  type FamilyId,
} from '@/lib/families';
import { FAM_COURSES, isDemoCourse, isTrainingCourse } from '@/lib/fam/courses';
import { purchasableFamProducts } from '@/lib/checkoutGroups';
import { EASA_TRACKS, trackAvailability } from '@/lib/easa';
import { PlanOption } from '@/components/student/PlansSection';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

// Superfícies da casa (padrão aprovado 20/dez/2026): cartão 20px,
// painel 24px, sombra suave da casa.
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
 * /pricing — REFEITO DO ZERO a 21/dez/2026 (ordem do dono: "fazer do
 * zero pra não errarmos nela"), na virada da TABELA FINAL de preços:
 *
 * - PREÇO ÚNICO em tudo: acabou o par fundador/regular — sem preço
 *   riscado, sem selo de corte, sem linguagem de lançamento/fundador
 *   em lado nenhum da página. O único "save" que aparece é a economia
 *   REAL de um pacote contra os mesmos passes comprados avulsos,
 *   computada do registro (lib/families).
 * - MENSAL EM TUDO: licenças, provas e módulos avulsos, FAM, Training,
 *   Skills avulsos e o logbook têm os dois planos; os cartões mostram
 *   os dois preços e o Buy carrega produto+forma exactos pra revisão
 *   de compra (/app/checkout).
 * - Compra isolada por licença dita com todas as letras (pvOnlyLicence
 *   em cada painel de licenças) e o prazo escrito: compra única = 12
 *   meses de acesso (FAM aeronave: 6 meses), NÃO vitalício
 *   (pvAccessNote sob o alternador, visível em todos os painéis).
 * - O cartão gratuito antigo MORREU: no lugar dele, o cartão da DEMO
 *   da casa — Human Factors One, o curso demo aberto a todos.
 * - Training vende pela primeira vez: 6 cursos + o pacote dos seis.
 *
 * Estrutura (a mesma leitura de sempre): alternador de famílias +
 * um painel visível por vez; Overview compara (cartões-família do
 * registro único); âncora profunda /pricing#faa abre no painel certo
 * (os botões da landing apontam para estes painéis).
 */

type PanelId = 'overview' | FamilyId | 'training';

const PANEL_IDS: PanelId[] = ['overview', 'ame', 'faa', 'anac', 'easa', 'fam', 'training'];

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

/** Cartão informativo sem compra (demo, folhas incluídas, bundles só-mensais). */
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
 * Cartão COMPRÁVEL canônico: a escolha acontece AQUI — QUAL produto
 * (seletor de irmãos, quando o cartão cobre mais de um do mesmo
 * preço/formato) e a FORMA (único × mensal) — e o preço exibido
 * acompanha a seleção. O botão Buy carrega EXATAMENTE essa seleção
 * (produto + forma) pra revisão de compra. Preço único, sem riscado:
 * a economia de pacote, quando existe, é a conta real contra os
 * passes avulsos (bundleSaveVsSeparately, do registro).
 */
function BuyPlanCard({
  products,
  selectorLabels,
  selectorTextClass = 'text-sm',
  title,
  features,
  highlight,
}: {
  products: CheckoutProduct[];
  selectorLabels?: string[];
  selectorTextClass?: string;
  title: string;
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

  const registryProduct = getProduct(product)?.product;
  const bundleSave =
    effPlan === 'one-time' && registryProduct?.bundleOf
      ? bundleSaveVsSeparately(registryProduct, lang)
      : null;

  return (
    <HouseCard className={highlight ? 'border-[#0b1e3a] ring-2 ring-[#0b1e3a] shadow-[0_10px_35px_rgba(13,33,63,0.14)]' : ''}>
      <div className="p-7 space-y-3">
        <div className="text-[#0b1e3a] font-semibold text-lg">{title}</div>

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
        </div>

        <div>
          {effPlan === 'monthly' ? (
            <div className="text-sm font-semibold text-[#b45309]">
              {t('acnPlanMonthly')}
            </div>
          ) : (
            <>
              <div className="text-[#64748b] text-sm">{t('plOneTimeLabel')}</div>
              {monthlyAvailable ? (
                <div className="text-sm font-semibold text-[#b45309] mt-0.5">
                  {fill(t('pvOrMonthly'), { price: MONTHLY_PRICE[product] ?? '' })}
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
              title={`${t('plPassOneTime')} — ${ONE_TIME_PRICE[product]}`}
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

/**
 * O cartão da DEMO da casa (substitui o antigo cartão gratuito):
 * Human Factors One — o curso demo completo, aberto até sem conta.
 * É a única coisa grátis da casa, e diz-se com todas as letras.
 */
function DemoCard() {
  const { t } = useLang();
  return (
    <HouseCard>
      <div className="p-7 space-y-3">
        <div className="text-[#0b1e3a] font-semibold text-lg">Human Factors One</div>
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-display text-2xl font-extrabold tracking-tight text-[#15803d]">
            {t('fmDemoCourse')}
          </span>
        </div>
        <div className="text-sm text-[#64748b]">{t('fmDemoNote')}</div>
        <div className="space-y-2.5">
          <Feature>{t('prF16')}</Feature>
          <Feature>{t('prF18')}</Feature>
        </div>
        <Button asChild className="w-full rounded-full bg-[#0b1e3a] font-bold text-white hover:bg-[#122e56]">
          <Link href="/demo/human-factors-one">{t('pvTryDemo')}</Link>
        </Button>
      </div>
    </HouseCard>
  );
}

/**
 * Linha do Logbook: produto transversal, sem painel próprio. Desde
 * 21/dez/2026 tem os DOIS planos à vista — assinatura anual e o
 * mensal novo — cada botão com a sua forma exacta pra revisão.
 */
function LogbookLine() {
  const { t } = useLang();
  return (
    <div className="flex flex-col gap-3 rounded-[20px] border border-[#d7dee8] bg-white p-5 shadow-[0_8px_28px_rgba(13,33,63,0.05)] sm:flex-row sm:items-center">
      <p className="flex-1 text-sm font-medium text-[#0b1e3a]">
        {fill(t('pvLogbookLine'), { price: ONE_TIME_PRICE.logbook })}
      </p>
      <div className="flex shrink-0 flex-wrap gap-2">
        <Button asChild className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
          <Link href={checkoutReviewHref('logbook', 'one-time')}>
            {t('prBuy')} — {ONE_TIME_PRICE.logbook} {t('prPerYear')}
          </Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
          <Link href={checkoutReviewHref('logbook', 'monthly')}>
            {t('stMonthly')} — {MONTHLY_PRICE.logbook}
            {t('stPerMonth')}
          </Link>
        </Button>
      </div>
    </div>
  );
}

/**
 * English, Math & Metrology for Mechanics: cartões das Skills.
 * Desde 21/dez/2026 os avulsos têm os DOIS planos (único C$39,90 e
 * mensal novo C$5,90 — dois botões, cada um com a sua forma); os
 * bundles com a Licença M continuam só-mensais. As Study Sheets NÃO
 * se vendem: vivem dentro do passe de cada licença (cartão
 * informativo). Renderiza no Overview e no painel AME (um painel
 * visível por vez — nunca duplicado no ecrã).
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
  const buyMonthly = (product: CheckoutProduct) => (
    <Button asChild variant="outline" className="w-full rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
      <Link href={checkoutReviewHref(product, 'monthly')}>
        {t('stMonthly')} — {MONTHLY_PRICE[product]}
        {t('stPerMonth')}
      </Link>
    </Button>
  );
  const sample = (href: string, label: string) => (
    <Button asChild variant="outline" className="w-full rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
      <Link href={href}>{label}</Link>
    </Button>
  );
  const skillFooter = (product: CheckoutProduct, sampleHref: string, sampleLabel: string) => (
    <div className="space-y-2">
      {buy(product, 'one-time', ONE_TIME_PRICE[product])}
      {buyMonthly(product)}
      {sample(sampleHref, sampleLabel)}
    </div>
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
          footer={skillFooter('english', '/english-for-mechanics', t('hmEnglishCta'))}
        />
        <Plan
          title={t('shMath')}
          price={ONE_TIME_PRICE.math}
          subtitle={t('pvAloneSub')}
          features={[t('pvMathF1'), t('pvMathFree')]}
          footer={skillFooter('math', '/math-for-mechanics', t('hmMathCta'))}
        />
        <Plan
          title={t('shMetrology')}
          price={ONE_TIME_PRICE.metrology}
          subtitle={t('pvAloneSub')}
          features={[t('pvMetrologyF1'), t('pvMetrologyFree'), t('pvMetrologyNoBundle')]}
          footer={skillFooter('metrology', '/metrology-for-mechanics', t('hmMetrologyCta'))}
        />
        <Plan
          title="Study Sheets"
          price={t('pvSheetsIncludedPrice')}
          subtitle={t('pvSheetsIncludedSub')}
          features={[t('ctSheetsFree')]}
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
 *  pill morta (medalhão dessaturado + Soon). O Training tem pill
 *  própria com o selo dele, ao mesmo nível das casas. */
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
      <button
        type="button"
        role="tab"
        aria-selected={active === 'training'}
        onClick={() => onSelect('training')}
        className={`${pillBase} ${
          active === 'training'
            ? 'border-[#0b1e3a] bg-[#0b1e3a] text-white'
            : 'border-[#d7dee8] bg-white text-[#0b1e3a] hover:bg-[#f7f8fa]'
        }`}
      >
        <Image src="/emblems/training.png" alt="" width={20} height={20} className="h-5 w-5" aria-hidden />
        {t('shTraining')}
      </button>
    </div>
  );
}

/** Cartão-família do Overview, gerado do registro. */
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
  const from = minOneTimePrice(family);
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
            {fill(t('pvBundleLine'), { price: bundle.oneTime.price })}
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

/* Cada painel declara a prateleira a que pertence + a linha "o que
   você compra" da prateleira. */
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

/** Linha "compra isolada" dos painéis de licenças. */
function OnlyLicenceNote() {
  const { t } = useLang();
  return <p className="text-sm font-medium text-[#334155]">{t('pvOnlyLicence')}</p>;
}

function OverviewPanel({ onOpen }: { onOpen: (p: PanelId) => void }) {
  const { t } = useLang();
  const fam = getFamily('fam');
  const famFrom = minOneTimePrice(fam, purchasableFamProducts());
  return (
    <div className="space-y-4">
      <ShelfCaption shelf={t('shExams')} caption={t('shBuyExams')} />
      <div className="grid gap-4 sm:grid-cols-2">
        {FAMILIES.filter((f) => f.id !== 'fam').map((f) => (
          <OverviewFamilyCard key={f.id} family={f} onOpen={onOpen} />
        ))}
      </div>
      {/* Faixas transversais: Logbook (Career) e FAM (prateleira 2). */}
      <div className="space-y-3">
        <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
          {t('shCareer')}
        </div>
        <LogbookLine />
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
        <div className="flex flex-col gap-3 rounded-[20px] border border-[#d7dee8] bg-white p-5 shadow-[0_8px_28px_rgba(13,33,63,0.05)] sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-3">
            <Image src="/emblems/training.png" alt="" width={32} height={32} className="h-8 w-8 shrink-0" />
            <p className="text-sm font-medium text-[#0b1e3a]">{t('shBuyTraining')}</p>
          </div>
          <Button asChild variant="outline" className="shrink-0 rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
            <button type="button" onClick={() => onOpen('training')}>
              {t('pvSeeAllTrainingCourses')}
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
      <OnlyLicenceNote />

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
          cartão da demo → linha do Logbook. */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-start">
        <BuyPlanCard
          products={['m', 'e', 's']}
          selectorLabels={['M', 'E', 'S']}
          title={t('hmPlanLicence')}
          features={[t('prF1'), t('prF2'), t('prF3'), t('prF4')]}
        />
        <BuyPlanCard
          products={['regs']}
          title={t('hmPlanRegs')}
          features={[t('prF9'), t('prF10'), t('prF11')]}
        />
        <BuyPlanCard
          products={['balloons']}
          title={t('hmPlanBalloons')}
          features={[t('prF12'), t('prF2'), t('prF11')]}
        />
        <BuyPlanCard
          products={['bundle']}
          title={t('hmPlanBundle')}
          highlight
          features={[t('prF5'), t('prF6'), t('prF7'), t('prF8')]}
        />
        <DemoCard />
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
      <OnlyLicenceNote />
      {/* Desde 21/dez/2026 a prova avulsa TAMBÉM tem mensal (C$7,20):
          o cartão mostra o seletor de forma como os outros. */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-start">
        <BuyPlanCard
          products={['faa-general', 'faa-airframe', 'faa-powerplant']}
          selectorLabels={['General', 'Airframe', 'Powerplant']}
          selectorTextClass="text-[13px]"
          title={t('hmPlanFaaLicence')}
          features={[t('prFaaF1'), t('prFaaF2'), t('prFaaF3'), t('prFaaF4')]}
        />
        <BuyPlanCard
          products={['faa-bundle']}
          title={t('hmPlanFaaBundle')}
          highlight
          features={[t('prFaaB1'), t('prFaaF1'), t('prFaaF2'), t('prFaaF4')]}
        />
        <DemoCard />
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
      <OnlyLicenceNote />
      {/* Desde 21/dez/2026 o módulo avulso TAMBÉM tem mensal (C$4,90).
          O Básico é o módulo comum: avulso E incluído em cada
          habilitação. */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-start">
        <BuyPlanCard
          products={['anac-basico', 'anac-cel', 'anac-gmp', 'anac-avi']}
          selectorLabels={['Básico', 'Célula', 'GMP', 'Aviônicos']}
          selectorTextClass="text-[13px]"
          title={t('hmPlanAnacLicence')}
          features={[t('prAnacF1'), t('prAnacF2'), t('prAnacF3'), t('prAnacF4')]}
        />
        <BuyPlanCard
          products={['anac-bundle']}
          title={t('hmPlanAnacBundle')}
          highlight
          features={[t('prAnacB1'), t('prAnacF1'), t('prAnacF2'), t('prAnacF4')]}
        />
        <DemoCard />
      </div>

      <LogbookLine />
    </div>
  );
}

/**
 * Disponibilidade ANTES da compra (condição do lançamento pago
 * EASA): por trilha, os módulos disponíveis agora vs os que abrem
 * depois — TUDO derivado das flags via lib/easa
 * (trackAvailability), nunca texto escrito à mão. O passe inclui os
 * módulos futuros sem custo extra.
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

/** Painel de venda do EASA One (só com a família 'live' no registro). */
function EasaPanel() {
  const { t } = useLang();
  return (
    <div className="space-y-4">
      <ShelfCaption shelf={t('shExams')} caption={t('shBuyExams')} />
      <h2 className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">
        {t('prEasaHeading')}
      </h2>
      <OnlyLicenceNote />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-start">
        <BuyPlanCard
          products={['easa-a', 'easa-b1', 'easa-b2', 'easa-b3']}
          selectorLabels={['A', 'B1', 'B2', 'B3']}
          title={t('hmPlanEasaLicence')}
          features={[t('prEasaF1'), t('prEasaF2'), t('prEasaF3'), t('prEasaF4')]}
        />
        <BuyPlanCard
          products={['easa-bundle']}
          title={t('hmPlanEasaBundle')}
          highlight
          features={[t('prEasaB1'), t('prEasaF1'), t('prEasaF3'), t('prEasaF4')]}
        />
        <DemoCard />
      </div>

      <EasaAvailability />

      <LogbookLine />
    </div>
  );
}

/**
 * Cartão de curso FAM/Training comprável: título, contagens, o preço
 * único do registro e os DOIS planos como botões pra revisão de
 * compra (único = primário; mensal = secundário). O curso demo
 * (HF1) NÃO usa este cartão — tem o cartão próprio da demo.
 */
function CourseBuyCard({
  product,
  heading,
  title,
  counts,
  periodLabel,
}: {
  product: string;
  heading: string;
  title?: string;
  counts: string;
  periodLabel: string;
}) {
  const { t } = useLang();
  const oneTime = oneTimePriceOf(product);
  const monthly = monthlyPriceOf(product);
  if (!oneTime) return null;
  return (
    <HouseCard>
      <div className="space-y-3 p-6">
        <div className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">
          {heading}
        </div>
        {title ? (
          <div className="text-sm font-semibold text-[#0b1e3a]">{title}</div>
        ) : null}
        <div className="text-sm text-[#64748b]">{counts}</div>
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-mono text-3xl font-bold text-[#0b1e3a]">{oneTime}</span>
        </div>
        <div className="text-sm text-[#64748b]">
          {periodLabel}
          {monthly ? (
            <span className="font-semibold text-[#b45309]">
              {' '}
              · {fill(t('pvOrMonthly'), { price: monthly })}
            </span>
          ) : null}
        </div>
        <div className="space-y-2">
          <Button asChild className="w-full rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
            <Link href={checkoutReviewHref(product, 'one-time')}>
              {t('prBuy')} — {oneTime}
            </Link>
          </Button>
          {monthly ? (
            <Button asChild variant="outline" className="w-full rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
              <Link href={checkoutReviewHref(product, 'monthly')}>
                {t('stMonthly')} — {monthly}
                {t('stPerMonth')}
              </Link>
            </Button>
          ) : null}
        </div>
      </div>
    </HouseCard>
  );
}

/** Cartão do curso demo dentro das grelhas FAM/Training. */
function DemoCourseCard() {
  const { t } = useLang();
  const course = FAM_COURSES.find((c) => isDemoCourse(c));
  if (!course) return null;
  return (
    <HouseCard>
      <div className="space-y-3 p-6">
        <div className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">
          {course.title}
        </div>
        <div className="text-sm text-[#64748b]">
          {course.moduleCount} {t('fmModules')} · {course.lessonCount} {t('fmLessons')} ·{' '}
          {course.questionCount} {t('fmQuestions')}
        </div>
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-display text-2xl font-extrabold tracking-tight text-[#15803d]">
            {t('fmDemoCourse')}
          </span>
        </div>
        <div className="text-sm text-[#64748b]">{t('fmDemoNote')}</div>
        <Button asChild className="w-full rounded-full bg-[#0b1e3a] font-bold text-white hover:bg-[#122e56]">
          <Link href="/demo/human-factors-one">{t('pvTryDemo')}</Link>
        </Button>
      </div>
    </HouseCard>
  );
}

function FamPanel() {
  const { t } = useLang();
  return (
    <div className="space-y-4">
      <ShelfCaption shelf={t('shFam')} caption={t('shBuyFam')} />
      <h2 className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">
        {t('pvFamHeading')}
      </h2>
      <p className="text-xs font-medium text-[#92400e]">{t('fmNotCertShort')}</p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 items-start">
        {FAM_COURSES.filter((c) => c.category === 'fam').map((course) => (
          <CourseBuyCard
            key={course.slug}
            product={course.product}
            heading={course.aircraft}
            title={course.title}
            counts={`${course.moduleCount} ${t('fmModules')} · ${course.lessonCount} ${t('fmLessons')} · ${course.questionCount} ${t('fmQuestions')}`}
            periodLabel={`${t('fmOneTime')} · ${t('fmSixMonths')}`}
          />
        ))}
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
 * Painel Training — VENDE pela primeira vez (21/dez/2026): o HF1 é o
 * cartão da demo; os 6 cursos vendem avulsos (único 12 meses ou
 * mensal) e no pacote dos seis, destacado no fim da grelha.
 */
function TrainingPanel() {
  const { t } = useLang();
  const courses = FAM_COURSES.filter((c) => isTrainingCourse(c));
  if (!courses.length) return null;
  return (
    <div className="space-y-4">
      <ShelfCaption shelf={t('shTraining')} caption={t('shBuyTraining')} />
      <h2 className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">
        {t('shTraining')}
      </h2>
      <p className="text-xs font-medium text-[#92400e]">{t('trNotCertShort')}</p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 items-start">
        {courses.map((course) =>
          isDemoCourse(course) ? (
            <DemoCourseCard key={course.slug} />
          ) : (
            <CourseBuyCard
              key={course.slug}
              product={course.product}
              heading={course.title}
              counts={`${course.moduleCount} ${t('fmModules')} · ${course.lessonCount} ${t('fmLessons')} · ${course.questionCount} ${t('fmQuestions')}`}
              periodLabel={t('plOneTimeLabel')}
            />
          ),
        )}
        {/* Pacote Training: os 6 cursos num passe só. */}
        <HouseCard className="border-[#0b1e3a] ring-2 ring-[#0b1e3a] shadow-[0_10px_35px_rgba(13,33,63,0.14)]">
          <div className="space-y-3 p-6">
            <div className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">
              {t('pvTrainingBundleT')}
            </div>
            <div className="text-sm text-[#64748b]">
              {courses
                .filter((c) => !isDemoCourse(c))
                .reduce((sum, c) => sum + c.questionCount, 0)}{' '}
              {t('fmQuestions')}
            </div>
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="font-mono text-3xl font-bold text-[#0b1e3a]">
                {ONE_TIME_PRICE['training-bundle']}
              </span>
            </div>
            <div className="text-sm text-[#64748b]">
              {t('plOneTimeLabel')}
              <span className="font-semibold text-[#b45309]">
                {' '}
                · {fill(t('pvOrMonthly'), { price: MONTHLY_PRICE['training-bundle'] ?? '' })}
              </span>
            </div>
            <div className="space-y-2">
              <Button asChild className="w-full rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
                <Link href={checkoutReviewHref('training-bundle', 'one-time')}>
                  {t('prBuy')} — {ONE_TIME_PRICE['training-bundle']}
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
                <Link href={checkoutReviewHref('training-bundle', 'monthly')}>
                  {t('stMonthly')} — {MONTHLY_PRICE['training-bundle']}
                  {t('stPerMonth')}
                </Link>
              </Button>
            </div>
          </div>
        </HouseCard>
      </div>
      <div className="text-center">
        <Button asChild variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
          <Link href={ROUTES.training}>{t('pvSeeAllTrainingCourses')}</Link>
        </Button>
      </div>
    </div>
  );
}

/** Painel informativo de família 'coming': não vende NADA — nenhum
 *  preço exibido. Um CTA só: a conta gratuita. */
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

        {/* Catálogo por objetivo: quem prefere escolher pela meta em
            vez de pela família entra por aqui. */}
        <div className="text-center">
          <Link
            href={ROUTES.catalog}
            className="text-sm font-semibold text-[#b45309] underline underline-offset-4 hover:text-[#92400e]"
          >
            {t('ctBadge')} — {t('ctH1')}
          </Link>
        </div>

        <Switcher active={panel} onSelect={select} />

        {/* O prazo, dito com todas as letras em todos os painéis:
            compra única = 12 meses (FAM 6), não vitalício. */}
        <p className="text-sm font-medium text-[#334155]">{t('pvAccessNote')}</p>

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
        {panel === 'training' && <TrainingPanel />}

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

        <HousePanel className="p-6">
          <div className="space-y-2">
            <div className="text-[#0b1e3a] font-semibold">{t('prLangTitle')}</div>
            <p className="text-sm text-[#334155] max-w-3xl">{t('prLangBody')}</p>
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
