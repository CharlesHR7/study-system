import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { FileText } from 'lucide-react';

import ForcePtBr from '@/components/anac/ForcePtBr';
import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import { getHubUser } from '@/lib/hub/server';
import { getHouseEntries } from '@/lib/houseCatalogServer';
import { HouseCatalog } from '@/components/student-home/HouseBits';
import { SpaceBreadcrumb } from '@/components/spaces/SpaceChrome';

export const dynamic = 'force-dynamic';

/**
 * ANAC One — página da CASA (hierarquia do dono, 21/dez/2026):
 * CASA → LICENÇA → MATÉRIA → MÓDULOS. A casa apresenta os seus
 * quatro módulos como cartões visuais com enquadramento de posse
 * ("As suas licenças") e estado real por cartão — substitui a antiga
 * portaria de ModuleShortcutCards. Área toda em PT-BR (ForcePtBr);
 * cabeçalho e nota das habilitações mantêm-se verbatim.
 */
export default async function AnacHomePage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);
  const entries = await getHouseEntries({ id: user.id, email: user.email }, 'anac');

  return (
    <div className="space-y-6">
      <ForcePtBr />

      {/* MODELO NOVO (dono, 21/dez/2026): breadcrumb + cabeçalho com
          o selo da casa, na anatomia dos espaços — o botão "Voltar
          para o Lobby" sai (o primeiro elo do breadcrumb é o mesmo
          destino). Textos do cabeçalho verbatim. */}
      <SpaceBreadcrumb
        crumbs={[
          { label: <T k="sbStudentHome" />, href: ROUTES.appHome },
          { label: <T k="sbMyHangar" />, href: ROUTES.myHangar },
          { label: 'ANAC One' },
        ]}
      />

      {/* Header */}
      <div className="mt-3 flex items-center gap-4" data-space-header>
        <Image
          src="/emblems/anac.png"
          alt=""
          width={58}
          height={58}
          priority
          className="h-[58px] w-[58px] shrink-0 rounded-full"
          aria-hidden
        />
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0d213f] md:text-[28px]">
            ANAC One — Início
          </h1>
          <p className="mt-1 text-sm text-[#64748b]">ANAC One — Brasil (ANAC)</p>
        </div>
      </div>

      <p className="text-sm text-[#334155] max-w-2xl">
        Preparação para o exame teórico do MMA (Mecânico de Manutenção Aeronáutica, RBAC 65),
        estruturada pelas matérias do blueprint da ANAC: quatro módulos — Básico, Célula, GMP e
        Aviônicos — 1.800 questões, cada uma explicada com a fonte oficial.
      </p>

      {/* Os quatro módulos — catálogo da casa com estados */}
      <HouseCatalog titleKey="hsYourLicences" entries={entries} />

      {/* Como funcionam as habilitações (DESIGN do ANAC One): o Básico
          é o módulo comum, incluído em cada habilitação; CCT → CHT é a
          jornada real do MMA, contada com honestidade. Cartão no
          MODELO NOVO (21/dez/2026); textos verbatim. */}
      <section className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
        <h3 className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-[#0d213f]">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl border border-[#d7dee8] bg-[#f7f8fa]">
            <FileText className="h-4 w-4 text-[#0d213f]" />
          </span>
          Como funcionam as habilitações
        </h3>
        <p className="mt-1 text-xs text-[#64748b]">
          O caminho do MMA, do jeito que a ANAC desenha.
        </p>
        <div className="mt-3 space-y-2 text-xs leading-relaxed text-[#334155]">
              <p>
                O <strong>Básico</strong> é o módulo comum do RBAC 65, pré-requisito das três
                habilitações — por isso ele está <strong>incluído em cada passe de habilitação</strong>{' '}
                (CEL, GMP e AVI) e também pode ser estudado sozinho.
              </p>
              <p>
                Este app é um suplemento — não substitui as referências oficiais da ANAC. Estude sempre
                o material oficial para aprofundar.
              </p>
              <p>
                Aprovado no exame teórico da habilitação, o aluno recebe o <strong>CCT</strong> e
                trabalha sob supervisão. A <strong>CHT</strong> (habilitação plena) vem depois, com a
                experiência prática comprovada e o exame prático. Este app prepara para o exame teórico
                e ajuda a organizar o estudo — <strong>CCT e CHT são emitidos pela ANAC</strong>, nunca
                pelo app.
              </p>
              <p>
                O exame teórico é por módulo, em cadernos de 20 questões por matéria, com aprovação a
                partir de nota 7 (70%). Os simulados aqui espelham o caderno: 20 questões, 70% para
                passar, 1 minuto por questão.
              </p>
              <p>
                <Link
                  href={ROUTES.becomeMma}
                  className="font-semibold text-[#0d213f] underline decoration-[#d7dee8] underline-offset-2 hover:decoration-[#0d213f]"
                >
                  Como se tornar um MMA — o guia completo →
                </Link>
              </p>
        </div>
      </section>
    </div>
  );
}
