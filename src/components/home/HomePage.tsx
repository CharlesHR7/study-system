'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ShieldCheck,
  Layers,
  ClipboardList,
  Check,
  BookOpen,
  PenLine,
  FileCheck2,
  Gift,
} from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang, type DictKey } from '@/lib/i18n';
import { ONE_TIME_PRICE } from '@/lib/checkoutClient';
import {
  FAMILIES,
  getFamily,
  licenceProducts,
  familyUniqueQuestions,
  famFamiliarizationQuestions,
  parsePrice,
  fmtPrice,
  type Family,
  type FamilyId,
} from '@/lib/families';
import { FAM_COURSES } from '@/lib/fam/courses';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import CommunityStats from '@/components/community/CommunityStats';
import HeroDemo from '@/components/home/HeroDemo';
import SheetFan from '@/components/home/SheetFan';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { GlassCard } from '@/components/ui/glass';

function Feature({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-2 text-sm text-[#334155]">
      <Check className="h-4 w-4 text-[#d97706] shrink-0 mt-0.5" />
      <span>{children}</span>
    </div>
  );
}

function PlanCard({
  title,
  price,
  regularPrice,
  save,
  subtitle,
  monthly,
  features,
  highlight,
}: {
  title: string;
  price: string;
  regularPrice?: string;
  save?: string;
  subtitle: string;
  monthly?: string;
  features: string[];
  highlight?: boolean;
}) {
  return (
    <GlassCard className={highlight ? 'ring-2 ring-[#f59e0b]' : ''}>
      <CardHeader className="space-y-2 px-7 pt-7">
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="text-[#0d213f]">{title}</CardTitle>
          {save ? (
            <span className="shrink-0 rounded-full bg-[#f59e0b] px-2.5 py-1 text-xs font-bold text-[#111827]">
              {save}
            </span>
          ) : null}
        </div>
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-mono text-3xl font-bold text-[#0d213f]">{price}</span>
          {regularPrice ? (
            <s className="text-base font-medium text-[#94a3b8]">{regularPrice}</s>
          ) : null}
        </div>
        <CardDescription className="text-[#64748b]">{subtitle}</CardDescription>
        {monthly ? (
          <div className="text-sm font-semibold text-[#b45309]">{monthly}</div>
        ) : null}
      </CardHeader>
      <CardContent className="space-y-2.5 px-7 pb-7">
        {features.map((f) => (
          <Feature key={f}>{f}</Feature>
        ))}
      </CardContent>
    </GlassCard>
  );
}

function SectionTitle({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
}) {
  return (
    <div className="space-y-2 max-w-2xl">
      <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#d97706]">
        {eyebrow}
      </div>
      <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#0d213f]">
        {title}
      </h2>
      {sub && <p className="text-[#64748b]">{sub}</p>}
    </div>
  );
}

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

/** Fim do período fundador (31/mai/2027): até lá a vitrine lê os
 *  preços `founding` do registro; depois, os `regular` — a
 *  linha-âncora e as faixas de família se corrigem sozinhas na
 *  virada (design 3.5), sem ninguém editar a landing. */
const FOUNDING_END = new Date('2027-05-31T23:59:59');

function foundingActive(): boolean {
  return new Date() <= FOUNDING_END;
}

/** Menor passe avulso da família (só produtos-licença: sem bundle,
 *  sem logbook), ao preço vigente (fundador ou regular). */
function familyFromPrice(family: Family, lang: 'en' | 'pt' | 'es' | 'fr'): string {
  const active = foundingActive();
  const values = licenceProducts(family)
    .filter((p) => p.oneTime)
    .map((p) =>
      parsePrice(active ? p.oneTime!.founding : (p.oneTime!.regular ?? p.oneTime!.founding)),
    );
  return fmtPrice(Math.min(...values), lang);
}

const REG_KEY: Partial<Record<FamilyId, DictKey>> = {
  ame: 'pvRegAme',
  faa: 'pvRegFaa',
  anac: 'pvRegAnac',
  easa: 'pvRegEasa',
};

/**
 * Cartão de família da landing — Etapa 1 do redesign (16/dez/2026,
 * mock montra.html, padrão ATB aprovado): medalhão + nome + UMA linha
 * (o regulador) + o preço inicial fundador REAL do registro ("passes
 * from", computado) + UMA acção (View plans → painel da família no
 * /pricing). Contagens de questões/licenças e números de detalhe
 * SAÍRAM do cartão — vivem na página de detalhe/pricing, que carrega
 * as inclusões e a condição de fundador com a data de fim
 * (foundingEndsNote, 31/mai/2027). Família 'coming' NÃO ganha cartão.
 */
function FamilyStrip({ family }: { family: Family }) {
  const { t, lang } = useLang();
  const regKey = REG_KEY[family.id];
  return (
    <div className="flex flex-col gap-4 rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm sm:flex-row sm:items-center">
      <div className="flex items-center gap-3">
        <Image
          src={family.emblem}
          alt={family.name}
          width={48}
          height={48}
          className="h-12 w-12 shrink-0"
        />
        <div>
          <div className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">
            {family.name}
          </div>
          {regKey ? <div className="text-sm text-[#64748b]">{t(regKey)}</div> : null}
        </div>
      </div>
      <div className="sm:ml-auto sm:text-right">
        <span className="block font-mono text-base font-bold text-[#0d213f]">
          {fill(t('pvPassesFrom'), { price: familyFromPrice(family, lang) })}
        </span>
        {/* Aviso honesto EASA (§8 do levantamento, 20/dez/2026):
            os módulos abrem progressivamente — dito AQUI, antes
            da compra, igual à página da track dentro da app. */}
        {family.id === 'easa' ? (
          <span className="mt-1 block max-w-md text-xs font-medium leading-relaxed text-[#92400e]">
            {t('hmEasaNote')}
          </span>
        ) : null}
      </div>
      <Button asChild className="shrink-0 rounded-full bg-[#f59e0b] text-[#111827] hover:bg-[#fbbf24]">
        <Link href={`${ROUTES.pricing}#${family.id}`} className="flex items-center gap-2">
          {t('pvViewPlans')} <ArrowRight className="h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
}

export type LandingHeadline = { title: string; href: string; category: string; date: string };

export default function HomePage({
  headlines = [],
  sheetStats,
}: {
  headlines?: LandingHeadline[];
  /** Contagens das Study Sheets computadas no servidor (app/page.tsx). */
  sheetStats?: { sheets: number; fixation: number };
}) {
  const { t, lang } = useLang();
  // Hero Variante C (dono, 20/dez/2026): casa selecionada no seletor
  // da hero — a porta «Comece grátis» abre a prateleira dessa casa.
  const [heroHouse, setHeroHouse] = useState<FamilyId>('faa');
  // Fase 1 da reorganização (decisões do proprietário, 16/dez/2026):
  // a landing passa a ser o mapa aprovado — herói intacto (H1 e
  // frase-padrão NÃO se tocam), linha de posicionamento sob o herói,
  // e o corpo organizado nas 5 prateleiras + a faixa da Casa. Sem
  // URLs novos: âncoras desta página + rotas que já existem.
  // Preços da vitrine saem do registro único (lib/families via
  // checkoutClient) — estágio 0 do Esqueleto da Vitrine: corrigir um
  // preço é corrigir num lugar só, a landing acompanha sozinha.
  const famSample = getFamily('fam').products[0];

  // Estágio 4: a landing inteira lê o registro. Famílias de licença
  // (o FAM é linha de cursos, não de licença) e os números que a
  // página mostra são COMPUTADOS — nenhum número digitado à mão.
  const licenceFamilies = FAMILIES.filter((f) => f.status === 'live' && f.id !== 'fam');
  // Agregados honestos (D14-01/D14-02, 14/dez/2026): o total de exame
  // soma questões ÚNICAS por família (o EASA não conta os módulos
  // partilhados uma vez por trilho) e a faixa FAM conta só
  // familiarização — os cursos Training não são FAM.
  const examQuestions = licenceFamilies.reduce((s, f) => s + familyUniqueQuestions(f), 0);
  const licenceCount = licenceFamilies.reduce((s, f) => s + licenceProducts(f).length, 0);
  const famQuestions = famFamiliarizationQuestions();
  // Fase 1: a faixa de contagens ganha o Training e o TOTAL ÚNICO da
  // plataforma — tudo computado dos registos, nenhum número à mão.
  const famCourses = FAM_COURSES.filter((c) => c.category === 'fam');
  const trainingCourses = FAM_COURSES.filter((c) => c.category === 'training');
  const trainingQuestions = trainingCourses.reduce((s, c) => s + c.questionCount, 0);
  const trainingModules = trainingCourses.reduce((s, c) => s + c.moduleCount, 0);
  const trainingLessons = trainingCourses.reduce((s, c) => s + c.lessonCount, 0);
  const famModules = famCourses.reduce((s, c) => s + c.moduleCount, 0);
  const famLessons = famCourses.reduce((s, c) => s + c.lessonCount, 0);
  const totalUniqueQuestions = examQuestions + famQuestions + trainingQuestions;
  const fmtNum = (n: number) =>
    new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA').format(n);

  // Linha-âncora de preço (design 3.5): o menor passe avulso das
  // famílias no ar, computado do registro ao preço vigente. Mora
  // sob os CTAs, em mono âmbar — e NÃO é clicável (um controle por
  // destino: quem clica é o CTA).
  const anchorValues = licenceFamilies.flatMap((f) =>
    licenceProducts(f)
      .filter((p) => p.oneTime)
      .map((p) =>
        parsePrice(foundingActive() ? p.oneTime!.founding : (p.oneTime!.regular ?? p.oneTime!.founding)),
      ),
  );
  const anchorLine = [
    fill(t('hmAnchorFrom'), { price: fmtPrice(Math.min(...anchorValues), lang) }),
    ...(foundingActive() ? [t('hmAnchorFounding')] : []),
  ].join(' · ');
  return (
    <div className="min-h-screen">
      {/* Header — o chrome público partilhado (Fase 1: menus das 5
          prateleiras; a landing deixa de ter cabeçalho próprio e
          ganha também o comportamento de sessão do chrome). */}
      <SiteHeader />

      {/* Hero — Variante C aprovada (dono, 20/dez/2026, 22:31):
          promessa da A ("A house for aircraft mechanics", tagline em
          inglês americano como no site, + promessa completa) +
          seletor das 4 casas + leque de folhas reais fechando a
          hero; a demo jogável entra logo abaixo, em <main>. Papel,
          navy e âmbar — o padrão de apresentação da casa. Substitui
          a faixa navy anterior (e a entrada de casas da Fase 1 que
          vivia dentro dela). Textos PT em pt-BR. */}
      <section className="border-b border-[#e3ddcb] bg-[#fffdf7]">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 md:pt-14">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#b45309]">
                {t('hcKicker')}
              </div>
              <h1 className="mt-3 font-display text-[34px] font-black leading-[1.08] tracking-tight text-[#0b1e3a] md:text-[42px]">
                A house for <span className="text-[#b45309]">aircraft mechanics</span>.
              </h1>
              <p className="mt-3 max-w-[480px] text-[17.5px] font-bold leading-relaxed text-[#1e293b]">
                {t('hcPromise')}
              </p>
              <p className="mt-2.5 max-w-[480px] text-[15px] leading-relaxed text-[#64748b]">
                {t('hcSub')}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="rounded-lg bg-[#f59e0b] font-display font-extrabold text-[#0b1e3a] hover:bg-[#fbbf24] max-sm:h-auto max-sm:max-w-full max-sm:shrink max-sm:whitespace-normal max-sm:py-3">
                  <Link href={`/study-sheets/casa/${heroHouse}`} className="flex items-center gap-2 max-sm:justify-center">
                    {t('hmStart')} <ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-lg border-[1.5px] border-[#0b1e3a] bg-white font-display font-extrabold text-[#0b1e3a] shadow-none hover:bg-[#0b1e3a] hover:text-white"
                >
                  <Link href={ROUTES.pricing}>{t('hmSeePricing')}</Link>
                </Button>
              </div>
              <p className="mt-2.5 text-[12.5px] font-semibold text-[#64748b]">{t('hcCtaSmall')}</p>
              {/* Linha-âncora de preço — computada do registro
                  (design 3.5); texto, nunca botão. */}
              <p className="mt-4 font-mono text-xs font-semibold leading-relaxed text-[#b45309] md:text-sm">
                {anchorLine}
              </p>
              {/* Mini-stats da Variante C: questões únicas e folhas
                  computadas; contas/pagantes = factos verificados no
                  levantamento de 20/dez/2026 (53 · 3). */}
              <div className="mt-6 flex max-w-[480px] overflow-hidden rounded-xl border-[1.5px] border-[#e3ddcb] bg-white">
                {[
                  [fmtNum(totalUniqueQuestions), t('hcMiniQ')],
                  [sheetStats ? fmtNum(sheetStats.sheets) : '79', 'Study Sheets'],
                  ['53', t('hcMiniAccounts')],
                ].map(([num, label], i) => (
                  <div key={label} className={`flex-1 px-4 py-3 ${i > 0 ? 'border-l border-[#e3ddcb]' : ''}`}>
                    <div className="font-display text-[21px] font-black leading-none text-[#0b1e3a]">{num}</div>
                    <div className="mt-1.5 text-[10.5px] font-bold uppercase leading-tight tracking-[0.07em] text-[#64748b]">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div id="casas" className="scroll-mt-24">
              <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#b45309]">
                {t('hcChoose')}
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {(
                  [
                    ['faa', 'FAA', 'hcHouseFaaSub', 'hcHouseFaaP', 58, null],
                    ['easa', 'EASA', 'hcHouseEasaSub', 'hcHouseEasaP', 50, 'hcHouseEasaNote'],
                    ['anac', 'ANAC', 'hcHouseAnacSub', 'hcHouseAnacP', 53, null],
                    ['ame', 'AME', 'hcHouseTcSub', 'hcHouseTcP', 56, null],
                  ] as const
                ).map(([id, code, subKey, pKey, sheets, noteKey]) => {
                  const fam = getFamily(id);
                  const active = heroHouse === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setHeroHouse(id)}
                      aria-pressed={active}
                      className={`relative w-full rounded-xl border-2 bg-white p-4 text-left transition ${
                        active
                          ? 'border-[#0b1e3a] shadow-[0_10px_26px_rgba(11,30,58,0.16)]'
                          : 'border-[#e3ddcb] hover:border-[#0b1e3a]/50'
                      }`}
                    >
                      {active ? (
                        <span className="absolute right-3 top-3 rounded-full bg-[#0b1e3a] px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wide text-white">
                          {t('hcSelected')}
                        </span>
                      ) : null}
                      <span className="font-display text-[23px] font-black leading-none text-[#0b1e3a]">{code}</span>
                      <span className="mt-1 block text-[11px] font-extrabold uppercase tracking-[0.13em] text-[#b45309]">
                        {t(subKey)}
                      </span>
                      <span className="mt-2 block text-[13.5px] leading-relaxed text-[#64748b]">{t(pKey)}</span>
                      <span className="mt-3 block border-t border-dashed border-[#e3ddcb] pt-2.5 font-mono text-xs text-[#0b1e3a]">
                        {fill(t('hcHouseMeta'), { q: fmtNum(familyUniqueQuestions(fam)), s: sheets })}
                      </span>
                      {noteKey ? (
                        <span className="mt-2.5 block rounded-lg border border-[#f59e0b] bg-[#fef3c7] px-2.5 py-1.5 text-xs leading-relaxed text-[#92400e]">
                          {t(noteKey)}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
              <Link
                href={`/study-sheets/casa/${heroHouse}`}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-[#b45309]"
              >
                {fill(t('hcOpenShelf'), { house: heroHouse.toUpperCase() === 'AME' ? 'AME' : heroHouse.toUpperCase() })}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* O leque de folhas reais fecha a hero (Variante C). */}
          <SheetFan />
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 py-10 md:py-14 space-y-14">
        {/* Demo jogável logo abaixo da hero (Variante C): 3 questões
            reais de Ignição com correção na hora, sem conta. A
            amostra AME de 10 questões continua ligada na zona
            Licenças abaixo. */}
        <HeroDemo />

        {/* Garantias junto à entrada (ordem do dono, 14/dez/2026 —
            «deixar isso claro já na landing»): a demo grátis (desde
            21/dez/2026 é a única amostra de estudo da casa) e a
            garantia de reembolso de 7 dias. Viviam na coluna da
            hero antiga; na Variante C descem para logo abaixo da
            demo, em cartões claros. */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex gap-3 rounded-2xl border border-[#d7dee8] bg-white p-4">
            <Gift className="mt-0.5 h-5 w-5 shrink-0 text-[#b45309]" />
            <div>
              <div className="text-sm font-bold text-[#0b1e3a]">{t('hmGuarFreeT')}</div>
              <p className="mt-1 text-sm leading-relaxed text-[#64748b]">{t('hmGuarFreeP')}</p>
            </div>
          </div>
          <div className="flex gap-3 rounded-2xl border border-[#d7dee8] bg-white p-4">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#b45309]" />
            <div>
              <div className="text-sm font-bold text-[#0b1e3a]">{t('hmGuarRefundT')}</div>
              <p className="mt-1 text-sm leading-relaxed text-[#64748b]">{t('hmGuarRefundP')}</p>
            </div>
          </div>
        </div>

        {/* Faixa de números completa da Variante C (a que o mock
            mostra sob a demo): únicos · folhas · fixação · sistemas
            · contas · pagantes — computados dos registos, excepto
            contas/pagantes (factos verificados a 20/dez/2026). */}
        <div>
          <div className="flex flex-wrap overflow-hidden rounded-xl border-[1.5px] border-[#e3ddcb] bg-white" aria-label="House numbers">
            {[
              [fmtNum(totalUniqueQuestions), t('hcMiniQ')],
              [sheetStats ? fmtNum(sheetStats.sheets) : '79', t('hcStatSheetsLbl')],
              [sheetStats ? fmtNum(sheetStats.fixation) : '474', t('hcStatFix')],
              ['4', t('hcStatSystems')],
              ['53', t('hcStatAccounts')],
              ['3', t('hcStatPaying')],
            ].map(([num, label], i) => (
              <div key={label} className={`min-w-[140px] flex-1 px-4 py-3.5 ${i > 0 ? 'border-l border-[#e3ddcb]' : ''}`}>
                <div className="font-display text-[21px] font-black leading-none text-[#0b1e3a]">{num}</div>
                <div className="mt-1.5 text-[10.5px] font-bold uppercase leading-tight tracking-[0.07em] text-[#64748b]">{label}</div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-[#94a3b8]">{t('shCountsNote')}</p>
          {/* NF-02 (dono, 3/dez): contadores públicos da comunidade
              — números reais de /api/community/stats; o componente
              esconde-se em caso de erro. Saiu da hero (Variante C)
              para debaixo da faixa de números. */}
          <div className="mt-3">
            <CommunityStats variant="light" />
          </div>
        </div>
        {/* Linha de posicionamento (decisão 5 do dono, 16/dez/2026):
            sob o herói, SEM tocar no H1 nem na frase-padrão — a casa
            inteira numa frase, com o enquadramento de desenvolvimento
            profissional. */}
        <p className="mx-auto max-w-3xl text-center text-lg font-semibold leading-relaxed text-[#0d213f] md:text-xl">
          {t('shPositioning')}
        </p>

        {/* ============ PROVA SOCIAL — só factos verificados ======
            §8 do levantamento completo (20/dez/2026): o site tinha
            prova social pública ZERO. Esta faixa usa APENAS factos
            e números verificados no levantamento de 20/dez/2026
            (3 clientes pagantes reais · 53 contas registadas ·
            4 sistemas de licença) — nenhum depoimento, nenhuma
            frase atribuída a cliente: não há texto autorizado por
            eles. Atualizar os números quando mudarem. */}
        <section aria-label="Social proof" className="rounded-[26px] border border-[#d7dee8] bg-white px-6 py-5 shadow-sm">
          <div className="grid gap-4 text-center sm:grid-cols-3">
            {[
              ['3', t('hmProof1')],
              ['53', t('hmProof2')],
              ['4', t('hmProof3')],
            ].map(([num, label]) => (
              <div key={label}>
                <div className="font-mono text-2xl font-bold text-[#0d213f]">{num}</div>
                <div className="text-sm text-[#64748b]">{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ============ 4 ZONAS — as portas da casa ==============
            Reorganização 20/dez/2026 (estudo organização
            site/produto): a home vira DISTRIBUIDOR — promessa
            única no herói, números honestos, demo jogável sem
            conta e estas 4 portas IGUAIS por objetivo. A faixa
            de manchete que vivia aqui sai: a revista desce para
            a zona A Casa (secção #magazine depois de #house) —
            existe e encontra-se, mas não compete com a loja na
            primeira tela. Lançamentos entram dentro da sua
            zona, nunca como blocos no topo. */}
        <section id="zones" className="scroll-mt-24 space-y-6">
          <SectionTitle eyebrow={t('znEyebrow')} title={t('ctH1')} sub={t('ctHero')} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(
              [
                ['znLicences', 'znLicencesSub', '#exams', 'licences'],
                ['znAircraft', 'znAircraftSub', '#fam', 'aircraft'],
                ['znSkills', 'znSkillsSub', '#skills', 'skills'],
                ['znHouse', 'znHouseSub', '#house', 'house'],
              ] as [DictKey, DictKey, string, string][]
            ).map(([titleKey, subKey, href, target]) => (
              <Link
                key={target}
                href={href}
                data-funnel-shelf="zones"
                data-funnel-target={target}
                className="group flex flex-col gap-2 rounded-[26px] border border-[#d7dee8] bg-white p-6 shadow-sm transition hover:border-[#f59e0b]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-xl font-extrabold tracking-tight text-[#0d213f] group-hover:text-[#b45309]">
                    {t(titleKey)}
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-[#d97706]" />
                </div>
                <p className="text-sm leading-relaxed text-[#64748b]">{t(subKey)}</p>
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button asChild className="rounded-full bg-[#0b1e3a] text-white hover:bg-[#122e56]">
              <Link href={ROUTES.catalog} className="flex items-center gap-2">
                {t('znCatalogCta')} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* ============ COMEÇA GRÁTIS — a porta única =============
            §8 do levantamento (20/dez/2026): o grátis da casa
            estava disperso por produto e por página. Esta secção
            junta as portas gratuitas num sítio só: a demo (a única
            amostra de estudo desde 21/dez/2026 — decisão do dono:
            "o cara testa só pelo modo demo"; o free tier de prática
            20/2/1 e as folhas grátis saíram), Training grátis
            registado, amostras das habilidades e o handbook. */}
        <section id="free" className="scroll-mt-24 space-y-6">
          <SectionTitle eyebrow={t('hmBadgeFree')} title={t('frTitle')} sub={t('frSub')} />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {(
              [
                ['sqTitle', 'sqIntro', ROUTES.sampleQuiz, 'sqHeroCta', 'sample-quiz'],
                ['shTraining', 'shTrainingP', '/app/training', 'shTrainingFree', 'training'],
                ['frSheetsT', 'frSheetsP', '/study-sheets', 'frSheetsCta', 'sheets'],
                ['frSkillsT', 'frSkillsP', '#skills', 'znSkills', 'skills-samples'],
                ['pbBandTitle', 'pbBandBody', ROUTES.handbook, 'shHandbookCta', 'handbook'],
              ] as [DictKey, DictKey, string, DictKey, string][]
            ).map(([titleKey, bodyKey, href, ctaKey, target]) => (
              <div
                key={target}
                className="flex flex-col gap-3 rounded-[26px] border border-[#d7dee8] bg-white p-6 shadow-sm"
              >
                <div className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">
                  {t(titleKey)}
                </div>
                <p className="flex-1 text-sm leading-relaxed text-[#64748b]">{t(bodyKey)}</p>
                <Link
                  href={href}
                  data-funnel-shelf="free"
                  data-funnel-target={target}
                  className="inline-flex items-center gap-2 font-semibold text-[#b45309] hover:text-[#92400e]"
                >
                  {t(ctaKey)} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
            {/* Os handbooks FAA completos (domínio público) ao
                lado do Handbook Part-66: 30B/31B/32B descarregam
                da página oficial da FAA — o mesmo destino que a
                Biblioteca usa; o 11B (balão) está alojado na casa
                em /library. Decisão do Charles, 20/dez/2026. */}
            {(
              [
                ['frFaa30T', 'frFaa30P', 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation', 'faa-8083-30b', true],
                ['frFaa31T', 'frFaa31P', 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation', 'faa-8083-31b', true],
                ['frFaa32T', 'frFaa32P', 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation', 'faa-8083-32b', true],
                ['frFaa11T', 'frFaa11P', '/library/FAA-H-8083-11B.pdf', 'faa-8083-11b', false],
              ] as [DictKey, DictKey, string, string, boolean][]
            ).map(([titleKey, bodyKey, href, target, external]) => (
              <div
                key={target}
                className="flex flex-col gap-3 rounded-[26px] border border-[#d7dee8] bg-white p-6 shadow-sm"
              >
                <div className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">
                  {t(titleKey)}
                </div>
                <p className="flex-1 text-sm leading-relaxed text-[#64748b]">{t(bodyKey)}</p>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  data-funnel-shelf="free"
                  data-funnel-target={target}
                  className="inline-flex items-center gap-2 font-semibold text-[#b45309] hover:text-[#92400e]"
                >
                  {t('frFaaCta')} <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* ============ PRATELEIRA 1 — Licence Exams ============ */}
        <section id="exams" className="scroll-mt-24 space-y-6">
          <SectionTitle
            eyebrow={t('shExams')}
            title={t('shExamsH')}
            sub={t('shExamsP')}
          />
          {/* Famílias — uma faixa por família de licença NO AR, do
              registro (design 3.4): contagens reais e "a partir de"
              computados, UM link para o painel da família no
              /pricing. */}
          <div className="space-y-4">
            {licenceFamilies.map((f) => (
              <FamilyStrip key={f.id} family={f} />
            ))}
          </div>
          <p className="text-sm font-medium text-[#b45309]">
            {t('foundingEndsNote')}
          </p>

          {/* As duas portas gratuitas da prateleira: a amostra
              pública (sem registo) e o diagnóstico EASA (com
              registo, sem gastar o teste semanal). */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 rounded-[26px] border border-[#f59e0b]/50 bg-[#fffbeb] p-6">
              <div className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">
                {t('sqTitle')}
              </div>
              <p className="text-sm leading-relaxed text-[#64748b]">{t('sqIntro')}</p>
              <Link
                href={ROUTES.sampleQuiz}
                data-funnel-shelf="exams"
                data-funnel-target="sample-quiz"
                className="inline-flex items-center gap-2 pt-1 font-semibold text-[#b45309] hover:text-[#92400e]"
              >
                {t('sqHeroCta')} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="space-y-2 rounded-[26px] border border-[#d7dee8] bg-white p-6">
              <div className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">
                {t('rcTitle')}
              </div>
              <p className="text-sm leading-relaxed text-[#64748b]">{t('rcIntro')}</p>
              <p className="text-xs font-medium text-[#64748b]">{t('rcFreeNote')}</p>
              <Link
                href="/app/easa/readiness"
                data-funnel-shelf="exams"
                data-funnel-target="readiness"
                className="inline-flex items-center gap-2 pt-1 font-semibold text-[#0b1e3a] hover:text-[#b45309]"
              >
                {t('rcStart')} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Study Sheets — passo 1 do método dentro da zona
              Licenças: as notas antes do banco, ligadas aos
              casos reais. Página pública com o catálogo e a
              porta dos packs; incluídas em cada passe de licença. */}
          <div className="flex flex-wrap items-center gap-4 rounded-[26px] bg-[#0b1e3a] p-6 text-white">
            <div className="min-w-0 flex-1 space-y-1">
              <div className="font-display text-lg font-extrabold tracking-tight">
                {t('ssHeroTitle')}
              </div>
              <p className="text-sm leading-relaxed text-white/70">{t('ssHeroSub')}</p>
              <p className="text-xs font-medium text-[#fbbf24]">{t('ctSheetsFree')}</p>
            </div>
            <Button asChild className="rounded-full bg-[#f59e0b] text-[#111827] hover:bg-[#fbbf24]">
              <Link
                href="/study-sheets"
                data-funnel-shelf="exams"
                data-funnel-target="study-sheets"
                className="flex items-center gap-2"
              >
                {t('ssHeroFree')} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* How it works — dentro da Prateleira 1 (é o método de
              estudo das licenças). */}
          <div className="space-y-6 pt-4">
            <SectionTitle
              eyebrow={t('hmHowEyebrow')}
              title={
                <>
                  {t('hmHowTitleA')} <span className="text-[#d97706]">{t('hmHowTitleB')}</span>
                </>
              }
              sub={t('hmHowSub')}
            />
            <div className="grid gap-4 md:grid-cols-3">
              {[
                {
                  icon: BookOpen,
                  step: t('hmStep1'),
                  text: t('hmStep1Text'),
                },
                {
                  icon: PenLine,
                  step: t('hmStep2'),
                  text: t('hmStep2Text'),
                },
                {
                  icon: FileCheck2,
                  step: t('hmStep3'),
                  text: t('hmStep3Text'),
                },
              ].map((s) => (
                <GlassCard key={s.step} className="p-6 space-y-3">
                  <div className="h-11 w-11 rounded-2xl bg-[#0b1e3a] flex items-center justify-center">
                    <s.icon className="h-5 w-5 text-[#fbbf24]" />
                  </div>
                  <div className="font-bold text-[#0d213f]">{s.step}</div>
                  <p className="text-sm text-[#64748b]">{s.text}</p>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Why it works — fecha a Prateleira 1. */}
          <div className="grid gap-4 pt-4 md:grid-cols-3">
          <GlassCard className="p-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] flex items-center justify-center">
                <ShieldCheck className="h-5 w-5 text-[#0b1e3a]" />
              </div>
              <div>
                <div className="text-[#0d213f] font-semibold">{t('hmExamStruct')}</div>
                <div className="text-sm text-[#64748b]">{t('hmExamStructSub')}</div>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] flex items-center justify-center">
                <Layers className="h-5 w-5 text-[#0b1e3a]" />
              </div>
              <div>
                <div className="text-[#0d213f] font-semibold">{t('hmGating')}</div>
                <div className="text-sm text-[#64748b]">{t('hmGatingSub')}</div>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] flex items-center justify-center">
                <ClipboardList className="h-5 w-5 text-[#0b1e3a]" />
              </div>
              <div>
                <div className="text-[#0d213f] font-semibold">{t('hmProfLog')}</div>
                <div className="text-sm text-[#64748b]">{t('hmProfLogSub')}</div>
              </div>
            </div>
          </GlassCard>
          </div>
        </section>

        {/* ============ PRATELEIRA 2 — Aircraft Familiarization ====
            (o spotlight do logbook, que vivia entre as prateleiras
            1 e 2, mora agora na Prateleira 4 — Career.) */}
        <section id="fam" className="scroll-mt-24 space-y-6">
          <SectionTitle
            eyebrow={t('hmFamEyebrow')}
            title={
              <>
                {t('hmFamTitleA')}{' '}
                <span className="text-[#d97706]">{t('hmFamTitleB')}</span>
              </>
            }
            sub={t('hmFamSub')}
          />
          <p className="text-xs font-medium text-[#92400e]">
            {t('fmNotCertShort')}
          </p>
          {/* Factos da prateleira — computados do registro de cursos. */}
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm font-semibold text-[#0d213f]">
            <span>{fill(t('shFactsCourses'), { n: famCourses.length })}</span>
            <span>{fill(t('shFactsModules'), { n: famModules })}</span>
            <span>{fill(t('shFactsLessons'), { n: famLessons })}</span>
            <span>{fill(t('shFactsQuestions'), { n: fmtNum(famQuestions) })}</span>
          </div>
          {/* As aeronaves da prateleira — um cartão por curso FAM,
              cada um a apontar para o painel FAM do /pricing. */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {famCourses.map((c) => (
              <Link
                key={c.slug}
                href={`${ROUTES.pricing}#fam`}
                data-funnel-shelf="fam"
                data-funnel-target={c.slug}
                className="group rounded-2xl border border-[#d7dee8] bg-white p-4 transition hover:border-[#f59e0b]"
              >
                <div className="font-bold text-[#0d213f] group-hover:text-[#b45309]">
                  {c.aircraft}
                </div>
                <div className="mt-1 text-xs text-[#64748b]">
                  {fill(t('shFactsModules'), { n: c.moduleCount })} ·{' '}
                  {fill(t('shFactsQuestions'), { n: fmtNum(c.questionCount) })}
                </div>
              </Link>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-[1fr_auto] items-start">
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  [t('hmFamAmeTitle'), t('hmFamAmeText')],
                  [t('hmFamStudentTitle'), t('hmFamStudentText')],
                ].map(([h, p]) => (
                  <div key={h} className="rounded-2xl border border-[#d7dee8] bg-white p-5 space-y-1">
                    <div className="font-bold text-[#0d213f]">{h}</div>
                    <p className="text-sm text-[#64748b]">{p}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="rounded-full bg-[#f59e0b] text-[#111827] hover:bg-[#fbbf24]">
                  <Link href={ROUTES.fam} className="flex items-center gap-2">
                    {t('hmFamExplore')} <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-[#0b1e3a] text-[#0b1e3a] hover:bg-[#0b1e3a] hover:text-white"
                >
                  <Link href={ROUTES.register}>{t('hmFamSample')}</Link>
                </Button>
              </div>
            </div>
            <div className="w-full md:w-[380px]">
              <PlanCard
                title={t('hmFamCardTitle')}
                price={famSample.oneTime!.founding}
                regularPrice={famSample.oneTime!.regular}
                save={t('prSaveSmall')}
                subtitle={t('hmFamCardSub')}
                highlight
                features={[
                  t('hmFamF1'),
                  t('hmFamF2'),
                  t('hmFamF3'),
                  t('hmFamF4'),
                ]}
              />
              <p className="mt-3 text-sm font-medium text-[#b45309]">
                {t('foundingEndsNote')}
              </p>
            </div>
          </div>
        </section>

        {/* ============ ZONA — Habilidades (Skills) ================
            Reorganização 20/dez/2026: English/Math/Metrology
            deixam o topo da home (eram cartões de lançamento no
            herói) e ganham a sua zona própria, ao mesmo nível das
            outras portas. Textos dos cartões são os mesmos que
            viviam no herói (hmEnglishP/hmMathP/hmMetrologyP) —
            identificação, preço e porta grátis incluídos. */}
        <section id="skills" className="scroll-mt-24 space-y-6">
          <SectionTitle eyebrow={t('znSkills')} title={t('znSkillsH')} sub={t('znSkillsP')} />
          <div className="grid gap-4 md:grid-cols-3">
            {(
              [
                ['shEnglish', 'hmEnglishP', 'hmEnglishCta', '/english-for-mechanics', 'english'],
                ['shMath', 'hmMathP', 'hmMathCta', '/math-for-mechanics', 'math'],
                ['shMetrology', 'hmMetrologyP', 'hmMetrologyCta', '/metrology-for-mechanics', 'metrology'],
              ] as [DictKey, DictKey, DictKey, string, string][]
            ).map(([titleKey, bodyKey, ctaKey, href, target]) => (
              <div
                key={target}
                className="flex flex-col gap-3 rounded-[26px] border border-[#d7dee8] bg-white p-6 shadow-sm"
              >
                <div className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">
                  {t(titleKey)}
                </div>
                <p className="flex-1 text-sm leading-relaxed text-[#64748b]">{t(bodyKey)}</p>
                <Link
                  href={href}
                  data-funnel-shelf="skills"
                  data-funnel-target={target}
                  className="inline-flex items-center gap-2 font-semibold text-[#b45309] hover:text-[#92400e]"
                >
                  {t(ctaKey)} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* ============ PRATELEIRA 3 — Continuing Training ==========
            Secção NOVA da Fase 1: o Training não tinha secção própria
            na landing. Os cursos vivem em /app/training (com registo);
            os cartões leem títulos e contagens do registro. */}
        <section id="training" className="scroll-mt-24 space-y-6">
          <SectionTitle
            eyebrow={t('shTraining')}
            title={t('shTrainingH')}
            sub={t('shTrainingP')}
          />
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#fef3c7] px-3 py-1 text-xs font-bold text-[#92400e]">
              {t('shTrainingFree')}
            </span>
            <span className="text-sm font-semibold text-[#0d213f]">
              {fill(t('shFactsCourses'), { n: trainingCourses.length })} ·{' '}
              {fill(t('shFactsModules'), { n: trainingModules })} ·{' '}
              {fill(t('shFactsLessons'), { n: trainingLessons })} ·{' '}
              {fill(t('shFactsQuestions'), { n: fmtNum(trainingQuestions) })}
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {trainingCourses.map((c) => (
              <Link
                key={c.slug}
                href={`/app/training/${c.slug}`}
                data-funnel-shelf="training"
                data-funnel-target={c.slug}
                className="group space-y-1 rounded-2xl border border-[#d7dee8] bg-white p-5 transition hover:border-[#f59e0b]"
              >
                <div className="font-bold text-[#0d213f] group-hover:text-[#b45309]">
                  {c.title}
                </div>
                <div className="text-xs text-[#64748b]">
                  {fill(t('shFactsModules'), { n: c.moduleCount })} ·{' '}
                  {fill(t('shFactsLessons'), { n: c.lessonCount })} ·{' '}
                  {fill(t('shFactsQuestions'), { n: c.questionCount })}
                </div>
              </Link>
            ))}
          </div>
          {/* A lista de cursos FUTUROS do Training saiu da home
              (§8 do levantamento, 20/dez/2026): a home mostra o
              que existe; o desenho da vaga 2 vive na área
              Training, não na vitrine. */}
        </section>

        {/* ============ PRATELEIRA 4 — Career & Professional Tools == */}
        <section id="career" className="scroll-mt-24 space-y-6">
          <SectionTitle
            eyebrow={t('shCareer')}
            title={t('shCareerH')}
            sub={t('shCareerP')}
          />
          <div>
            <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#64748b]">
              {t('shGuidesT')}
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {(
                [
                  ['baTitle', ROUTES.becomeAme, 'guide-ame'],
                  ['bpTitle', ROUTES.becomeAp, 'guide-ap'],
                  ['bmTitle', ROUTES.becomeMma, 'guide-mma'],
                ] as [DictKey, string, string][]
              ).map(([key, href, target]) => (
                <Link
                  key={target}
                  href={href}
                  data-funnel-shelf="career"
                  data-funnel-target={target}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-[#d7dee8] bg-white p-5 font-bold text-[#0d213f] transition hover:border-[#f59e0b] hover:text-[#b45309]"
                >
                  {t(key)}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          {/* Logbook spotlight — movido da antiga posição entre as
              prateleiras 1 e 2: o logbook é uma ferramenta de
              carreira e mora nesta prateleira (com o selo que saiu
              da faixa de contagens do herói). */}
          <div className="grid gap-6 md:grid-cols-[1fr_auto] items-center rounded-[28px] border border-[#d7dee8] bg-white p-6 md:p-8">
            <div className="space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#d97706]">
                {t('hmLogEyebrow')}
              </div>
              <h3 className="text-2xl font-extrabold tracking-tight text-[#0d213f]">
                {t('hmLogTitleA')}{' '}
                <span className="text-[#d97706]">{t('hmLogTitleB')}</span>
              </h3>
              <p className="text-[#64748b] max-w-2xl">
                {t('hmLogBody')}
              </p>
              <p className="flex items-center gap-2 text-sm font-semibold text-[#0d213f]">
                <Check className="h-4 w-4 text-[#d97706]" /> {t('hmStatLogbookSeal')}
              </p>
            </div>
            <div className="text-center md:text-right space-y-2">
              <div className="font-mono text-3xl font-bold text-[#0d213f]">
                {ONE_TIME_PRICE.logbook}<span className="text-base text-[#64748b]">{t('prPerYear')}</span>
              </div>
              <div className="text-xs text-[#64748b]">{t('hmLogIncluded')}</div>
              <Button asChild className="rounded-full bg-[#0b1e3a] text-white hover:bg-[#122e56]">
                <Link
                  href={ROUTES.pricing}
                  data-funnel-shelf="career"
                  data-funnel-target="logbook"
                >
                  {t('hmLogCta')}
                </Link>
              </Button>
            </div>
          </div>

          {/* Consultoria — sem página própria hoje: o cartão explica
              o serviço com as condições aprovadas e aponta para o
              contacto da casa (/feedback). */}
          <div className="flex flex-wrap items-center gap-4 rounded-[28px] border border-[#d7dee8] bg-white p-6 md:p-8">
            <div className="min-w-0 flex-1 space-y-1">
              <div className="font-extrabold text-[#0d213f]">{t('shConsultT')}</div>
              <p className="text-sm leading-relaxed text-[#64748b]">{t('shConsultP')}</p>
            </div>
            <Button
              asChild
              variant="outline"
              className="rounded-full border-[#0b1e3a] text-[#0b1e3a] hover:bg-[#0b1e3a] hover:text-white"
            >
              <Link
                href={ROUTES.feedback}
                data-funnel-shelf="career"
                data-funnel-target="consultancy"
                className="flex items-center gap-2"
              >
                {t('shConsultCta')} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* ============ A CASA — Community & Resources ==============
            Faixa navy com o título editorial aprovado ("The House" —
            decisão 3: o menu chama-se Community & Resources, a
            secção mantém o título da casa). O teaser do Hub One
            vive agora aqui dentro. */}
        <section id="house" className="scroll-mt-24 rounded-[28px] bg-[#0b1e3a] p-6 text-white md:p-8">
          <div className="space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#fbbf24]">
              {t('shHouse')}
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">
              {t('shHouseTitle')}
            </h2>
            <p className="max-w-2xl text-white/70">{t('shHouseP')}</p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-2 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center gap-2 font-extrabold">
                Hub One{' '}
                <span className="rounded-full bg-[#fef3c7] px-2 py-0.5 text-[11px] font-bold text-[#92400e]">
                  {t('hmHubSoon')}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-white/70">{t('hmHubTeaser')}</p>
              <Link
                href={ROUTES.register}
                data-funnel-shelf="house"
                data-funnel-target="hub"
                className="inline-flex items-center gap-2 pt-1 font-semibold text-[#fbbf24] hover:text-[#fde68a]"
              >
                {t('hmHubJoin')} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            {(
              [
                ['History of Aviation', 'hmDoorHistSub', ROUTES.publicHistory, 'history'],
                ['Aviation News', 'hmDoorNewsSub', ROUTES.publicNews, 'news'],
                ['Investigation Cases', 'hmDoorCasesSub', ROUTES.publicCases, 'cases'],
                ['Reference Library', 'hmDoorLibSub', ROUTES.library, 'library'],
              ] as [string, DictKey, string, string][]
            ).map(([name, subKey, href, target]) => (
              <Link
                key={target}
                href={href}
                data-funnel-shelf="house"
                data-funnel-target={target}
                className="group space-y-2 rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-[#f59e0b]/60"
              >
                <div className="font-extrabold group-hover:text-[#fbbf24]">{name}</div>
                <p className="text-sm leading-relaxed text-white/70">{t(subKey)}</p>
              </Link>
            ))}
            <Link
              href={ROUTES.handbook}
              data-funnel-shelf="house"
              data-funnel-target="handbook"
              className="group space-y-2 rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-[#f59e0b]/60"
            >
              <div className="font-extrabold group-hover:text-[#fbbf24]">{t('pbBandTitle')}</div>
              <p className="text-sm leading-relaxed text-white/70">{t('pbBandBody')}</p>
              <span className="inline-flex items-center gap-2 pt-1 font-semibold text-[#fbbf24]">
                {t('shHandbookCta')} <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
            <Link
              href={ROUTES.ranking}
              data-funnel-shelf="house"
              data-funnel-target="ranking"
              className="group space-y-2 rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-[#f59e0b]/60"
            >
              <div className="font-extrabold group-hover:text-[#fbbf24]">{t('shRankT')}</div>
              <p className="text-sm leading-relaxed text-white/70">{t('shRankP')}</p>
            </Link>
          </div>
        </section>

        {/* A REVISTA mora na zona A Casa (reorganização
            20/dez/2026): a secção completa desce para depois da
            faixa da Casa — continua pública e a 1 clique, mas
            já não compete com a loja na primeira tela. */}

        {/* ============ A REVISTA — portal editorial público ========
            Charles, 19/dez/2026: a landing vende licenças primeiro,
            mas o portal de notícias tem de ter porta visível — últimas
            manchetes reais + History e Cases públicos, sem conta. */}
        <section id="magazine" className="scroll-mt-24 space-y-6">
          <SectionTitle eyebrow={t('mgEyebrow')} title={t('mgTitle')} sub={t('mgSub')} />
          {headlines.length > 0 && (
            <div className="grid gap-3 md:grid-cols-3">
              {headlines.map((h) => (
                <Link
                  key={h.href}
                  href={h.href}
                  data-funnel-shelf="magazine"
                  data-funnel-target="headline"
                  className="group space-y-2 rounded-2xl border border-[#d7dee8] bg-white p-5 transition hover:border-[#f59e0b]"
                >
                  <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#d97706]">
                    {h.category} · {h.date}
                  </div>
                  <div className="font-bold leading-snug text-[#0d213f] group-hover:text-[#b45309]">
                    {h.title}
                  </div>
                </Link>
              ))}
            </div>
          )}
          <div className="flex flex-wrap gap-3">
            <Button asChild className="rounded-full bg-[#f59e0b] text-[#0b1e3a] hover:bg-[#fbbf24]">
              <Link href={ROUTES.aviationHome} data-funnel-shelf="magazine" data-funnel-target="magazine-home" className="flex items-center gap-2">
                {t('mgOpen')} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full border-[#0b1e3a] text-[#0b1e3a] hover:bg-[#0b1e3a] hover:text-white">
              <Link href={ROUTES.publicNews} data-funnel-shelf="magazine" data-funnel-target="news">
                {t('mgAllNews')}
              </Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full border-[#0b1e3a] text-[#0b1e3a] hover:bg-[#0b1e3a] hover:text-white">
              <Link href={ROUTES.publicHistory} data-funnel-shelf="magazine" data-funnel-target="history">
                {t('mgHistory')}
              </Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full border-[#0b1e3a] text-[#0b1e3a] hover:bg-[#0b1e3a] hover:text-white">
              <Link href={ROUTES.publicCases} data-funnel-shelf="magazine" data-funnel-target="cases">
                {t('mgCases')}
              </Link>
            </Button>
          </div>
        </section>

        {/* Final CTA */}
        <section className="text-center space-y-4 py-4">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#0d213f]">
            {t('hmCtaTitleA')} <span className="text-[#d97706]">{t('hmCtaTitleB')}</span>
          </h2>
          <p className="text-[#64748b]">
            {t('hmCtaBody')}
          </p>
          <Button asChild size="lg" className="rounded-full bg-[#f59e0b] text-[#111827] hover:bg-[#fbbf24] max-sm:h-auto max-sm:max-w-full max-sm:shrink max-sm:whitespace-normal max-sm:py-3">
            <Link href={ROUTES.register} className="flex items-center gap-2 max-sm:justify-center">
              {t('hmStart')} <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </Button>
        </section>
      </main>

      {/* Footer — o chrome partilhado (Fase 1: colunas das
          prateleiras + linha institucional). */}
      <SiteFooter />
    </div>
  );
}
