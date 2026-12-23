'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  MessageSquare,
  ArrowLeft,
  Send,
  CheckCircle2,
  AlertTriangle,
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

const CATEGORIES: { value: string; labelKey: DictKey }[] = [
  { value: 'suporte', labelKey: 'scCatSuporte' },
  { value: 'pagamento', labelKey: 'scCatPagamento' },
  { value: 'conteudo', labelKey: 'scCatConteudo' },
  { value: 'sugestao', labelKey: 'scCatSugestao' },
  { value: 'reclamacao', labelKey: 'scCatReclamacao' },
  { value: 'outro', labelKey: 'scCatOutro' },
];

export default function PublicFeedbackPage() {
  const { t, lang } = useLang();
  const { href: backHref, toLobby } = useSessionBack();

  const [category, setCategory] = useState('outro');
  const [exam, setExam] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot anti-spam

  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sentRef, setSentRef] = useState('');
  const [error, setError] = useState(false);

  const canSend = useMemo(() => {
    if (message.trim().length < 10) return false;
    const em = email.trim();
    if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) return false;
    return true;
  }, [message, email]);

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
          kind: 'feedback',
          category,
          lang,
          exam: exam.trim(),
          email: email.trim(),
          message: message.trim(),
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

          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">{t('pfTag')}</div>
        </div>

        {/* Header */}
        <div className="rounded-[24px] bg-[#0b1e3a] p-5 text-white shadow-[0_8px_28px_rgba(13,33,63,0.12)] md:p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-500 text-[#0b1e3a]">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">{t('pfEyebrow')}</div>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-white md:text-3xl">{t('pfTitle')}</h1>
              <p className="text-[15px] leading-relaxed text-slate-200">{t('pfIntro')}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 items-start">
          {/* Why feedback matters */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a]">{t('pfWhyT')}</CardTitle>
              <CardDescription className="text-slate-300">
                {t('pfWhyD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>• {t('pfWhy1')}</li>
                <li>• {t('pfWhy2')}</li>
                <li>• {t('pfWhy3')}</li>
              </ul>

              <div className="rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] p-4">
                <p className="text-sm text-[#334155]">{t('pfAnon')}</p>
              </div>
            </CardContent>
          </Card>

          {/* Feedback form */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a]">{t('pfFormT')}</CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('pfFormD')}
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
                  <div className="text-xs text-[#64748b]">{t('pfCat')}</div>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] text-[#0b1e3a] p-2 text-sm outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value} className="bg-white">
                        {t(c.labelKey)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <div className="text-xs text-[#64748b]">{t('pfExam')}</div>
                  <Input
                    value={exam}
                    onChange={(e) => setExam(e.target.value)}
                    placeholder={t('pfExamPh')}
                    className="bg-[#f7f8fa] border-[#d7dee8] text-[#0b1e3a] placeholder:text-[#94a3b8]"
                  />
                </div>

                <div className="space-y-1">
                  <div className="text-xs text-[#64748b]">{t('pfEmail')}</div>
                  <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@..."
                    className="bg-[#f7f8fa] border-[#d7dee8] text-[#0b1e3a] placeholder:text-[#94a3b8]"
                  />
                </div>

                <div className="space-y-1">
                  <div className="text-xs text-[#64748b]">{t('pfMsg')}</div>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t('pfMsgPh')}
                    className="w-full min-h-[120px] rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] text-[#0b1e3a] placeholder:text-[#94a3b8] p-3 text-sm outline-none focus:ring-2 focus:ring-[#2563eb]/30"
                  />
                </div>

                <div className="flex items-center justify-end gap-3">
                  <Button
                    type="submit"
                    disabled={!canSend || sending}
                    className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400"
                  >
                    {sending ? (
                      t('pfSending')
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        {t('pfSend')}
                      </>
                    )}
                  </Button>
                </div>

                {sent && (
                  <div className="callout-green text-sm text-[#0b1e3a] flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#334155]" />
                    <span>
                      {t('pfSent')}
                      {sentRef ? <> {t('scSentRef').replace('{ref}', sentRef)}</> : null}
                    </span>
                  </div>
                )}

                {error && (
                  <div className="text-sm text-red-600">{t('pfError')}</div>
                )}
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Disclaimer */}
        <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardHeader>
            <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              {t('pfNoteT')}
            </CardTitle>
            <CardDescription className="text-[#64748b]">
              {t('pfNoteD')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-[#334155]">{t('pfNote')}</p>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="flex flex-wrap gap-2 justify-end">
          <Button asChild variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
            <Link href={ROUTES.appHub}>{t('pgGoToStudy')}</Link>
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
