import { NextRequest, NextResponse } from 'next/server';

import { getSessionUser } from '@/lib/serverAuth';
import { recordFunnelEvent } from '@/lib/funnel.server';
import {
  READINESS_QUESTION_COUNT,
  READINESS_SECONDS,
  READINESS_PASS_MARK,
  drawReadiness,
  isReadinessTrack,
  scoreReadiness,
} from '@/lib/readiness.server';

// Exam Readiness Check (diagnóstico cronometrado, contas registadas):
//  - GET  ?track=easa-b1 → sorteio de 20 questões dos módulos abertos
//           da trilha, SEM respostas nem explicações.
//  - POST { track, answers } → pontuação recomputada no servidor e
//           resumo por módulo (sem chave de respostas).
// Grátis para contas registadas; não consome uso de estudo.

export async function GET(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const track = String(req.nextUrl.searchParams.get('track') ?? '').trim().toLowerCase();
  if (!isReadinessTrack(track)) {
    return NextResponse.json({ ok: false, error: 'Unknown track' }, { status: 400 });
  }
  const questions = await drawReadiness(track);
  // D6: início do readiness (fail-soft — nunca parte o diagnóstico).
  await recordFunnelEvent({
    name: 'readiness_start',
    userId: user.id,
    path: '/app/easa/readiness',
    meta: { track },
  });
  return NextResponse.json({
    ok: true,
    track,
    count: READINESS_QUESTION_COUNT,
    seconds: READINESS_SECONDS,
    passMark: READINESS_PASS_MARK,
    questions,
  });
}

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json().catch(() => ({} as any));
  const track = String(body?.track ?? '').trim().toLowerCase();
  if (!isReadinessTrack(track)) {
    return NextResponse.json({ ok: false, error: 'Unknown track' }, { status: 400 });
  }
  const rawAnswers: unknown[] = Array.isArray(body?.answers) ? body.answers : [];
  const answers = rawAnswers.slice(0, READINESS_QUESTION_COUNT * 2).map((a: any) => ({
    questionId: String(a?.questionId ?? ''),
    optionId:
      a?.optionId == null ? null : String(a.optionId).trim().toUpperCase().slice(0, 2) || null,
  }));
  const elapsedSeconds = Number.isFinite(body?.elapsedSeconds)
    ? Math.max(0, Math.min(READINESS_SECONDS, Math.floor(body.elapsedSeconds)))
    : null;

  const score = await scoreReadiness(track, answers);
  // D6: conclusão do readiness, com o resultado agregado (sem chave
  // de respostas — o evento guarda só a nota e o veredicto).
  await recordFunnelEvent({
    name: 'readiness_complete',
    userId: user.id,
    path: '/app/easa/readiness',
    meta: {
      track,
      pct: score.pct,
      passed: score.passed,
    },
  });
  return NextResponse.json({ ok: true, track, elapsedSeconds, ...score });
}
