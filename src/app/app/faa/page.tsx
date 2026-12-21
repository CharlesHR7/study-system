import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, FileText } from 'lucide-react';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import { getHubUser } from '@/lib/hub/server';
import { getHouseEntries } from '@/lib/houseCatalogServer';
import { HouseCatalog } from '@/components/student-home/HouseBits';

export const dynamic = 'force-dynamic';

/**
 * FAA One — página da CASA (hierarquia do dono, 21/dez/2026):
 * CASA → LICENÇA → MATÉRIA → MÓDULOS. A casa apresenta as suas três
 * provas como cartões visuais com enquadramento de posse ("Os seus
 * exames") e estado real por cartão (liberado abre, com progresso;
 * bloqueado mostra o selo + Desbloquear para /pricing) — substitui a
 * antiga portaria de ModuleShortcutCards. O cabeçalho e a nota
 * obrigatória da família mantêm-se verbatim.
 */
export default async function FaaHomePage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);
  const entries = await getHouseEntries({ id: user.id, email: user.email }, 'faa');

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
          <Image src="/emblems/faa.png" alt="FAA One" width={64} height={64} priority />
        </div>
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
            <span>FAA One — United States (FAA)</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">FAA One — Home</h1>

          <p className="text-sm text-[#334155] max-w-2xl">
            Preparation for the FAA Mechanic (A&amp;P) written exams, structured by the Mechanic ACS
            (FAA-S-ACS-1): three exams — General, Airframe and Powerplant — 1,500 questions, each
            explained with its official source.
          </p>
        </div>
      </div>

      {/* As três provas — catálogo da casa com estados */}
      <HouseCatalog titleKey="hsYourExams" entries={entries} />

      {/* Nota obrigatória (DESIGN): o app prepara pras escritas; a FAA
          concede o certificado. */}
      <section>
        <Card className="relative overflow-hidden rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md">
          <div className="relative">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2 text-[#0d213f]">
                <span className="h-8 w-8 rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] flex items-center justify-center">
                  <FileText className="h-4 w-4 text-[#0d213f]" />
                </span>
                <T k="snTitle" />
              </CardTitle>
              <CardDescription className="text-xs text-[#334155]">
                <T k="faaNoteDesc" />
              </CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-[#334155] space-y-2">
              <p>
                <T k="faaNoteScope" />
              </p>
              <p>
                <T k="faaNoteExam" />
              </p>
              <p>
                <T k="faaNoteGrants" />
              </p>
              <p>
                <Link
                  href={ROUTES.becomeAp}
                  className="font-semibold text-[#0d213f] underline decoration-[#d7dee8] underline-offset-2 hover:decoration-[#0d213f]"
                >
                  <T k="faaNoteGuide" />
                </Link>
              </p>
            </CardContent>
          </div>
        </Card>
      </section>
    </div>
  );
}
