'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CreditCard, ShieldCheck, RefreshCw } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { getStudentState, type StudentState } from '@/lib/entitlementsClient';
import { useLang } from '@/lib/i18n';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function MyAccountPage() {
  const { t } = useLang();
  const [ready, setReady] = useState(false);
  const [student, setStudent] = useState<StudentState | null>(null);

  async function refresh() {
    const s = await getStudentState({ force: true });
    setStudent(s);
    setReady(true);
  }

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button
          asChild
          variant="outline"
          size="sm"
          className="border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] hover:bg-[#e6ebf1]"
        >
          <Link href={ROUTES.appHome} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            {t('stBack')}
          </Link>
        </Button>

        <Button
          onClick={refresh}
          variant="outline"
          size="sm"
          className="border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] hover:bg-[#e6ebf1]"
          disabled={!ready}
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          {t('apRefresh')}
        </Button>
      </div>

      <Card className="relative overflow-hidden rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md">
        <div className="relative">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#0d213f]">
              <CreditCard className="h-5 w-5" />
              {t('myAccount')}
            </CardTitle>
            <CardDescription className="text-[#64748b]">
              {t('acSubtitle')}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Badge className="border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f]" variant="outline">
                {t('acEntitlements')} <span className="ml-1 font-semibold">{ready ? (student?.entitlements?.length ?? 0) : '…'}</span>
              </Badge>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <Card className="rounded-[26px] border-[#d7dee8] bg-[#f7f8fa]">
                <CardHeader className="pb-2">
                  <CardTitle className="text-[#0d213f] text-base">{t('acBasicName')}</CardTitle>
                  <CardDescription className="text-[#64748b]">{t('acBasicTag')}</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-[#334155] space-y-2">
                  <p>{t('acBasicDesc')}</p>
                  <p className="text-[#64748b] text-xs">{t('acBasicSoon')}</p>
                </CardContent>
              </Card>

              <Card className="rounded-[26px] border-[#d7dee8] bg-[#f7f8fa]">
                <CardHeader className="pb-2">
                  <CardTitle className="text-[#0d213f] text-base">{t('acStandardName')}</CardTitle>
                  <CardDescription className="text-[#64748b]">{t('acStandardTag')}</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-[#334155] space-y-2">
                  <p>{t('acStandardDesc')}</p>
                  <p className="text-[#64748b] text-xs">{t('acStandardSoon')}</p>
                </CardContent>
              </Card>

              <Card className="rounded-[26px] border-[#d7dee8] bg-[#f7f8fa]">
                <CardHeader className="pb-2">
                  <CardTitle className="text-[#0d213f] text-base">{t('acPremiumName')}</CardTitle>
                  <CardDescription className="text-[#64748b]">{t('acPremiumTag')}</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-[#334155] space-y-2">
                  <p>{t('acPremiumDesc')}</p>
                  <p className="text-[#64748b] text-xs">{t('acPremiumSoon')}</p>
                </CardContent>
              </Card>
            </div>

            <div className="rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] p-4">
              <div className="flex items-center gap-2 text-[#0d213f] font-medium">
                <ShieldCheck className="h-4 w-4" />
                {t('acRoadmapTitle')}
              </div>
              <ul className="mt-2 text-sm text-[#64748b] list-disc pl-5 space-y-1">
                <li>{t('acRoadmap1')}</li>
                <li>{t('acRoadmap2')}</li>
                <li>{t('acRoadmap3')}</li>
                <li>{t('acRoadmap4')}</li>
              </ul>
            </div>

          </CardContent>
        </div>
      </Card>
    </div>
  );
}
