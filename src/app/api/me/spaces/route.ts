import { NextResponse } from 'next/server';

import { getSessionUser } from '@/lib/serverAuth';
import { getUserSpaces, sidebarSpaces } from '@/lib/spacesServer';

// Espaços activos do aluno para a sidebar (Etapa 2 do redesign):
// a MESMA read-model da Student Home / My Hangar (lib/spacesServer) —
// uma só fonte, nunca uma segunda derivação no cliente.
export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  try {
    const model = await getUserSpaces(user);
    return NextResponse.json({ ok: true, spaces: sidebarSpaces(model) });
  } catch {
    return NextResponse.json({ ok: true, spaces: [] });
  }
}
