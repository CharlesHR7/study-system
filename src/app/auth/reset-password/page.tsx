'use client';

import React, { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { KeyRound, ArrowLeft, Link2Off } from 'lucide-react';
import Image from 'next/image';

import { ROUTES } from '@/lib/routes';
import { useLang } from '@/lib/i18n';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

// Página de redefinição (23/dez/2026): localizada nas 4 línguas
// (antes era hardcoded em inglês) e com estados claros — token em
// falta e link inválido/expirado/usado mostram o estado e a acção
// «pedir um novo link», sem revelar se a conta existe. O idioma da
// interface segue no POST: é ele que escolhe a língua do e-mail de
// confirmação «a tua palavra-passe foi alterada».
function ResetPasswordForm() {
  const { t, lang } = useLang();
  const router = useRouter();
  const params = useSearchParams();

  const token = useMemo(() => params.get('token') || '', [params]);

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [invalidLink, setInvalidLink] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;

    if (!password || password.length < 8) {
      setError(t('auResetErrShort'));
      return;
    }

    if (password !== confirm) {
      setError(t('auResetErrMatch'));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, newPassword: password, lang }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (data?.code === 'INVALID_OR_EXPIRED') {
          setInvalidLink(true);
        } else if (data?.message === 'Password must be at least 8 characters.') {
          setError(t('auResetErrShort'));
        } else {
          setError(t('auResetErrGeneric'));
        }
        return;
      }

      setDone(true);
      setTimeout(() => router.push(`${ROUTES.login}?reset=1`), 900);
    } catch {
      setError(t('auResetErrGeneric'));
    } finally {
      setLoading(false);
    }
  }

  const linkProblem = !token || invalidLink;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md overflow-hidden rounded-[20px] border border-[#d7dee8] bg-white py-0 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <div className="flex items-center justify-center gap-2.5 bg-[#0b1e3a] px-6 py-4 text-white">
          <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-white/10">
            <Image src="/logo.png" alt="HANGAR 101" width={24} height={24} priority />
          </span>
          <span className="font-display text-base font-extrabold tracking-tight">AME ONE</span>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">Hangar 101</span>
        </div>
        <CardHeader>
          <CardTitle className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">{t('auResetTitle')}</CardTitle>
          <CardDescription className="text-[#64748b]">{t('auResetBody')}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {done ? (
            <div className="rounded-[20px] border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-800">
              {t('auResetDone')}
            </div>
          ) : linkProblem ? (
            <div className="space-y-3">
              <div className="rounded-[20px] border border-amber-300 bg-amber-50 p-3 text-sm text-amber-800">
                <p className="flex items-center gap-2">
                  <Link2Off className="h-4 w-4 shrink-0" />
                  {!token ? t('auResetErrMissing') : t('auResetErrInvalid')}
                </p>
              </div>
              <Button asChild className="btn-amber w-full">
                <Link href={ROUTES.forgotPassword}>
                  <KeyRound className="h-4 w-4 mr-2" />
                  {t('auResetNewLink')}
                </Link>
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-3">
              <div className="space-y-1">
                <label className="text-sm text-[#64748b]">{t('auResetNew')}</label>
                <Input className="border-[#d7dee8] focus-visible:border-amber-500 focus-visible:ring-amber-500/30"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  placeholder="••••••••"
                />
              </div>

              <div className="space-y-1">
                <label className="text-sm text-[#64748b]">{t('auResetConfirm')}</label>
                <Input className="border-[#d7dee8] focus-visible:border-amber-500 focus-visible:ring-amber-500/30"
                  type="password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  autoComplete="new-password"
                  placeholder="••••••••"
                />
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <Button className="btn-amber w-full" disabled={loading}>
                <KeyRound className="h-4 w-4 mr-2" />
                {loading ? t('auResetUpdating') : t('auResetSubmit')}
              </Button>
            </form>
          )}

          <Button asChild variant="outline" className="btn-outline-light w-full">
            <Link href={ROUTES.login} className="flex items-center justify-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              {t('auBackSignIn')}
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordForm />
    </Suspense>
  );
}
