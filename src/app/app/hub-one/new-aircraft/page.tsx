import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { getHubUser } from '@/lib/hub/server';
import { T } from '@/lib/i18n';
import HubDisclaimer from '@/components/hub/HubDisclaimer';
import { ROUTES } from '@/lib/routes';

import { NewAircraftForm } from '@/components/hub/AircraftSpace';
import { Card, CardContent } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

export default async function HubNewAircraftPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <Link href="/app/hub-one" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">
            <ArrowLeft className="h-4 w-4" /> <T k="hbBackToHubOne" />
          </Link>
        <h1 className="font-display text-3xl font-black tracking-tight text-[#0b1e3a]">
          <T k="hbOpenAircraft" />
        </h1>
        <p className="text-sm text-[#334155]">
          <T k="hbNewAircraftIntro" />
        </p>
      </div>

      <HubDisclaimer />

      <Card className="rounded-[20px] border-[#d7dee8] bg-[#f7f8fa] shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <CardContent className="pt-6">
          <NewAircraftForm />
        </CardContent>
      </Card>
    </div>
  );
}
