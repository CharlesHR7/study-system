// src/app/app/easa-b3/page.tsx
import { redirect } from 'next/navigation';

import EasaSpaceHome from '@/components/spaces/EasaSpaceHome';
import { ROUTES } from '@/lib/routes';
import { getHubUser } from '@/lib/hub/server';
import { getUserSpaces } from '@/lib/spacesServer';

export const dynamic = 'force-dynamic';

/**
 * LEARNING SPACE EASA — trilha B3 (Etapa 3 do redesign,
 * 16/dez/2026; mock auditoria/mock-limpeza-2026-12-16/espaco-easa.html).
 * A antiga home da trilha torna-se o espaço na concha partilhada
 * (components/spaces/EasaSpaceHome), com o estado HONESTO de
 * progresso: EASA não tem registo no servidor — a read-model
 * devolve actividade null e a página não inventa números.
 */
export default async function EasaSpacePage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);
  const model = await getUserSpaces({ id: user.id, email: user.email });
  const space = model.spaces.find((s) => s.def.id === 'easa-b3') ?? model.spaces[0];
  return <EasaSpaceHome space={space} licenceId="easa-b3" />;
}
