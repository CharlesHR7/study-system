import Link from 'next/link';
import { redirect } from 'next/navigation';

import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import { getHubUser } from '@/lib/hub/server';
import { getUserSpaces, type UserSpace } from '@/lib/spacesServer';
import { SpaceCard } from '@/components/student-home/SpaceBits';

export const dynamic = 'force-dynamic';

/**
 * MY HANGAR — rota real /app/my-hangar (Etapa 2 do redesign,
 * 16/dez/2026; mock auditoria/mock-limpeza-2026-12-16/my-hangar.html;
 * veredicto §10). O índice dos espaços de aprendizagem do aluno, em
 * três estados com peso visual distinto: Active (pleno) · Expired
 * (discreto, histórico conservado, renovação) · Available to explore
 * (secundário). Os espaços derivam da read-model lib/spacesServer
 * (acesso efectivo + actividade) — nunca de recibos; um bundle
 * explode nos espaços dos membros. Ferramentas NÃO são espaços: o
 * Logbook vive em Career & Professional Tools (nota de fecho).
 */

function Section({
  titleKey,
  descKey,
  children,
}: {
  titleKey: 'mhActiveT' | 'mhExpiredT' | 'mhAvailableT';
  descKey: 'mhActiveD' | 'mhExpiredD' | 'mhAvailableD';
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <div>
        <div className="eyebrow">
          <T k={titleKey} />
        </div>
        <p className="mt-1 text-sm text-[#64748b]">
          <T k={descKey} />
        </p>
      </div>
      {children}
    </section>
  );
}

function SharedBaseNote({ space, all }: { space: UserSpace; all: UserSpace[] }) {
  if (!space.def.sharedBaseId) return null;
  const base = all.find((s) => s.def.id === space.def.sharedBaseId);
  if (!base) return null;
  return (
    <p className="mt-2 text-xs text-[#64748b]">
      <T k="mhSharedBasePre" />{' '}
      <Link href={base.def.home} className="font-bold text-[#92400e] hover:underline">
        {base.def.name}
      </Link>
    </p>
  );
}

export default async function MyHangarPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);
  const model = await getUserSpaces({ id: user.id, email: user.email });

  // Available agrupado por família/curso: os próprios defs em estado
  // available, com o cartão secundário a apontar para /pricing ou a
  // casa da família.
  return (
    <div className="py-2">
      <div className="space-y-8">
        <section className="rounded-[24px] bg-[#0b1e3a] p-6 text-white shadow-[0_8px_28px_rgba(13,33,63,0.12)] md:p-8">
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">Hangar 101</div>
          <h1 className="mt-2 font-display text-3xl font-black tracking-tight">
            <T k="stMyHangarT" />
          </h1>
          <div className="mt-2 text-base font-semibold text-slate-100">
            <T k="mhSub" />
          </div>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-300">
            <T k="mhIntro" />
          </p>
        </section>

        <Section titleKey="mhActiveT" descKey="mhActiveD">
          {model.activeOrdered.length === 0 ? (
            <div className="rounded-[20px] border border-dashed border-[#d7dee8] bg-[#f7f8fa] p-5 text-sm leading-relaxed text-[#64748b]">
              <T k="mhNoActive" />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {model.activeOrdered.map((s) => (
                <div key={s.def.id}>
                  <SpaceCard space={s} />
                  <SharedBaseNote space={s} all={model.spaces} />
                </div>
              ))}
            </div>
          )}
        </Section>

        {model.expired.length > 0 && (
          <Section titleKey="mhExpiredT" descKey="mhExpiredD">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {model.expired.map((s) => (
                <div key={s.def.id}>
                  <SpaceCard space={s} quiet />
                  <SharedBaseNote space={s} all={model.spaces} />
                </div>
              ))}
            </div>
          </Section>
        )}

        {model.available.length > 0 && (
          <Section titleKey="mhAvailableT" descKey="mhAvailableD">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {model.available.map((s) => (
                <SpaceCard key={s.def.id} space={s} quiet />
              ))}
            </div>
          </Section>
        )}

        <p className="border-t border-[#d7dee8] pt-4 text-sm leading-relaxed text-[#64748b]">
          <T k="mhToolsNote" />
        </p>
      </div>
    </div>
  );
}
