import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { parseAnswerSheet } from '@/lib/meritEligibility';
import { isProgressTarget } from '@/lib/progress';
import { recordSession, upsertScores } from '@/lib/progressServer';

export const runtime = 'nodejs';

// POST /api/progress/report — o motor de estudo reporta progresso ao
// fechar respostas/sessões (mesmo padrão do reporte de mérito):
//   { agency, world, moduleId, scores: [{questionId, score}] }
//     → delta de scores do módulo (servidor grava com GREATEST).
//   { session: { agency, world, moduleId, mode, total, correct,
//                sessionKey, answers?: [{questionId, chosen}] } }
//     → uma sessão fechada (prática/teste); a sessionKey deduplica
//       reenvios da fila offline do cliente. HIGH-1 (7/dez/2026):
//       com a folha de respostas (answers), o servidor recomputa
//       total/correct contra o deck — os declarados são ignorados.
// Fail-soft: sem as tabelas em produção, nada grava e a resposta é
// ok:true com os contadores zerados — o estudo nunca depende disso.
export async function POST(req: NextRequest) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({} as any));

  let scoresStored = 0;
  if (Array.isArray(body?.scores)) {
    const agency = String(body?.agency ?? '');
    const world = String(body?.world ?? '');
    const moduleId = String(body?.moduleId ?? '').slice(0, 80);
    if (isProgressTarget(agency, world) && moduleId) {
      scoresStored = await upsertScores({
        userId: user.id,
        agency,
        world,
        moduleId,
        entries: body.scores,
      });
    }
  }

  let sessionStored = false;
  let sessionDuplicate = false;
  const s = body?.session;
  if (s && typeof s === 'object') {
    const mode = s.mode === 'test' ? 'test' : s.mode === 'practice' ? 'practice' : null;
    const agency = String(s.agency ?? '');
    const world = String(s.world ?? '');
    const moduleId = String(s.moduleId ?? '').slice(0, 80);
    const sessionKey = String(s.sessionKey ?? '').slice(0, 80);
    if (mode && sessionKey && moduleId && isProgressTarget(agency, world)) {
      const r = await recordSession(user.id, {
        agency,
        world,
        moduleId,
        mode,
        total: Number(s.total),
        correct: Number(s.correct),
        sessionKey,
        answers: parseAnswerSheet(s.answers),
      });
      sessionStored = r === 'stored';
      sessionDuplicate = r === 'duplicate';
    }
  }

  return NextResponse.json({ ok: true, scoresStored, sessionStored, sessionDuplicate });
}
