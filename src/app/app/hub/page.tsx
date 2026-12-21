import Image from 'next/image';
import { redirect } from 'next/navigation';

import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import { getHubUser } from '@/lib/hub/server';
import { getHouseEntries } from '@/lib/houseCatalogServer';
import { HouseCatalog } from '@/components/student-home/HouseBits';

export const dynamic = 'force-dynamic';

/**
 * AME One — página da CASA (hierarquia do dono, 21/dez/2026):
 * CASA → LICENÇA → MATÉRIA → MÓDULOS. A casa apresenta as suas
 * licenças (M, E, S, Balloons, REGS) como cartões visuais com
 * enquadramento de posse ("As suas licenças") e estado real por
 * cartão, da mesma read-model das páginas de espaço/módulo.
 *
 * Adenda 2 do QA (21/dez/2026): o StudyChooser antigo SAIU daqui —
 * repetia os mesmos destinos da grelha com selos próprios (a
 * mentira original do P0-C: "Desbloqueado" em tudo) e contradizia
 * a grelha na mesma página. Um controlo por destino: a grelha é a
 * porta da casa. Funções que só o escolhedor tinha e NÃO estão na
 * grelha (registadas no relatório desta frente): o consumo do
 * ?find= ("Find a Question by ID" — sem links de entrada no código
 * actual), o cartão de dicas do dia da prova e o redireccionamento
 * legado de #plans para Minha Conta.
 *
 * O botão de voltar é o da concha (layout desta rota, localizado) —
 * a página NÃO rende um segundo "Back to the Lobby" (duplicação e
 * inglês fixo apanhados na mesma captura).
 */
export default async function AmeHousePage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);
  const entries = await getHouseEntries({ id: user.id, email: user.email }, 'ame');

  return (
    <div className="space-y-8">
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
            <T k="hsAmeIntro" />
          </p>
        </div>
      </div>

      {/* As licenças da casa — catálogo com estados */}
      <HouseCatalog titleKey="hsYourLicences" entries={entries} />
    </div>
  );
}
