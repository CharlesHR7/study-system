'use client';

import React, { useEffect, useMemo, useState } from 'react';

import { ROUTES } from '@/lib/routes';
import { useLang } from '@/lib/i18n';
import {
  getLicenseExperience,
  getStudentState,
  type StudentState,
} from '@/lib/entitlementsClient';

import { Check } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

type LicenseId = 'regs' | 'm' | 'e' | 's' | 'balloons';
// Alvos de compra do painel: as 5 licenças ou o pacote (bundle), que o
// servidor já aceita no checkout (STRIPE_PRICE_BUNDLE / _MONTHLY) e o
// webhook concede como as 5 licenças + logbook.
type BuyTarget = LicenseId | 'bundle';
type PlanTier = 'basic' | 'standard' | 'premium';

// Preços FUNDADOR exibidos nos botões (espelham os price IDs configurados
// no servidor/Vercel — o valor cobrado é sempre o do Stripe).
const ONE_TIME_PRICE: Record<BuyTarget, string> = {
  m: 'C$98.40',
  e: 'C$98.40',
  s: 'C$98.40',
  balloons: 'C$38.20',
  regs: 'C$38.20',
  bundle: 'C$198.40',
};

const MONTHLY_PRICE: Record<BuyTarget, string> = {
  m: 'C$11.20',
  e: 'C$11.20',
  s: 'C$11.20',
  balloons: 'C$4.40',
  regs: 'C$4.40',
  bundle: 'C$21.20',
};

// Licence homes (kept in the data model; navigation to them lives on
// the Study Hub cards — the plans cards below carry no nav buttons, one
// button per destination per screen).
const LICENSE_HREF: Record<LicenseId, string> = {
  regs: ROUTES.regs,
  m: ROUTES.m,
  e: ROUTES.e,
  s: ROUTES.s,
  balloons: ROUTES.balloons,
};

const LICENSE_IDS: LicenseId[] = ['m', 'e', 's', 'balloons', 'regs'];

function PlanPill({ tier }: { tier: PlanTier }) {
  const label = tier.toUpperCase();
  const cls =
    tier === 'basic'
      ? 'border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f]'
      : tier === 'standard'
        ? 'border-emerald-300 bg-emerald-100 text-emerald-800'
        : 'border-amber-300 bg-amber-100 text-amber-800';

  return <Badge className={`rounded-full border ${cls}`}>{label}</Badge>;
}

/**
 * Painel de compra do passe de uma licença: passe único fundador OU
 * mensal, os dois abrindo o checkout do Stripe pela MESMA rota que o
 * FamGate usa (/api/checkout). O premium só é concedido pelo webhook
 * depois do pagamento — nada é liberado no cliente.
 *
 * Correção (29/nov/2026): este painel ficava atrás de `!owned`, onde
 * "owned" era "existe QUALQUER linha de entitlement" — mas toda conta
 * nasce com linhas basic das 5 licenças (register/Google), então o
 * painel NUNCA renderizava e não havia caminho de compra no app.
 * A condição certa é o tier: quem não é premium vê a compra.
 */
/**
 * Uma opção de plano selecionável: a LINHA INTEIRA é o alvo do toque
 * (nada de botãozinho h-8), com estado de seleção visível (fundo navy +
 * bolinha marcada). Tocar só seleciona — nunca dispara rede.
 */
function PlanOption({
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
          : 'border-[#d7dee8] bg-white text-[#0d213f] hover:bg-[#f7f8fa]',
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

function BuyPlan({ licenseId }: { licenseId: BuyTarget }) {
  const { t } = useLang();
  // Correção (30/nov/2026 — bug do Douglas, no tablet): antes eram dois
  // botões de compra independentes, sem NENHUM estado de seleção. O
  // botão do passe único é navy cheio (parece "o marcado" de fábrica) e
  // o mensal é outline; tocar no mensal não selecionava coisa alguma —
  // disparava o checkout na hora e o `disabled={loading !== null}`
  // travava os DOIS botões enquanto a rede não respondia, com o único
  // feedback sendo o texto trocar pra "Saving…". Em tablet/rede lenta,
  // o toque parecia morto. Agora é selecionar-e-continuar: tocar numa
  // opção só muda o estado local (instantâneo, alvo grande, nunca
  // desabilitado) e UM botão de continuar cobra a opção selecionada.
  const [plan, setPlan] = useState<'one-time' | 'monthly'>('one-time');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function buy() {
    const monthly = plan === 'monthly';
    setLoading(true);
    setErr(null);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          licence: licenseId,
          plan: monthly ? 'monthly' : 'one-time',
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.url) {
        throw new Error(data?.error || t('plCheckoutError'));
      }
      window.location.href = data.url as string;
    } catch (e: any) {
      setErr(String(e?.message || e));
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] p-3">
      <div className="mb-2 text-xs text-[#64748b]">{t('plChoosePlan')}</div>

      <div className="space-y-2" role="radiogroup" aria-label={t('plChoosePlan')}>
        <PlanOption
          active={plan === 'one-time'}
          onSelect={() => setPlan('one-time')}
          title={`${t('plFoundingPass')} — ${ONE_TIME_PRICE[licenseId]}`}
          subtitle={t('prSub99')}
        />
        <PlanOption
          active={plan === 'monthly'}
          onSelect={() => setPlan('monthly')}
          title={`${t('stMonthly')} — ${MONTHLY_PRICE[licenseId]}${t('stPerMonth')}`}
          subtitle={t('acnPlanMonthly')}
        />
      </div>

      <Button
        className="mt-3 w-full border border-[#d97706] bg-[#d97706] font-semibold text-white hover:bg-[#b45309]"
        onClick={buy}
        disabled={loading}
      >
        {loading
          ? t('plSaving')
          : `${t('plContinuePayment')} — ${
              plan === 'monthly'
                ? `${MONTHLY_PRICE[licenseId]}${t('stPerMonth')}`
                : ONE_TIME_PRICE[licenseId]
            }`}
      </Button>

      <div className="mt-2 text-xs text-[#64748b]">{t('plBuyNote')}</div>

      {!!err && <div className="mt-2 text-xs text-red-700">{err}</div>}
    </div>
  );
}

/**
 * "My plans" — the plan-management half of the former Student Area.
 * Desde 29/nov/2026 mora DENTRO de Minha Conta (/app/account, seção com
 * id="plans"); antes ficava no fim do Study Hub. Plan state + purchase:
 * quem não tem o passe premium vê os botões de compra (único fundador ou
 * mensal, via Stripe checkout); quem tem vê o estado e desde quando.
 * Navigation to the licences lives on the Study Hub cards (one button
 * per destination).
 */
export default function PlansSection() {
  const { t, lang } = useLang();
  const [ready, setReady] = useState(false);
  const [student, setStudent] = useState<StudentState | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const licenses = useMemo(
    () =>
      LICENSE_IDS.map((id) => ({
        id,
        title:
          id === 'regs'
            ? `REGS (${t('prGlobal')})`
            : id === 'm'
              ? t('apMName')
              : id === 'e'
                ? t('apEName')
                : id === 's'
                  ? t('apSName')
                  : t('hmBalloons'),
        subtitle:
          id === 'regs'
            ? t('apRegsDesc')
            : id === 'm'
              ? t('apMDesc')
              : id === 'e'
                ? t('apEDesc')
                : id === 's'
                  ? t('apSDesc')
                  : t('apBDesc'),
        href: LICENSE_HREF[id],
      })),
    [t],
  );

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

  const ownedCount = useMemo(() => {
    if (!student) return 0;
    // "Owned" = a paid (premium) pass. Every account carries basic
    // entitlement rows for all licences (the free tier), so counting rows
    // would tell a free user they own 5/5 licences.
    return licenses.filter(
      (l) => getLicenseExperience(student, l.id)?.plan === 'premium',
    ).length;
  }, [student, licenses]);

  // O pacote só faz sentido enquanto a conta NÃO tem as 5 licenças em
  // premium; com as 5 ativas, o cartão do bundle vira estado "adquirido"
  // (sem botões de compra — um controle por destino).
  const allPremium = !!student && ownedCount === licenses.length;
  const bundleSince = useMemo(() => {
    if (!student || !allPremium) return null;
    const dates = licenses
      .map((l) => getLicenseExperience(student, l.id)?.grantedAt)
      .filter((d): d is string => !!d)
      .sort();
    return dates.length ? dates[dates.length - 1] : null;
  }, [student, licenses, allPremium]);

  const fmtDate = (iso: string | null | undefined) => {
    if (!iso) return null;
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return null;
    return new Intl.DateTimeFormat(
      lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : 'en-CA',
      { year: 'numeric', month: 'short', day: 'numeric' },
    ).format(d);
  };

  return (
    <section id="plans" className="space-y-4 scroll-mt-28">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-sm text-[#64748b]">{t('myPlans')}</div>
          <h2 className="text-2xl font-semibold text-[#0d213f]">
            {t('plHeading')}
          </h2>
          <p className="text-sm text-[#64748b]">{t('plSubtitle')}</p>
          <p className="mt-1 text-sm font-medium text-[#b45309]">
            {t('foundingEndsNote')}
          </p>
        </div>

        <Button
          variant="outline"
          className="border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] hover:bg-[#f7f8fa]"
          onClick={() => refresh(true)}
          disabled={!ready || refreshing}
        >
          {refreshing ? t('plRefreshing') : t('apRefresh')}
        </Button>
      </div>

      {/* While entitlements load, show a neutral skeleton — never render
          ownership / "Not owned" / "Locked" states before the data settles. */}
      {!ready ? (
        <div className="space-y-4" aria-busy="true">
          <Card className="rounded-[30px] border-[#d7dee8] bg-white">
            <CardContent className="px-5 py-4 text-sm text-[#64748b]">
              {t('plLoading')}
            </CardContent>
          </Card>
          {licenses.map((lic) => (
            <Card
              key={lic.id}
              className="rounded-[30px] border-[#d7dee8] bg-white"
            >
              <CardContent className="px-5 py-4">
                <div className="h-4 w-44 animate-pulse rounded bg-[#e6ebf1]" />
                <div className="mt-2 h-3 w-72 max-w-full animate-pulse rounded bg-[#eef1f5]" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : !student ? (
        <Card className="rounded-[30px] border-[#d7dee8] bg-white">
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
        <>
          <Card className="rounded-[30px] border-[#d7dee8] bg-white">
            <CardContent className="px-5 py-3 text-sm text-[#64748b]">
              {t('plOwnedLabel')}{' '}
              <span className="text-[#0d213f]">{ownedCount}</span> /{' '}
              {licenses.length}
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 gap-4">
            {licenses.map((lic) => {
              const exp = getLicenseExperience(student, lic.id);
              const tier = (exp?.plan || 'basic') as PlanTier;
              // O passe PAGO é o premium. Basic/standard (ou nenhuma
              // linha) = ainda não comprou → painel de compra visível.
              const paid = tier === 'premium';
              const since = paid ? fmtDate(exp?.grantedAt) : null;

              return (
                <Card
                  key={lic.id}
                  className="rounded-[30px] border-[#d7dee8] bg-white"
                >
                  <CardHeader className="px-5 pt-4 pb-2">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <CardTitle className="flex items-center gap-2 text-[#0d213f]">
                          {lic.title}
                          {exp ? (
                            <PlanPill tier={tier} />
                          ) : (
                            <Badge className="rounded-full border border-[#d7dee8] bg-[#f7f8fa] text-[#334155]">
                              {t('plNotOwned')}
                            </Badge>
                          )}
                        </CardTitle>

                        <div className="mt-1 text-sm text-[#64748b]">
                          {lic.subtitle}
                        </div>

                        {exp && (
                          <div className="mt-1 text-xs text-[#0d213f]/55">
                            {t('plFlashcards')}:{' '}
                            <span className="text-[#64748b]">
                              {exp.flashcards}
                            </span>{' '}
                            • {t('plPractice')}:{' '}
                            <span className="text-[#64748b]">
                              {exp.practice}
                            </span>{' '}
                            • {t('plTest')}:{' '}
                            <span className="text-[#64748b]">{exp.test}</span> •{' '}
                            {t('plLogbook')}:{' '}
                            <span className="text-[#64748b]">
                              {exp.logbook ? t('plYes') : t('plNo')}
                            </span>
                          </div>
                        )}

                        {paid && since && (
                          <div className="mt-1 text-xs font-medium text-emerald-700">
                            {t('acnActiveSince')} {since}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardHeader>

                  {!paid ? (
                    <CardContent className="space-y-3 px-5 pb-4 pt-0">
                      <BuyPlan licenseId={lic.id} />
                    </CardContent>
                  ) : null}
                </Card>
              );
            })}

            {/* Pacote: as 5 licenças + logbook num passe só — renderiza POR
                ÚLTIMO, depois dos cards das licenças (ordem do Charles,
                29/nov/2026: "os cards das licenças primeiro"). Botões de
                compra enquanto a conta não tem as 5 em premium; depois
                disso, só o estado adquirido. */}
            <Card className="rounded-[30px] border-[#d7dee8] bg-white">
              <CardHeader className="px-5 pt-4 pb-2">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-[#0d213f]">
                      {t('hmPlanBundle')}
                      {allPremium && <PlanPill tier="premium" />}
                    </CardTitle>

                    <div className="mt-1 text-sm text-[#64748b]">
                      {t('prF5')} • {t('prF7')}
                    </div>

                    {allPremium && (
                      <div className="mt-1 text-xs font-medium text-emerald-700">
                        {t('plBundleOwned')}
                        {bundleSince && (
                          <>
                            {' '}
                            • {t('acnActiveSince')} {fmtDate(bundleSince)}
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </CardHeader>

              {!allPremium && (
                <CardContent className="space-y-3 px-5 pb-4 pt-0">
                  <BuyPlan licenseId="bundle" />
                </CardContent>
              )}
            </Card>
          </div>
        </>
      )}
    </section>
  );
}
