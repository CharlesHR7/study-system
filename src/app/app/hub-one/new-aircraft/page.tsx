import Link from 'next/link';
import { Button } from '@/components/ui/button';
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
        <Button asChild variant="outline" size="sm" className="btn-outline-light">
          <Link href="/app/hub-one">
            <ArrowLeft className="h-4 w-4" /> <T k="hbBackToHubOne" />
          </Link>
        </Button>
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
