import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import { getFamily } from '@/lib/families';
import { getHubUser } from '@/lib/hub/server';
import { getHouseEntries } from '@/lib/houseCatalogServer';
import { HouseCatalog } from '@/components/student-home/HouseBits';

export const dynamic = 'force-dynamic';

/**
 * EASA One — página da CASA (hierarquia do dono, 21/dez/2026):
 * CASA → LICENÇA → MATÉRIA → MÓDULOS. A casa apresenta as suas
 * quatro trilhas como cartões visuais com enquadramento de posse
 * ("As suas licenças") e estado real por cartão — substitui a antiga
 * grelha de trilhas da portaria. Cabeçalho, cartão de estado da
 * família (live/building), Readiness Check e nota obrigatória
 * mantêm-se.
 */
export default async function EasaHomePage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);
  const entries = await getHouseEntries({ id: user.id, email: user.email }, 'easa');
  const familyLive = getFamily('easa').status === 'live';

  return (
    <div className="space-y-6">
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.appHome}>
            <ArrowLeft className="h-4 w-4" /> Back to the Lobby
          </Link>
        </Button>
      </div>

      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[20px] border border-[#d7dee8] bg-white shadow-sm">
          <Image src="/emblems/easa.png" alt="EASA One" width={64} height={64} priority />
        </div>
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
            <span>
              <T k="easaFamBadge" />
            </span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
            <T k="easaFamTitle" />
          </h1>

          <p className="text-sm text-[#334155] max-w-2xl">
            <T k="easaFamIntro" />
          </p>
        </div>
      </div>

      {/* Em construção ('coming') ou Aberto ('live', flip 12/dez/2026) */}
      <Card className="relative overflow-hidden rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-base text-[#0d213f]">
            <T k={familyLive ? 'easaOpenTitle' : 'easaBuildingTitle'} />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-[#334155]">
            <T k={familyLive ? 'easaOpenBody' : 'easaBuildingBody'} />
          </p>
        </CardContent>
      </Card>

      {/* As quatro trilhas — catálogo da casa com estados */}
      <HouseCatalog titleKey="hsYourLicences" entries={entries} />

      {/* Exam Readiness Check: diagnóstico cronometrado de 20 questões
          sobre os módulos abertos, corte real Part-66 de 75%. */}
      <section>
        <Link href="/app/easa/readiness" className="card-link-focus block transition hover:-translate-y-0.5">
          <Card className="rounded-[30px] border-[#f59e0b]/50 bg-amber-50 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-base text-[#0d213f]">
                <span>
                  <T k="rcTitle" />
                </span>
                <ArrowRight className="h-4 w-4 text-[#92400e]" />
              </CardTitle>
              <CardDescription className="text-sm text-[#334155]">
                <T k="rcIntro" />
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </section>

      {/* Nota obrigatória: preparação; quem licencia é a autoridade. */}
      <section>
        <Card className="relative overflow-hidden rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md">
          <CardHeader>
            <CardTitle className="text-base text-[#0d213f]">
              <T k="easaNoteTitle" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-[#334155]">
              <T k="easaNoteBody" />
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
