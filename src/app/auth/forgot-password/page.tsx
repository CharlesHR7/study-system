'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, MailCheck, Send } from 'lucide-react';
import Image from 'next/image';

import { ROUTES } from '@/lib/routes';
import { useLang } from '@/lib/i18n';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

// Recuperação de acesso (23/dez/2026): a página deixou de ser um
// beco («a redefinição ainda não está disponível») e passou a ter o
// formulário real — e-mail + idioma da interface, no mesmo padrão
// da caixa de suporte. A API responde sempre ok (anti-enumeração),
// por isso a confirmação mostrada é NEUTRA: o mesmo texto exista
// ou não a conta.
export default function ForgotPasswordPage() {
  const { t, lang } = useLang();

  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;

    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError(t('auForgotErrEmail'));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, lang }),
      });
      if (!res.ok) throw new Error('request failed');
      setSent(true);
    } catch {
      setError(t('auForgotErrGeneric'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <Card className="w-full max-w-md overflow-hidden rounded-[20px] border border-[#d7dee8] bg-white py-0 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <div className="flex items-center justify-center gap-2.5 bg-[#0b1e3a] px-6 py-4 text-white">
          <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-white/10">
            <Image src="/logo.png" alt="HANGAR 101" width={24} height={24} priority />
          </span>
          <span className="font-display text-base font-extrabold tracking-tight">AME ONE</span>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">Hangar 101</span>
        </div>
        <CardHeader>
          <CardTitle className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">{t('auForgotTitle')}</CardTitle>
          <CardDescription className="text-[#64748b]">
            {sent ? t('auForgotSentBody') : t('auForgotBody')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {sent ? (
            <div className="rounded-[20px] border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-800">
              <p className="flex items-center gap-2 font-semibold">
                <MailCheck className="h-4 w-4" />
                {t('auForgotSentTitle')}
              </p>
              <p className="mt-1">{t('auForgotSentBody')}</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-3">
              <div className="space-y-1">
                <label className="text-sm text-[#64748b]">{t('auEmail')}</label>
                <Input
                  className="border-[#d7dee8] focus-visible:border-amber-500 focus-visible:ring-amber-500/30"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <Button className="btn-amber w-full" disabled={loading}>
                <Send className="h-4 w-4 mr-2" />
                {loading ? t('auForgotSending') : t('auForgotSubmit')}
              </Button>
            </form>
          )}

          <Button asChild variant="outline" className="btn-outline-light w-full">
            <Link href={ROUTES.login}>
              <ArrowLeft className="h-4 w-4" />
              {t('auBackSignIn')}
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
