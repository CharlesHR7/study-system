'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

import { ROUTES } from '@/lib/routes';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ForgotPasswordPage() {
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
          <CardTitle className="font-display text-[#0d213f]">Forgot your password?</CardTitle>
          <CardDescription className="text-[#64748b]">
            Password reset by email is not available on this page yet. Please
            go back to sign in.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button asChild className="btn-amber w-full">
            <Link href={ROUTES.login}>Back to sign in</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
