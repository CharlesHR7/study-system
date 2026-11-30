import { NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { getServerScores } from '@/lib/progressServer';

export const runtime = 'nodejs';

// GET /api/progress/scores?agency=ame&world=m&module=airframe — o mapa
// de scores do servidor pra UM módulo, usado pelo motor de estudo na
// abertura pra mesclar com o cache local (vale o maior por questão).
// Fail-soft: tabela ausente → scores:null e o motor segue 100% local.
export async function GET(req: Request) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const agency = String(searchParams.get('agency') ?? '');
  const world = String(searchParams.get('world') ?? '');
  const moduleId = String(searchParams.get('module') ?? '');

  const scores = await getServerScores({ userId: user.id, agency, world, moduleId });
  return NextResponse.json({ ok: true, scores });
}
