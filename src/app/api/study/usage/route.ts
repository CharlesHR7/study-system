import { NextResponse } from 'next/server';

import { getSessionUser, getUserAccess, canAccessModule } from '@/lib/serverAuth';
import { getDeckBuilder } from '@/lib/study/decks.server';
import { getEffectiveFlag, flagAllowsOpen } from '@/lib/moduleFlags';
import { remainingFor } from '@/lib/studyUsage';
import { getUsageCounts } from '@/lib/studyUsageServer';

export const runtime = 'nodejs';

// GET /api/study/usage?license=m&module=airframe
//
// Missão 4 · F1: o saldo do free tier vem do SERVIDOR (o cliente mostra
// estes números; limpar o localStorage já não repõe nada). Resposta:
// { ok, plan, usage, remaining } — remaining[modo] = null significa
// ilimitado. HIGH-2 (7/dez/2026): o saldo é o da LICENÇA inteira
// (o parâmetro module continua a identificar a página, mas a
// contagem soma todos os módulos da licença — é o modelo publicado).
// Se a tabela StudyUsage ainda não existir em produção,
// usage/remaining vêm null com authoritative:false (o arranque de
// sessão continua a ser imposto por POST /api/study/start, que é
// fail-closed pros modos com teto).
export async function GET(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const license = String(searchParams.get('license') ?? '').trim().toLowerCase();
  const module = String(searchParams.get('module') ?? '')
    .trim()
    .toLowerCase()
    .replace(/_/g, '-');

  const entry = getDeckBuilder(license, module);
  if (!entry) {
    return NextResponse.json({ ok: false, error: 'Unknown deck' }, { status: 404 });
  }

  const access = await getUserAccess(user);
  if (!canAccessModule(access, entry.guardModuleKey)) {
    return NextResponse.json({ ok: false, error: 'Locked for your current plan' }, { status: 403 });
  }

  // Flag do módulo (12/dez/2026): a mesma regra do deck/start
  // (flagAllowsOpen) — o saldo de um módulo coming_soon só é legível
  // por admins (preview); maintenance fecha para todos.
  const flag = getEffectiveFlag(license as any, module as any);
  if (!flagAllowsOpen(flag, access.isAdmin)) {
    return NextResponse.json(
      { ok: false, error: flag.status === 'maintenance' ? 'maintenance' : 'coming_soon' },
      { status: 403 },
    );
  }

  const plan = access.licenseEntitlements[license]?.plan ?? 'basic';
  const counts = await getUsageCounts({ userId: user.id, licenseId: license });
  if (!counts) {
    return NextResponse.json({
      ok: true,
      authoritative: false,
      plan,
      usage: null,
      remaining: null,
    });
  }
  return NextResponse.json({
    ok: true,
    authoritative: true,
    plan,
    usage: counts,
    remaining: remainingFor(plan, counts),
  });
}
