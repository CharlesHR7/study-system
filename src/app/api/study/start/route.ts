import { NextRequest, NextResponse } from 'next/server';

import { getSessionUser, getUserAccess, canAccessModule } from '@/lib/serverAuth';
import { getDeckBuilder } from '@/lib/study/decks.server';
import { getEffectiveFlag, flagAllowsOpen } from '@/lib/moduleFlags';
import { capForMode, isStudyMode, remainingFor } from '@/lib/studyUsage';
import { consumeUsage, getUsageCounts } from '@/lib/studyUsageServer';

export const runtime = 'nodejs';

// POST /api/study/start — { license, module, mode }
//
// Missão 4 · F1: o arranque de uma sessão de estudo é AUTORIZADO e
// CONTADO no servidor. É aqui que o teto é imposto de verdade
// (planCaps: basic 0/0/0 desde 21/dez/2026 — decisão do dono, "o cara
// testa só pelo modo demo": sem passe ativo da licença não há
// Flashcards/Prática/Teste, a resposta é a porta de Unlock; standard
// ∞/∞/3; premium ∞/∞/∞) — POR LICENÇA desde o HIGH-2 (7/dez/2026):
//   - modo ilimitado → ok imediato, sem tocar na contagem;
//   - modo com teto → consumo ATÓMICO (INSERT ... ON CONFLICT ...
//     WHERE count < cap): pedidos concorrentes não furam o teto, e
//     limpar o localStorage não repõe nada (a contagem é da conta);
//   - teto atingido → 429 limit_reached com o saldo do servidor;
//   - contagem indisponível (tabela por criar) → 503 fail-closed pros
//     modos com teto: o cliente nunca é a única barreira.
export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json().catch(() => ({} as any));
  const license = String(body?.license ?? '').trim().toLowerCase();
  const module = String(body?.module ?? '')
    .trim()
    .toLowerCase()
    .replace(/_/g, '-');
  const mode = body?.mode;
  if (!isStudyMode(mode)) {
    return NextResponse.json({ ok: false, error: 'Invalid mode' }, { status: 400 });
  }

  const entry = getDeckBuilder(license, module);
  if (!entry) {
    return NextResponse.json({ ok: false, error: 'Unknown deck' }, { status: 404 });
  }

  const access = await getUserAccess(user);
  if (!canAccessModule(access, entry.guardModuleKey)) {
    return NextResponse.json({ ok: false, error: 'Locked for your current plan' }, { status: 403 });
  }

  // Flag do módulo (12/dez/2026): mesma regra do deck e do cliente
  // (flagAllowsOpen) — coming_soon só abre sessão para admins do site
  // (preview); maintenance para ninguém. Sem isto, o arranque contado
  // furava o cadeado que o deck passou a impor. O preview de admin
  // NÃO consome quotas: o plano efectivo do admin é premium (override
  // de getUserAccess), por isso o ramo de teto infinito abaixo
  // responde sem tocar na contagem.
  const flag = getEffectiveFlag(license as any, module as any);
  if (!flagAllowsOpen(flag, access.isAdmin)) {
    return NextResponse.json(
      { ok: false, error: flag.status === 'maintenance' ? 'maintenance' : 'coming_soon' },
      { status: 403 },
    );
  }

  const plan = access.licenseEntitlements[license]?.plan ?? 'basic';
  const cap = capForMode(plan, mode);
  if (!Number.isFinite(cap)) {
    return NextResponse.json({ ok: true, plan, mode, unlimited: true, remaining: null });
  }

  const consumed = await consumeUsage({
    userId: user.id,
    licenseId: license,
    mode,
    cap,
  });
  if (!consumed.ok) {
    if (consumed.reason === 'unavailable') {
      return NextResponse.json(
        { ok: false, error: 'usage_unavailable' },
        { status: 503 },
      );
    }
    const counts = await getUsageCounts({ userId: user.id, licenseId: license });
    return NextResponse.json(
      {
        ok: false,
        error: 'limit_reached',
        plan,
        mode,
        usage: counts,
        remaining: counts ? remainingFor(plan, counts) : null,
      },
      { status: 429 },
    );
  }

  const counts = await getUsageCounts({ userId: user.id, licenseId: license });
  return NextResponse.json({
    ok: true,
    plan,
    mode,
    unlimited: false,
    usage: counts,
    remaining: counts ? remainingFor(plan, counts) : null,
  });
}
