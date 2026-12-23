'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  LifeBuoy,
  ArrowLeft,
  Mail,
  Bug,
  HelpCircle,
  Send,
  CheckCircle2,
} from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang, type DictKey } from '@/lib/i18n';
import { useSessionBack } from '@/lib/useSessionBackHref';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';

const MODULES: { value: string; labelKey: DictKey }[] = [
  { value: 'General', labelKey: 'hpModGeneral' },
  { value: 'FAA One', labelKey: 'hpModFaa' },
  { value: 'ANAC One', labelKey: 'hpModAnac' },
  { value: 'FAM One', labelKey: 'hpModFam' },
  { value: 'Hub One', labelKey: 'hpModHub' },
  { value: 'Course — Study Sheets', labelKey: 'hpModCompass' },
  { value: 'Study / Practice / Test', labelKey: 'hpModModes' },
  { value: 'CARs / REGS', labelKey: 'hpModRegs' },
  { value: 'Standard Practices', labelKey: 'hpModStd' },
  { value: 'Airframe', labelKey: 'hpModAirframe' },
  { value: 'Powerplant', labelKey: 'hpModPowerplant' },
  { value: 'Avionics (E)', labelKey: 'hpModAvionics' },
  { value: 'Structures (S)', labelKey: 'hpModStructures' },
  { value: 'Balloons (B)', labelKey: 'hpModBalloons' },
  { value: 'Logbook', labelKey: 'hpModLogbook' },
  { value: 'Billing / Credits', labelKey: 'hpModBilling' },
];

const CASE_CATEGORIES: { value: string; labelKey: DictKey }[] = [
  { value: 'suporte', labelKey: 'scCatSuporte' },
  { value: 'pagamento', labelKey: 'scCatPagamento' },
  { value: 'conteudo', labelKey: 'scCatConteudo' },
  { value: 'sugestao', labelKey: 'scCatSugestao' },
  { value: 'reclamacao', labelKey: 'scCatReclamacao' },
  { value: 'outro', labelKey: 'scCatOutro' },
];

export default function HelpPage() {
  const { t, lang } = useLang();
  const { href: backHref, toLobby } = useSessionBack();

  const [subject, setSubject] = useState('');
  const [desc, setDesc] = useState('');
  const [module, setModule] = useState('General');
  const [category, setCategory] = useState('suporte');
  const [userEmail, setUserEmail] = useState('');
  const [website, setWebsite] = useState(''); // honeypot anti-spam

  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sentRef, setSentRef] = useState('');
  const [error, setError] = useState(false);

  const canSend = useMemo(() => {
    return (
      subject.trim().length >= 3 &&
      desc.trim().length >= 10 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEmail.trim())
    );
  }, [subject, desc, userEmail]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sending || !canSend) return;

    setSending(true);
    setSent(false);
    setError(false);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'support',
          subject: subject.trim(),
          module,
          category,
          lang,
          email: userEmail.trim(),
          message: desc.trim(),
          website,
        }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || !j?.ok) throw new Error('send failed');
      setSentRef(typeof j?.ref === 'string' ? j.ref : '');
      setSent(true);
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <SiteHeader />
      <div className="page-shell flex-1 w-full">
        {/* Top bar */}
        <div className="page-topbar">
          <Button asChild variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
            <Link href={backHref}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              {toLobby ? t('libBack') : t('pgBackHome')}
            </Link>
          </Button>

          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">{t('hpTag')}</div>
        </div>

        {/* Header */}
        <div className="rounded-[24px] bg-[#0b1e3a] p-5 text-white shadow-[0_8px_28px_rgba(13,33,63,0.12)] md:p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-500 text-[#0b1e3a]">
              <LifeBuoy className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">{t('hpEyebrow')}</div>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-white md:text-3xl">
                {t('hpTitle')}
              </h1>
              <p className="text-[15px] leading-relaxed text-slate-200">
                {t('hpIntro')}
              </p>

              <div className="text-sm text-slate-200 pt-2 flex items-center gap-2">
                <Mail className="h-4 w-4 text-slate-300" />
                <span>{t('hpFormOnly')}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 items-start">
          {/* Quick FAQ */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <HelpCircle className="h-5 w-5" />
                {t('hpFaqT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('hpFaqD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] p-4">
                <div className="text-sm font-semibold text-[#0b1e3a]">
                  {t('hpFaq1T')}
                </div>
                <p className="mt-1 text-sm text-[#334155]">
                  {t('hpFaq1P')}
                </p>
              </div>

              <div className="rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] p-4">
                <div className="text-sm font-semibold text-[#0b1e3a]">
                  {t('hpFaq2T')}
                </div>
                <p className="mt-1 text-sm text-[#334155]">
                  {t('hpFaq2P')}
                </p>
              </div>

              <div className="rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] p-4">
                <div className="text-sm font-semibold text-[#0b1e3a]">
                  {t('hpFaq3T')}
                </div>
                <p className="mt-1 text-sm text-[#334155]">
                  {t('hpFaq3A')}{' '}
                  <Link
                    className="text-[#1d4ed8] underline underline-offset-4"
                    href={ROUTES.instructions}
                  >
                    {t('hpFaq3Link')}
                  </Link>
                  {t('hpFaq3B')}
                </p>
              </div>

              <div className="rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] p-4">
                <div className="text-sm font-semibold text-[#0b1e3a]">
                  {t('hpFaq4T')}
                </div>
                <p className="mt-1 text-sm text-[#334155]">
                  {t('hpFaq4P')}
                </p>
              </div>

              <div className="rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] p-4">
                <div className="text-sm font-semibold text-[#0b1e3a]">
                  {t('hpFaq5T')}
                </div>
                <p className="mt-1 text-sm text-[#334155]">
                  {t('hpFaq5P')}
                </p>
              </div>

              <div className="rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] p-4">
                <div className="text-sm font-semibold text-[#0b1e3a]">
                  {t('hpFaq6T')}
                </div>
                <p className="mt-1 text-sm text-[#334155]">
                  {t('hpFaq6P')}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Contact form */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <Bug className="h-5 w-5" />
                {t('hpFormT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('hpFormD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <form onSubmit={handleSubmit} className="space-y-3">
                {/* Honeypot anti-spam: invisível para pessoas */}
                <input
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <div className="text-xs text-[#64748b]">{t('hpSubject')}</div>
                  <Input
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={t('hpSubjectPh')}
                    className="bg-[#f7f8fa] border-[#d7dee8] text-[#0b1e3a] placeholder:text-[#94a3b8]"
                  />
                </div>

                <div className="space-y-1">
                  <div className="text-xs text-[#64748b]">{t('hpDesc')}</div>
                  <textarea
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    placeholder={t('hpDescPh')}
                    className="w-full min-h-[120px] rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] text-[#0b1e3a] placeholder:text-[#94a3b8] p-3 text-sm outline-none focus:ring-2 focus:ring-[#2563eb]/30"
                  />
                </div>

                <div className="space-y-1">
                  <div className="text-xs text-[#64748b]">{t('scCatLabel')}</div>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] text-[#0b1e3a] p-2 text-sm outline-none"
                  >
                    {CASE_CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value} className="bg-white">
                        {t(c.labelKey)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <div className="text-xs text-[#64748b]">{t('hpModule')}</div>
                    <select
                      value={module}
                      onChange={(e) => setModule(e.target.value)}
                      className="w-full rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] text-[#0b1e3a] p-2 text-sm outline-none"
                    >
                      {MODULES.map((m) => (
                        <option key={m.value} value={m.value} className="bg-white">
                          {t(m.labelKey)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs text-[#64748b]">
                      {t('hpEmail')}
                    </div>
                    <Input
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      placeholder="you@..."
                      className="bg-[#f7f8fa] border-[#d7dee8] text-[#0b1e3a] placeholder:text-[#94a3b8]"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="text-xs text-[#64748b]">
                    {t('hpNote')}
                  </div>

                  <Button type="submit" disabled={!canSend || sending} className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
                    {sending ? (
                      t('hpSending')
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        {t('hpSend')}
                      </>
                    )}
                  </Button>
                </div>

                {sent && (
                  <div className="callout-green text-sm text-[#0b1e3a] flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#334155]" />
                    <span>
                      {t('hpSent')}
                      {sentRef ? <> {t('scSentRef').replace('{ref}', sentRef)}</> : null}
                    </span>
                  </div>
                )}

                {error && (
                  <div className="text-sm text-red-600">
                    {t('hpError')}
                  </div>
                )}
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-wrap gap-2 justify-end">
          <Button asChild variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
            <Link href={ROUTES.becomeAme}>{t('pgHowToBecome')}</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
            <Link href={ROUTES.becomeAp}>{t('pgHowToBecomeAp')}</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
            <Link href={ROUTES.becomeMma}>{t('pgHowToBecomeMma')}</Link>
          </Button>
          <Button asChild className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
            <Link href={ROUTES.instructions}>{t('pgAppInstructions')}</Link>
          </Button>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
