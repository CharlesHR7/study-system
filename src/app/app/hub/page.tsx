import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/routes';
import { getHubUser } from '@/lib/hub/server';
import { getHouseEntries } from '@/lib/houseCatalogServer';
import { HouseCatalog } from '@/components/student-home/HouseBits';
import StudyChooserPage from '@/components/hub/StudyChooser';

export const dynamic = 'force-dynamic';

/**
 * AME One — página da CASA (hierarquia do dono, 21/dez/2026):
 * CASA → LICENÇA → MATÉRIA → MÓDULOS. A casa apresenta as suas
 * licenças (M, E, S, Balloons, REGS) como cartões visuais com
 * enquadramento de posse ("As suas licenças") e estado real por
 * cartão. Abaixo fica o Study Hub de sempre (o escolhedor de
 * módulos com pesquisa, extraído verbatim para
 * components/hub/StudyChooser) — ferramenta da casa, sem destinos
 * removidos.
 */
export default async function AmeHousePage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);
  const entries = await getHouseEntries({ id: user.id, email: user.email }, 'ame');

  return (
    <div className="space-y-8">
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.appHome}>
            <ArrowLeft className="h-4 w-4" /> Back to the Lobby
          </Link>
        </Button>
      </div>

      <div className="flex items-start gap-4">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[20px] border border-[#d7dee8] bg-white shadow-sm">
          <Image src="/emblems/ame.png" alt="AME One" width={64} height={64} priority />
        </div>
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
            <span>AME One — Canada (Transport Canada)</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">AME One — Home</h1>
          <p className="text-sm text-[#334155] max-w-2xl">
            Preparation for the Transport Canada AME written exams: licences M, E and S, Balloons and
            the shared REGS deck — every licence below is yours to open; locked ones stay visible.
          </p>
        </div>
      </div>

      {/* As licenças da casa — catálogo com estados */}
      <HouseCatalog titleKey="hsYourLicences" entries={entries} />

      {/* O Study Hub (escolhedor/pesquisa) de sempre, intacto. */}
      <StudyChooserPage />
    </div>
  );
}
