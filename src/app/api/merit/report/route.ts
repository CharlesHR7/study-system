import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { meritWorld } from '@/lib/merit';
import { getMeritStanding, notifyMeritBadge, recordMeritEvent } from '@/lib/meritServer';
import { evaluateMeritSession, parseAnswerSheet } from '@/lib/meritEligibility';
import { progressModule, progressWorld } from '@/lib/progress';
import {
  deckTotalForProgressModule,
  getStudySessionAnswers,
  getStudySessionByKey,
  recomputeSessionScore,
} from '@/lib/progressServer';

export const runtime = 'nodejs';

// POST /api/merit/report — Missão 4 · F3: o mérito nasce SÓ de uma
// sessão de teste registada NO SERVIDOR. Novo contrato: o cliente
// reporta { world, examKey, sessionKey } — o identificador da sessão
// que o próprio motor gravou via /api/progress/report (sessionKey
// deduplicada). O servidor:
//   1) lê a StudySession DESSE utilizador por essa chave;
//   2) confere mundo/módulo/modo (test) contra o reporte;
//   3) RECOMPUTA o score da sessão (round(100 × correct/total) > 90);
//   4) RECOMPUTA a completude: total da sessão = min(testQuestions do
//      registro, total do deck do módulo via decks.server.ts) — a
//      prova de deck inteiro; volta parcial não casa.
// score/fullDeck declarados pelo cliente deixaram de ser lidos
// (contrato antigo = medalha forjável por curl; removido). Replays:
// a mesma sessionKey só pode apontar à sessão real do dono, e o
// evento de mérito continua deduplicado por (usuário, mundo, exame)
// — repetir não farma nem duplica. Medalhas legítimas já gravadas
// não são tocadas. Fail-soft como antes: sem as tabelas, nada grava
// e a resposta é recorded:false, sem erro pro aluno.
//
// HIGH-1 (trilho P1, 7/dez/2026): a StudySession deixou de bastar —
// ela própria nascia de total/correct declarados em
// /api/progress/report. O cliente agora apresenta TAMBÉM a folha de
// respostas da prova ({ answers: [{questionId, chosen}] }) e o
// veredicto corre sobre total/correct RECOMPUTADOS pelo servidor
// contra o deck (lib/meritEligibility.scoreAnswerSheet). Sem folha
// utilizável ou sem deck conhecido: recorded:false — sem prova,
// sem medalha. A sessão gravada continua a ser exigida (existência,
// dono, mundo/módulo/modo e deduplicação).
//
// PERSISTÊNCIA (16/dez/2026): a folha passou a ficar guardada na
// StudySession (coluna "answers"). Se o reporte não trouxer folha
// mas a sessão a tiver guardada, o veredicto corre sobre a folha
// persistida — a mesma que o recordSession recomputou ao gravar.
export async function POST(req: NextRequest) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({} as any));
  const world = String(body?.world ?? '');
  const examKey = String(body?.examKey ?? '').slice(0, 80);
  const sessionKey = String(body?.sessionKey ?? '').slice(0, 80);

  if (!meritWorld(world) || !examKey) {
    return NextResponse.json({ ok: false, error: 'Invalid merit report' }, { status: 400 });
  }
  if (!sessionKey) {
    return NextResponse.json(
      { ok: false, error: 'sessionKey required', reason: 'session_required' },
      { status: 400 },
    );
  }

  const worldReg = progressWorld(world);
  const mod = progressModule(world, examKey);
  const session = await getStudySessionByKey(user.id, sessionKey);
  const deckTotal =
    worldReg && mod ? await deckTotalForProgressModule(world, examKey) : null;

  // HIGH-1: sem folha de respostas utilizável, não há veredicto —
  // a sessão sozinha (números declarados na origem) já não prova
  // nada. Com folha, o veredicto corre sobre os números
  // RECOMPUTADOS; a sessão continua a provar existência/dono/modo.
  let answers = parseAnswerSheet(body?.answers);
  if (!answers && session) {
    // Folha PERSISTIDA (16/dez/2026): se o cliente não a apresenta
    // mas a sessão gravada a guardou, o veredicto corre sobre ela.
    // É a mesma folha que o recordSession recomputou ao gravar a
    // sessão — recomputá-la dá o mesmo veredicto, e o modelo de
    // prova do HIGH-1 (a folha tem de valer a nota contra o deck)
    // não muda; muda só quem a transporta.
    answers = (await getStudySessionAnswers(user.id, sessionKey)) ?? undefined;
  }
  if (!answers) {
    return NextResponse.json({ ok: true, recorded: false, reason: 'answers_required' });
  }
  const recomputed = await recomputeSessionScore(world, examKey, answers);
  if (!recomputed) {
    return NextResponse.json({ ok: true, recorded: false, reason: 'answers_unverifiable' });
  }
  const provenSession = session
    ? { ...session, total: recomputed.total, correct: recomputed.correct }
    : null;

  const verdict = evaluateMeritSession({
    session: provenSession,
    world,
    examKey,
    testQuestions: mod?.testQuestions ?? null,
    deckTotal,
  });
  if (!verdict.ok) {
    return NextResponse.json({ ok: true, recorded: false, reason: verdict.reason });
  }

  const before = await getMeritStanding(user.id, world);
  const recorded = await recordMeritEvent({
    userId: user.id,
    world,
    kind: 'exam',
    refKey: examKey,
    score: verdict.score,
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
