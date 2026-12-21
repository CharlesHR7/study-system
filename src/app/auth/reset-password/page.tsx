'use client';

import React, { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { KeyRound, ArrowLeft } from 'lucide-react';
import Image from 'next/image';

import { ROUTES } from '@/lib/routes';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card';

function ResetPasswordForm() {
  const router = useRouter();
  const params = useSearchParams();

  const token = useMemo(() => params.get('token') || '', [params]);

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;

    if (!token) {
      setError('Missing reset token. Please request a new reset link.');
      return;
    }

    if (!password || password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    setError(null);

    const res = await fetch('/api/auth/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, newPassword: password }),
    });

    const data = await res.json().catch(() => ({}));
    setLoading(false);

    if (!res.ok) {
      setError(data?.message ?? 'Unable to reset password.');
      return;
    }

    setDone(true);
    setTimeout(() => router.push(ROUTES.login), 700);
  }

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
          <CardDescription className="text-[#64748b]">Choose a new password for your account.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {done ? (
            <div className="rounded-[20px] border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-800">
              Password updated. Redirecting to login...
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-3">
              <div className="space-y-1">
                <label className="text-sm text-[#64748b]">New password</label>
                <Input className="border-[#d7dee8] focus-visible:border-amber-500 focus-visible:ring-amber-500/30"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  placeholder="••••••••"
                />
              </div>

              <div className="space-y-1">
                <label className="text-sm text-[#64748b]">Confirm password</label>
                <Input className="border-[#d7dee8] focus-visible:border-amber-500 focus-visible:ring-amber-500/30"
                  type="password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  autoComplete="new-password"
                  placeholder="••••••••"
                />
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <Button className="w-full rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400" disabled={loading}>
                <KeyRound className="h-4 w-4 mr-2" />
                {loading ? 'Updating...' : 'Reset password'}
              </Button>
            </form>
          )}

          <Button asChild variant="outline" className="btn-outline-light w-full">
            <Link href={ROUTES.login} className="flex items-center justify-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to sign in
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
