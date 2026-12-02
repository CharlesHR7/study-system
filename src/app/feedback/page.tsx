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
  { value: 'general', labelKey: 'pfCatGeneral' },
  { value: 'exam', labelKey: 'pfCatExam' },
  { value: 'question', labelKey: 'pfCatQuestion' },
  { value: 'idea', labelKey: 'pfCatIdea' },
];

export default function PublicFeedbackPage() {
  const { t } = useLang();
  const { href: backHref, toLobby } = useSessionBack();

  const [category, setCategory] = useState('general');
  const [exam, setExam] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot anti-spam

  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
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
          exam: exam.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
        }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || !j?.ok) throw new Error('send failed');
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
          <Button asChild variant="outline" className="btn-outline-light">
            <Link href={backHref}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              {toLobby ? t('libBack') : t('pgBackHome')}
            </Link>
          </Button>

          <div className="section-tag">{t('pfTag')}</div>
        </div>

        {/* Header */}
        <div className="page-header">
          <div className="flex items-start gap-3">
            <div className="page-header-icon">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="eyebrow">{t('pfEyebrow')}</div>
              <h1 className="page-title">{t('pfTitle')}</h1>
              <p className="page-intro">{t('pfIntro')}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 items-start">
          {/* Why feedback matters */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f]">{t('pfWhyT')}</CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('pfWhyD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>• {t('pfWhy1')}</li>
                <li>• {t('pfWhy2')}</li>
                <li>• {t('pfWhy3')}</li>
              </ul>

              <div className="inset-panel">
                <p className="text-sm text-[#334155]">{t('pfAnon')}</p>
              </div>
            </CardContent>
          </Card>

          {/* Feedback form */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f]">{t('pfFormT')}</CardTitle>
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
                    className="w-full rounded-md bg-[#f7f8fa] border border-[#d7dee8] text-[#0d213f] p-2 text-sm outline-none"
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
                    className="bg-[#f7f8fa] border-[#d7dee8] text-[#0d213f] placeholder:text-[#94a3b8]"
                  />
                </div>

                <div className="space-y-1">
                  <div className="text-xs text-[#64748b]">{t('pfEmail')}</div>
                  <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@..."
                    className="bg-[#f7f8fa] border-[#d7dee8] text-[#0d213f] placeholder:text-[#94a3b8]"
                  />
                </div>

                <div className="space-y-1">
                  <div className="text-xs text-[#64748b]">{t('pfMsg')}</div>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t('pfMsgPh')}
                    className="w-full min-h-[120px] rounded-md bg-[#f7f8fa] border border-[#d7dee8] text-[#0d213f] placeholder:text-[#94a3b8] p-3 text-sm outline-none focus:ring-2 focus:ring-[#2563eb]/30"
                  />
                </div>

                <div className="flex items-center justify-end gap-3">
                  <Button
                    type="submit"
                    disabled={!canSend || sending}
                    className="btn-amber"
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
                  <div className="callout-green text-sm text-[#0d213f] flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#334155]" />
                    {t('pfSent')}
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
        <Card className="card-std">
          <CardHeader>
            <CardTitle className="text-[#0d213f] flex items-center gap-2">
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
          <Button asChild variant="outline" className="btn-outline-light">
            <Link href={ROUTES.appHub}>{t('pgGoToStudy')}</Link>
          </Button>
          <Button asChild className="btn-amber">
            <Link href={ROUTES.instructions}>{t('pgAppInstructions')}</Link>
          </Button>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
