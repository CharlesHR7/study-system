'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';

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

function RegisterPageForm() {
  const { t } = useLang();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Destino pós-conta (30/nov/2026): quem veio de um botão Buy cai de
  // volta na revisão de compra (/app/checkout?product=…&plan=…) depois
  // de criar a conta — o `next` que o middleware pôs no login atravessa
  // o registro. Só caminhos internos (começa com '/', sem '//').
  const nextParam = searchParams?.get('next');
  const next =
    nextParam && nextParam.startsWith('/') && !nextParam.startsWith('//')
      ? nextParam
      : null;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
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
    // Nome completo obrigatório (16/dez/2026): alimenta User.fullName,
    // o nome impresso nos certificados de conclusão.
    const cleanFullName = fullName.trim();
    if (!cleanFullName) {
      setError(t('auErrFullName'));
      return;
    }

    setLoading(true);
    setError(null);

    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: cleanEmail,
        username: username.trim() || undefined,
        password,
        fullName: cleanFullName,
        source: searchParams?.get('source') ?? undefined,
      }),
    });

    setLoading(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data?.message ?? t('auErrUnable'));
      return;
    }

    // ✅ user is logged in automatically after register
    router.push(next || ROUTES.appHome);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="mb-5 flex flex-col items-center gap-2 text-center">
        <div className="h-12 w-12 rounded-2xl bg-[#0b1e3a] flex items-center justify-center overflow-hidden">
          <Image src="/logo.png" alt="HANGAR 101" width={30} height={30} priority />
        </div>
        <div className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">
          AME ONE
        </div>
        <div className="eyebrow">Hangar 101</div>
      </div>

      <Card className="card-std w-full max-w-md">
        <CardHeader>
          <CardTitle className="font-display text-[#0d213f]">{t('prCreate')}</CardTitle>
          <CardDescription className="text-[#64748b]">
            {t('auCreateSub')}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={onSubmit} className="space-y-3">
            <div className="space-y-1">
              <label className="text-sm text-[#64748b]">{t('auFullName')}</label>
              <Input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                autoComplete="name"
                placeholder="Jane A. Smith"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm text-[#64748b]">{t('auEmail')}</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                placeholder="you@example.com"
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm text-[#64748b]">
                {t('auUsername')} <span className="opacity-60">{t('auOptional')}</span>
              </label>
              <Input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                placeholder="yourname"
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm text-[#64748b]">{t('auPassword')}</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                placeholder="••••••••"
              />
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <Button className="btn-amber w-full" disabled={loading}>
              {loading ? t('auCreating') : t('prCreate')}
            </Button>

            <div className="flex items-center justify-between text-sm pt-2">
              <Link
                className="text-[#1d4ed8] hover:underline underline-offset-4"
                href={next ? `${ROUTES.login}?next=${encodeURIComponent(next)}` : ROUTES.login}
              >
                {t('auHaveAccount')}
              </Link>

              <Button asChild variant="outline" size="sm" className="btn-outline-light">
                <Link href={ROUTES.landing}>
                  <ArrowLeft className="h-4 w-4" />
                  {t('auBackLanding')}
                </Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterPageForm />
    </Suspense>
  );
}
