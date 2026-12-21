import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { FileText } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import { getHubUser } from '@/lib/hub/server';
import { getHouseEntries } from '@/lib/houseCatalogServer';
import { HouseCatalog } from '@/components/student-home/HouseBits';
import { SpaceBreadcrumb } from '@/components/spaces/SpaceChrome';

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
      {/* MODELO NOVO (dono, 21/dez/2026): breadcrumb + cabeçalho com
          o selo da casa, na anatomia dos espaços — o botão "Back to
          the Lobby" sai (o primeiro elo do breadcrumb é o mesmo
          destino). Textos do cabeçalho verbatim. */}
      <SpaceBreadcrumb
        crumbs={[
          { label: <T k="sbStudentHome" />, href: ROUTES.appHome },
          { label: <T k="sbMyHangar" />, href: ROUTES.myHangar },
          { label: 'FAA One' },
        ]}
      />

      {/* Header */}
      <div className="mt-3 flex items-center gap-4" data-space-header>
        <Image
          src="/emblems/faa.png"
          alt=""
          width={58}
          height={58}
          priority
          className="h-[58px] w-[58px] shrink-0 rounded-full"
          aria-hidden
        />
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0d213f] md:text-[28px]">
            FAA One — Home
          </h1>
          <p className="mt-1 text-sm text-[#64748b]">FAA One — United States (FAA)</p>
        </div>
      </div>

      <p className="text-sm text-[#334155] max-w-2xl">
        Preparation for the FAA Mechanic (A&amp;P) written exams, structured by the Mechanic ACS
        (FAA-S-ACS-1): three exams — General, Airframe and Powerplant — 1,500 questions, each
        explained with its official source.
      </p>

      {/* As três provas — catálogo da casa com estados */}
      <HouseCatalog titleKey="hsYourExams" entries={entries} />

      {/* Nota obrigatória (DESIGN): o app prepara pras escritas; a FAA
          concede o certificado. Cartão no MODELO NOVO (21/dez/2026);
          textos verbatim. */}
      <section className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
        <h3 className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-[#0d213f]">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl border border-[#d7dee8] bg-[#f7f8fa]">
            <FileText className="h-4 w-4 text-[#0d213f]" />
          </span>
          <T k="snTitle" />
        </h3>
        <p className="mt-1 text-xs text-[#64748b]">
          <T k="faaNoteDesc" />
        </p>
        <div className="mt-3 space-y-2 text-xs leading-relaxed text-[#334155]">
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
        </div>
      </section>
    </div>
  );
}
