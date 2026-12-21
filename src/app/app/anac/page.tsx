import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, FileText } from 'lucide-react';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

import ForcePtBr from '@/components/anac/ForcePtBr';
import { ROUTES } from '@/lib/routes';
import { getHubUser } from '@/lib/hub/server';
import { getHouseEntries } from '@/lib/houseCatalogServer';
import { HouseCatalog } from '@/components/student-home/HouseBits';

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

      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.appHome}>
            <ArrowLeft className="h-4 w-4" /> Voltar para o Lobby
          </Link>
        </Button>
      </div>

      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[20px] border border-[#d7dee8] bg-white shadow-sm">
          <Image src="/emblems/anac.png" alt="ANAC One" width={64} height={64} priority />
        </div>
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
            <span>ANAC One — Brasil (ANAC)</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">ANAC One — Início</h1>

          <p className="text-sm text-[#334155] max-w-2xl">
            Preparação para o exame teórico do MMA (Mecânico de Manutenção Aeronáutica, RBAC 65),
            estruturada pelas matérias do blueprint da ANAC: quatro módulos — Básico, Célula, GMP e
            Aviônicos — 1.800 questões, cada uma explicada com a fonte oficial.
          </p>
        </div>
      </div>

      {/* Os quatro módulos — catálogo da casa com estados */}
      <HouseCatalog titleKey="hsYourLicences" entries={entries} />

      {/* Como funcionam as habilitações (DESIGN do ANAC One): o Básico
          é o módulo comum, incluído em cada habilitação; CCT → CHT é a
          jornada real do MMA, contada com honestidade. */}
      <section>
        <Card className="relative overflow-hidden rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md">
          <div className="relative">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2 text-[#0d213f]">
                <span className="h-8 w-8 rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] flex items-center justify-center">
                  <FileText className="h-4 w-4 text-[#0d213f]" />
                </span>
                Como funcionam as habilitações
              </CardTitle>
              <CardDescription className="text-xs text-[#334155]">
                O caminho do MMA, do jeito que a ANAC desenha.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-[#334155] space-y-2">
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
            </CardContent>
          </div>
        </Card>
      </section>
    </div>
  );
}
