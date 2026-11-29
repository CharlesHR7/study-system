'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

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

export default function RegisterPage() {
  const router = useRouter();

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
      setError('Email and password are required.');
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
      }),
    });

    setLoading(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data?.message ?? 'Unable to create account.');
      return;
    }

    // ✅ user is logged in automatically after register
    router.push(ROUTES.appHome);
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
          <CardTitle className="font-display text-[#0d213f]">Create account</CardTitle>
          <CardDescription className="text-[#64748b]">
            Create your account to access the platform.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={onSubmit} className="space-y-3">
            <div className="space-y-1">
              <label className="text-sm text-[#64748b]">Email</label>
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
                Username <span className="opacity-60">(optional)</span>
              </label>
              <Input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                placeholder="yourname"
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm text-[#64748b]">Password</label>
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
              {loading ? 'Creating account...' : 'Create account'}
            </Button>

            <div className="flex items-center justify-between text-sm pt-2">
              <Link
                className="text-[#1d4ed8] hover:underline underline-offset-4"
                href={ROUTES.login}
              >
                Already have an account?
              </Link>

              <Link
                className="text-[#1d4ed8] hover:underline underline-offset-4"
                href={ROUTES.landing}
              >
                Back to landing
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
