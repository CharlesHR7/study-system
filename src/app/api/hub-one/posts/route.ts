import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { getHubAircraftBySlug } from '@/lib/hub/aircraft';
import { hubAircraftNameTokens } from '@/lib/hub/constants';

function clean(v: unknown, max: number): string {
  return String(v ?? '').trim().slice(0, max);
}

// GET /api/hub-one/posts?aircraft=<slug>&similar=<texto> — "alguém já viu
// esta pane?": até 5 posts DA MESMA aeronave cujos título/sintoma
// compartilham tokens normalizados com o texto (tokens com dígito —
// códigos de sistema/modelo — pesam mais). É um empurrão na hora de
// perguntar, nunca um portão: postar continua sempre possível.
export async function GET(req: NextRequest) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const aircraft = clean(req.nextUrl.searchParams.get('aircraft'), 60);
  const similar = clean(req.nextUrl.searchParams.get('similar'), 500);
  if (!aircraft || !(await getHubAircraftBySlug(aircraft))) {
    return NextResponse.json({ ok: false, error: 'Invalid aircraft' }, { status: 400 });
  }
  const queryTokens = [...new Set(hubAircraftNameTokens(similar))];
  if (queryTokens.length === 0) return NextResponse.json({ ok: true, suggestions: [] });

  const candidates = await prisma.hubPost.findMany({
    where: { aircraft },
    orderBy: { createdAt: 'desc' },
    take: 200,
    select: {
      id: true,
      title: true,
      symptom: true,
      kind: true,
      status: true,
      validations: { where: { annulledAt: null }, select: { id: true } },
    },
  });

  const scored = candidates
    .map((p) => {
      const text = `${p.title} ${p.symptom}`;
      const tokens = new Set(hubAircraftNameTokens(text));
      let score = 0;
      for (const t of queryTokens) {
        if (tokens.has(t)) score += /\d/.test(t) ? 3 : 1;
      }
      return { p, score };
    })
    .filter((s) => s.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  return NextResponse.json({
    ok: true,
    suggestions: scored.map(({ p }) => ({
      id: p.id,
      title: p.title,
      kind: p.kind,
      status: p.status,
      validated: p.validations.length > 0,
    })),
  });
}

// POST /api/hub-one/posts — cria um post do Hub: SOLUÇÃO (fluxo original)
// ou PERGUNTA (Charles, 2026-11-29: o mecânico pergunta na hora da pane).
export async function POST(req: NextRequest) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({} as any));
  const aircraft = clean(body?.aircraft, 60);
  if (!(await getHubAircraftBySlug(aircraft))) {
    return NextResponse.json({ ok: false, error: 'Invalid aircraft' }, { status: 400 });
  }
  const kind = body?.kind === 'question' ? 'question' : 'solution';
  const title = clean(body?.title, 160);
  const symptom = clean(body?.symptom, 4000);
  const investigation = clean(body?.investigation, 6000);
  const ataChapter = clean(body?.ataChapter, 20);
  const reference = clean(body?.reference, 200);

  if (kind === 'question') {
    // Pergunta: sintoma (a pane) + o que já foi tentado. Causa raiz e
    // conserto ainda não existem — ficam nulos até a conversão.
    if (!title || !symptom || !investigation) {
      return NextResponse.json(
        { ok: false, error: 'Title, the fault and what you already tried are required.' },
        { status: 400 },
      );
    }
    const post = await prisma.hubPost.create({
      data: {
        aircraft,
        kind,
        status: 'open',
        title,
        ataChapter: ataChapter || null,
        symptom,
        investigation,
        rootCause: null,
        fix: null,
        reference: reference || null,
        authorId: user.id,
      },
    });
    return NextResponse.json({ ok: true, id: post.id, aircraft: post.aircraft });
  }

  const rootCause = clean(body?.rootCause, 4000);
  const fix = clean(body?.fix, 6000);
  if (!title || !symptom || !investigation || !rootCause || !fix) {
    return NextResponse.json(
      { ok: false, error: 'Title, symptom, investigation, root cause and fix are required.' },
      { status: 400 },
    );
  }

  const post = await prisma.hubPost.create({
    data: {
      aircraft,
      kind,
      title,
      ataChapter: ataChapter || null,
      symptom,
      investigation,
      rootCause,
      fix,
      reference: reference || null,
      authorId: user.id,
    },
  });
  return NextResponse.json({ ok: true, id: post.id, aircraft: post.aircraft });
}
