import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { meritWorld } from '@/lib/merit';
import { getMeritStanding, notifyMeritBadge, recordMeritEvent } from '@/lib/meritServer';

export const runtime = 'nodejs';

// POST /api/merit/report — o motor de estudo reporta um teste fechado
// ACIMA de 90% numa licença. O servidor grava o evento de mérito com
// deduplicação por (usuário, mundo, exame): cada exame conta UMA vez,
// repetir não farma ponto. A resposta diz se o evento é NOVO e o
// efeito dele (primeira badge do mundo? posição no ranking?) — é o
// que a tela de resultado usa pro aviso na hora (addendum do Charles,
// 30/nov/2026). Evento NOVO também deixa aviso na caixa de
// notificações do aluno (notifyMeritBadge, 2/dez/2026) — duplicado
// não avisa de novo. Fail-soft: sem a tabela MeritEvent em produção,
// nada grava e a resposta é recorded:false, sem erro pro aluno.
//
// Ajuste da regra (Charles, 2/dez/2026): além do >90%, a volta tem de
// ser de DECK INTEIRO — a seleção cobrindo TODOS os assuntos/tópicos
// do módulo (body.fullDeck === true, calculado pelo motor a partir da
// seleção daquela volta). Volta parcial conta pro estudo, mas não
// vira mérito: o servidor recusa com reason 'partial_deck', então a
// régua vale mesmo se um cliente antigo/forjado reportar sem a flag.
export async function POST(req: NextRequest) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({} as any));
  const world = String(body?.world ?? '');
  const examKey = String(body?.examKey ?? '').slice(0, 80);
  const score = Math.round(Number(body?.score ?? 0));
  const fullDeck = body?.fullDeck === true;

  if (!meritWorld(world) || !examKey) {
    return NextResponse.json({ ok: false, error: 'Invalid merit report' }, { status: 400 });
  }
  // A régua é do servidor também: só acima de 90% vira mérito.
  if (!Number.isFinite(score) || score <= 90 || score > 100) {
    return NextResponse.json({ ok: true, recorded: false, reason: 'below_threshold' });
  }
  // E só com o deck inteiro selecionado (ajuste de 2/dez/2026).
  if (!fullDeck) {
    return NextResponse.json({ ok: true, recorded: false, reason: 'partial_deck' });
  }

  const before = await getMeritStanding(user.id, world);
  const recorded = await recordMeritEvent({
    userId: user.id,
    world,
    kind: 'exam',
    refKey: examKey,
    score,
  });
  if (!recorded) {
    // Duplicado (exame já contado) ou tabela pendente — sem aviso.
    return NextResponse.json({ ok: true, recorded: false });
  }

  const standing = await getMeritStanding(user.id, world);
  // Evento novo: o mesmo aviso na caixa de notificações que a
  // concessão manual do admin deixa (fail-soft dentro da função).
  await notifyMeritBadge({
    userId: user.id,
    world,
    kind: 'exam',
    firstInWorld: (before?.events ?? 0) === 0,
    position: standing.position,
  });
  return NextResponse.json({
    ok: true,
    recorded: true,
    firstInWorld: (before?.events ?? 0) === 0,
    position: standing.position,
    events: standing.events,
  });
}
