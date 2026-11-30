import { NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { getProgressSummary } from '@/lib/progressServer';

export const runtime = 'nodejs';

// GET /api/progress — o resumo do progresso do PRÓPRIO aluno pra
// página "Meu progresso" (agência → licença → matéria + histórico
// datado de sessões). Só o dono da conta vê o dele: o userId vem da
// sessão, nunca de parâmetro. Fail-soft: sem as tabelas
// StudyScore/StudySession em produção, available:false e a página
// mostra o progresso local do aparelho, como era antes.
export async function GET() {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const summary = await getProgressSummary(user.id);
  if (!summary) return NextResponse.json({ ok: true, available: false, agencies: [] });
  return NextResponse.json({ ok: true, available: true, agencies: summary.agencies });
}
