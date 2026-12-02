'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';

import { ROUTES } from '@/lib/routes';
import { useLang } from '@/lib/i18n';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ForgotPasswordPage() {
  const { t } = useLang();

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
          <CardTitle className="font-display text-[#0d213f]">{t('auForgotTitle')}</CardTitle>
          <CardDescription className="text-[#64748b]">
            {t('auForgotBody')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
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
