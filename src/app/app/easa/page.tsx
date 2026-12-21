import Image from 'next/image';
import { redirect } from 'next/navigation';

import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import { getFamily } from '@/lib/families';
import { getHubUser } from '@/lib/hub/server';
import { getHouseEntries } from '@/lib/houseCatalogServer';
import { HouseCatalog } from '@/components/student-home/HouseBits';
import { SpaceBreadcrumb } from '@/components/spaces/SpaceChrome';

export const dynamic = 'force-dynamic';

/**
 * EASA One — página da CASA (hierarquia do dono, 21/dez/2026):
 * CASA → LICENÇA → MATÉRIA → MÓDULOS. A casa apresenta as suas
 * quatro trilhas como cartões visuais com enquadramento de posse
 * ("As suas licenças") e estado real por cartão — substitui a antiga
 * grelha de trilhas da portaria. Cabeçalho, cartão de estado da
 * família (live/building) e nota obrigatória mantêm-se.
 * (O Readiness Check gratuito foi fechado pelo dono em 21/dez/2026:
 * grátis na casa é só a demo — o curso Human Factors One.)
 */
export default async function EasaHomePage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);
  const entries = await getHouseEntries({ id: user.id, email: user.email }, 'easa');
  const familyLive = getFamily('easa').status === 'live';

  return (
    <div className="space-y-6">
      {/* MODELO NOVO (dono, 21/dez/2026): breadcrumb + cabeçalho com
          o selo da casa, na anatomia dos espaços — o botão "Back to
          the Lobby" sai (o primeiro elo do breadcrumb é o mesmo
          destino). Textos verbatim. */}
      <SpaceBreadcrumb
        crumbs={[
          { label: <T k="sbStudentHome" />, href: ROUTES.appHome },
          { label: <T k="sbMyHangar" />, href: ROUTES.myHangar },
          { label: 'EASA One' },
        ]}
      />

      {/* Header */}
      <div className="mt-3 flex items-center gap-4" data-space-header>
        <Image
          src="/emblems/easa.png"
          alt=""
          width={58}
          height={58}
          priority
          className="h-[58px] w-[58px] shrink-0 rounded-full"
          aria-hidden
        />
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0d213f] md:text-[28px]">
            <T k="easaFamTitle" />
          </h1>
          <p className="mt-1 text-sm text-[#64748b]">
            <T k="easaFamBadge" />
          </p>
        </div>
      </div>

      <p className="text-sm text-[#334155] max-w-2xl">
        <T k="easaFamIntro" />
      </p>

      {/* Em construção ('coming') ou Aberto ('live', flip 12/dez/2026) —
          cartão no MODELO NOVO (21/dez/2026); textos verbatim. */}
      <section className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
        <h3 className="font-display text-base font-extrabold tracking-tight text-[#0d213f]">
          <T k={familyLive ? 'easaOpenTitle' : 'easaBuildingTitle'} />
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#334155]">
          <T k={familyLive ? 'easaOpenBody' : 'easaBuildingBody'} />
        </p>
      </section>

      {/* As quatro trilhas — catálogo da casa com estados */}
      <HouseCatalog titleKey="hsYourLicences" entries={entries} />

      {/* Nota obrigatória: preparação; quem licencia é a autoridade. */}
      <section className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
        <h3 className="font-display text-base font-extrabold tracking-tight text-[#0d213f]">
          <T k="easaNoteTitle" />
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#334155]">
          <T k="easaNoteBody" />
        </p>
      </section>
    </div>
  );
}
