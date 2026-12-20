import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import {
  hasMadeRankingNameChoice,
  saveRankingNameChoice,
  type RankingNameChoice,
} from '@/lib/meritServer';
import { getUserFullName, setUserFullName } from '@/lib/userNameServer';

export const runtime = 'nodejs';

// Escolha obrigatória do nome nos rankings (Charles, 19/dez/2026):
// no próximo login, quem nunca escolheu completa o perfil (nome
// completo) e decide como aparece nos quadros — ecrã rápido de um toque,
// com "agora não" que volta no próximo login. A linha em MeritVisibility regista a escolha.
//
// GET  -> { ok, required, username, fullName }
//         required=false quando já escolheu OU quando a tabela
//         ainda não existe em produção (nunca prender ninguém).
// POST { fullName, choice: 'full' | 'username' | 'hidden' }
//         grava nome + escolha; só devolve saved=true com os dois
//         gravados — o ecrã só fecha com saved=true.
export async function GET() {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const made = await hasMadeRankingNameChoice(user.id);
  const fullName = await getUserFullName(user.id);
  return NextResponse.json({
    ok: true,
    required: made === false,
    username: user.username?.trim() || user.email.split('@')[0],
    fullName: fullName ?? '',
  });
}

export async function POST(req: NextRequest) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({} as any));
  const fullName = body?.fullName ? String(body.fullName).trim() : '';
  const choice = body?.choice as RankingNameChoice;
  if (fullName.length > 120 || (choice === 'full' && fullName.length < 2)) {
    return NextResponse.json({ ok: false, error: 'fullName required', saved: false }, { status: 400 });
  }
  if (choice !== 'full' && choice !== 'username' && choice !== 'hidden') {
    return NextResponse.json({ ok: false, error: 'choice required', saved: false }, { status: 400 });
  }

  const nameSaved = fullName ? await setUserFullName(user.id, fullName) : true;
  const choiceSaved = nameSaved && (await saveRankingNameChoice(user.id, choice));
  return NextResponse.json({ ok: true, saved: choiceSaved, choice });
}
