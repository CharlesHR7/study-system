import { NextResponse } from 'next/server';

import { getSessionUser, getUserAccess, canAccessModule } from '@/lib/serverAuth';
import { getDeckBuilder } from '@/lib/study/decks.server';
import { attachLessonRefs } from '@/lib/stitching/lessonRef.server';
import { getEffectiveFlag, flagAllowsOpen } from '@/lib/moduleFlags';
import { anyUsageAvailable, capForMode, STUDY_MODES } from '@/lib/studyUsage';
import { getUsageCounts } from '@/lib/studyUsageServer';

// GET /api/study/deck?license=m&module=standard-practices
//
// Serves a module's full study deck (sections + questions) ONLY to a
// logged-in user entitled to that licence. This replaces the old static
// client-side imports that shipped the whole question bank — answers
// included — in the public JS bundles (pre-launch audit A2).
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

  // Flag do módulo (12/dez/2026): até hoje o coming_soon só existia no
  // cliente (EntitlementGuard/ModuleGate) — o deck, COM RESPOSTAS, era
  // servido a qualquer conta com entitlement que chamasse a rota
  // directamente. A regra passa a ser imposta AQUI também, e é a mesma
  // do cliente (flagAllowsOpen): coming_soon abre só para admins do
  // site (preview do dono); maintenance não abre para ninguém.
  const flag = getEffectiveFlag(license as any, module as any);
  if (!flagAllowsOpen(flag, access.isAdmin)) {
    return NextResponse.json(
      { ok: false, error: flag.status === 'maintenance' ? 'maintenance' : 'coming_soon' },
      { status: 403 },
    );
  }

  // Missão 4 · F1 (protecção contra extracção em massa): um plano com
  // teto em TODOS os modos (basic) só recebe o deck — que traz as
  // respostas — enquanto tiver algum uso disponível; esgotados os
  // três tetos, o deck deixa de ser servido (403). Desde 21/dez/2026
  // os tetos do basic são 0/0/0 (decisão do dono: sem passe, a única
  // amostra é o modo demo) — um basic nunca tem uso disponível, por
  // isso o deck nunca lhe é servido e a página do módulo mostra a
  // porta de Unlock. Planos com algum modo ilimitado
  // (standard/premium) mantêm o comportamento actual.
  // Contagem indisponível (tabela por criar) = fail-closed pros
  // planos com teto: study-usage-prod.sql tem de correr no Neon
  // antes/com este deploy.
  // HIGH-2 (7/dez/2026): a contagem é POR LICENÇA — esgotados os
  // tetos da licença somando todos os módulos, nenhum deck
  // da licença é servido. O deck continua a não consumir por si: ele
  // é buscado uma vez por página, antes de o aluno escolher o modo;
  // o medidor é o arranque da sessão (POST /api/study/start, por
  // uso = sessão iniciada, regra do dono de 3/dez/2026). Com os
  // tetos por licença, a superfície de extracção de um basic fica
  // limitada ao que a sua licença gratuita permite estudar.
  const plan = access.licenseEntitlements[license]?.plan ?? 'basic';
  const allCapped = STUDY_MODES.every((m) => Number.isFinite(capForMode(plan, m)));
  if (allCapped) {
    const counts = await getUsageCounts({ userId: user.id, licenseId: license });
    if (!counts) {
      return NextResponse.json({ ok: false, error: 'usage_unavailable' }, { status: 503 });
    }
    if (!anyUsageAvailable(plan, counts)) {
      return NextResponse.json({ ok: false, error: 'limit_reached' }, { status: 403 });
    }
  }

  const builtDeck = await entry.build();
  // Costura P1 (23/dez/2026): anexar o ponteiro questão → lição do
  // curso, resolvido aqui com o acesso deste aluno (ver
  // lib/stitching/lessonRef.server.ts). Fora das licenças do piloto
  // devolve o deck intacto.
  const deck = attachLessonRefs(builtDeck, license, access);
  // Missão 4 · F11 (peça segura): SEM cache HTTP positivo nesta rota,
  // nem mesmo privado. A resposta é POR UTILIZADOR e traz as respostas
  // do banco: o gate de entitlement e o gate de uso do F1 (lote 1)
  // são avaliados a cada pedido, e uma cópia guardada (browser, proxy
  // ou service worker) poderia continuar a servir o deck depois de o
  // aluno esgotar os usos free ou de um entitlement ser revogado
  // (ex.: reembolso, F4). Por isso o header é explicitamente
  // `private, no-store`: proíbe armazenamento em vez de o permitir.
  // O ganho de performance do F11 vem do cache em memória com teto
  // em decks.server.ts, não de cache HTTP. Reavaliar só se o deck
  // passar a ser servido sem respostas ou com ETag validado contra
  // o estado de uso do utilizador.
  return NextResponse.json(
    { ok: true, deck },
    { headers: { 'Cache-Control': 'private, no-store' } },
  );
}
