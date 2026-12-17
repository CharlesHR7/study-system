import { NextRequest, NextResponse } from 'next/server';

import { getSessionUser, getUserAccess } from '@/lib/serverAuth';
import { getFamCourse } from '@/lib/fam/courses';
import {
  MAX_MODULES_PER_PUSH,
  sanitizeModuleSnapshot,
  type ModuleProgressSnapshot,
} from '@/lib/fam/completionRules';
import {
  evaluateAndRecordCompletion,
  getServerModuleProgress,
  pushModuleProgress,
} from '@/lib/fam/completionServer';

export const runtime = 'nodejs';

// Progresso de curso FAM/Training no servidor (Fase 1 do
// enquadramento FAA, 16/dez/2026). O cliente mantém o localStorage
// como cache/offline e sincroniza instantâneos por módulo:
//   GET  ?course=<slug> → os registos do servidor (pra mesclar).
//   POST { course, modules: [...] } → grava com mescla "nunca
//        rebaixa", avalia a conclusão no servidor e devolve o estado.
// Fail-soft de ponta a ponta: sem as tabelas de produção, GET volta
// available:false e POST volta stored:0 — o estudo local não muda.
// Desde 17/dez/2026 (05-QUI-01): o POST exige entitlement ao curso
// e os instantâneos são validados contra o curso real no servidor
// (lib/fam/completionServer.ts) antes de gravar/avaliar.

export async function GET(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const slug = req.nextUrl.searchParams.get('course') ?? '';
  if (!getFamCourse(slug)) {
    return NextResponse.json({ ok: false, error: 'Unknown course' }, { status: 404 });
  }
  const modules = await getServerModuleProgress(user.id, slug);
  return NextResponse.json({
    ok: true,
    available: modules !== null,
    modules: modules ?? [],
  });
}

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json().catch(() => ({}) as any);
  const slug = String(body?.course ?? '');
  const course = getFamCourse(slug);
  if (!course) {
    return NextResponse.json({ ok: false, error: 'Unknown course' }, { status: 404 });
  }
  // Porta de entitlement (correcção 05-QUI-01, autorizada pelo
  // proprietário a 17/dez/2026): só quem tem direito ao curso
  // (passe premium ou acesso fundador, via famTiers) regista
  // progresso no servidor — sem isto, qualquer sessão podia forjar
  // a perna "módulos" da conclusão. O cliente trata o 403 como
  // falha de sincronização e o estudo continua 100% local
  // (fail-soft), como sem rede/sem tabelas. Se o acesso não puder
  // ser determinado, a porta fica fechada.
  let entitled = false;
  try {
    const access = await getUserAccess(user);
    entitled = access.famTiers[course.product] === 'premium';
  } catch {
    entitled = false;
  }
  if (!entitled) {
    return NextResponse.json(
      { ok: false, error: 'Locked for your current plan' },
      { status: 403 },
    );
  }
  const rawModules = Array.isArray(body?.modules) ? body.modules : [];
  const snaps: ModuleProgressSnapshot[] = [];
  for (const raw of rawModules.slice(0, MAX_MODULES_PER_PUSH)) {
    const snap = sanitizeModuleSnapshot(raw);
    if (snap) snaps.push(snap);
  }

  const stored = await pushModuleProgress(user.id, slug, snaps);
  const result = stored > 0 ? await evaluateAndRecordCompletion(user.id, slug) : null;

  return NextResponse.json({
    ok: true,
    stored,
    complete: result?.evaluation.complete ?? false,
    completion: result?.completion ?? null,
  });
}
