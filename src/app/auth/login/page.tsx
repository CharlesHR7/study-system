'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';

import { ROUTES } from '@/lib/routes';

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
  const router = useRouter();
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
      setError('Email and password are required.');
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
      setError(data?.message ?? 'Invalid credentials.');
      return;
    }

    // ✅ If middleware provided a "next" path, go there; otherwise go to app home
    const next = searchParams?.get('next');
    router.push(next || ROUTES.appHome);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="mb-5 flex flex-col items-center gap-2 text-center">
        <div className="h-12 w-12 rounded-2xl bg-[#0b1e3a] flex items-center justify-center overflow-hidden">
          <Image src="/home/logo.svg" alt="AME ONE" width={30} height={30} priority />
        </div>
        <div className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">
          AME ONE
        </div>
        <div className="eyebrow">Hangar 101</div>
      </div>

      <Card className="card-std w-full max-w-md">
        <CardHeader>
          <CardTitle className="font-display text-[#0d213f]">Sign in</CardTitle>
          <CardDescription className="text-[#64748b]">Sign in to access the app.</CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={onSubmit} className="space-y-3">
            <div className="space-y-1">
              <label className="text-sm text-[#64748b]">Email</label>
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm text-[#64748b]">Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="••••••••"
              />
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <Button className="btn-amber w-full" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in'}
            </Button>

            <div className="flex items-center justify-between text-sm pt-2">
              <Link
                className="text-[#1d4ed8] hover:underline underline-offset-4"
                href="/auth/forgot-password"
              >
                Forgot password
              </Link>
              <Link
                className="text-[#1d4ed8] hover:underline underline-offset-4"
                href={ROUTES.register}
              >
                Create account
              </Link>
            </div>
          </form>

          <div className="flex items-center gap-3 pt-4">
            <span className="h-px flex-1 bg-[#d7dee8]" />
            <span className="text-xs text-[#64748b]">or</span>
            <span className="h-px flex-1 bg-[#d7dee8]" />
          </div>

          <a
            href="/api/auth/google"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-[#d7dee8] bg-white px-4 py-2 text-sm font-medium text-[#0d213f] hover:bg-[#f7f8fa]"
          >
            Continue with Google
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
