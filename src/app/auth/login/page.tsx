'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';

import { ROUTES } from '@/lib/routes';
import { useLang } from '@/lib/i18n';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

function LoginPageForm() {
  const { t } = useLang();
  const searchParams = useSearchParams();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      setError(t('auErrRequired'));
      return;
    }

    setLoading(true);
    setError(null);

    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: cleanEmail, password }),
    });

    setLoading(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      if (data?.code === 'too_many_attempts') {
        setError(
          t('auErrThrottled').replace(
            '{minutes}',
            String(data?.retryAfterMinutes ?? 15),
          ),
        );
      } else {
        setError(data?.message ?? t('auErrInvalid'));
      }
      return;
    }

    // ✅ If middleware provided a "next" path, go there; otherwise go to app home.
    // Um "next" que aponte pra /auth/* seria um ciclo (o middleware devolve
    // quem tem sessão pra fora das páginas de auth) — nunca é honrado aqui.
    const next = searchParams?.get('next');
    const safeNext =
      next && next.startsWith('/') && !next.startsWith('//') && !next.startsWith('/auth')
        ? next
        : null;
    // Navegação DURA pós-login (QA logado, 21/dez/2026 — P0-B): com
    // router.push, o cache do router podia devolver o payload RSC de
    // ANTES do login (a própria página de login com o seu redirect) e
    // a página ficava parada em /auth/login?next=… sem erro nem
    // redirect, embora a sessão já existisse — o aluno concluía que
    // o login tinha falhado. window.location.assign faz o pedido
    // fresco, com o cookie novo, e o middleware decide.
    window.location.assign(safeNext || ROUTES.appHome);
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
          <CardTitle className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">{t('prSignIn')}</CardTitle>
          <CardDescription className="text-[#64748b]">{t('auSignInSub')}</CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={onSubmit} className="space-y-3">
            <div className="space-y-1">
              <label className="text-sm text-[#64748b]">{t('auEmail')}</label>
              <Input className="border-[#d7dee8] focus-visible:border-amber-500 focus-visible:ring-amber-500/30"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm text-[#64748b]">{t('auPassword')}</label>
              <Input className="border-[#d7dee8] focus-visible:border-amber-500 focus-visible:ring-amber-500/30"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="••••••••"
              />
            </div>

            {searchParams?.get('reset') === '1' && (
              <p className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
                {t('auResetDoneNotice')}
              </p>
            )}

            {searchParams?.get('reason') === 'session' && (
              <p className="rounded-xl border border-[#f59e0b] bg-[#fef3c7] px-3 py-2 text-sm text-[#92400e]">
                {t('auSessionReplaced')}
              </p>
            )}

            {error && <p className="text-sm text-red-600">{error}</p>}

            <Button className="btn-amber w-full" disabled={loading}>
              {loading ? t('auSigningIn') : t('prSignIn')}
            </Button>

            <div className="flex items-center justify-between text-sm pt-2">
              <Link
                className="font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4"
                href="/auth/forgot-password"
              >
                {t('auForgot')}
              </Link>
              <Link
                className="font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4"
                href={
                  searchParams?.get('next')
                    ? `${ROUTES.register}?next=${encodeURIComponent(searchParams.get('next') as string)}`
                    : ROUTES.register
                }
              >
                {t('prCreate')}
              </Link>
              <Button asChild variant="outline" size="sm" className="btn-outline-light">
                <Link href={ROUTES.landing}>
                  <ArrowLeft className="h-4 w-4" />
                  {t('auBackLanding')}
                </Link>
              </Button>
            </div>
          </form>

          <div className="flex items-center gap-3 pt-4">
            <span className="h-px flex-1 bg-[#d7dee8]" />
            <span className="text-xs text-[#64748b]">{t('auOr')}</span>
            <span className="h-px flex-1 bg-[#d7dee8]" />
          </div>

          <a
            href={
              searchParams?.get('next')
                ? `/api/auth/google?next=${encodeURIComponent(searchParams.get('next') as string)}`
                : '/api/auth/google'
            }
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-[#d7dee8] bg-white px-4 py-2 text-sm font-medium text-[#0b1e3a] hover:bg-[#f7f8fa]"
          >
            {t('auGoogle')}
          </a>
        </CardContent>
      </Card>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginPageForm />
    </Suspense>
  );
}
