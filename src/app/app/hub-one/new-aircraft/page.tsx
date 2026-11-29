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
        <Link
          href="/app/hub-one"
          className="inline-flex items-center gap-1 text-xs font-medium text-[#64748b] hover:text-[#0d213f]"
        >
          <ArrowLeft className="h-3 w-3" /> <T k="hbAllAircraft" />
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-[#0d213f]">
          <T k="hbOpenAircraft" />
        </h1>
        <p className="text-sm text-[#334155]">
          <T k="hbNewAircraftIntro" />
        </p>
      </div>

      <HubDisclaimer />

      <Card className="rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] shadow-sm">
        <CardContent className="pt-6">
          <NewAircraftForm />
        </CardContent>
      </Card>
    </div>
  );
}
