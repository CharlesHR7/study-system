import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import { getHubProfile, getHubUser } from '@/lib/hub/server';
import { getHubAircraftList } from '@/lib/hub/aircraft';
import { FORUM_WORLD_TAGS, forumBoardBySlug } from '@/lib/forum/constants';
import { checkForumWrite, notifyForumModeratorsNewTopic } from '@/lib/forum/server';

function clean(v: unknown, max: number): string {
  return String(v ?? '').trim().slice(0, max);
}

// POST /api/forum/topics — qualquer conta com sessão abre um tópico no
// fórum (incl. contas grátis — o caso Wesley). Quem pergunta classifica:
// quadro + tag opcional (aeronave do Hub ou mundo). Quadro "avisos" é
// só da casa (admin/moderador). Anti-spam de escrita em checkForumWrite.
export async function POST(req: NextRequest) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({} as any));
  const board = forumBoardBySlug(clean(body?.board, 40));
  if (!board) {
    return NextResponse.json({ ok: false, error: 'Invalid board' }, { status: 400 });
  }
  const title = clean(body?.title, 160);
  const text = clean(body?.body, 8000);
  if (title.length < 3) {
    return NextResponse.json({ ok: false, error: 'Give your topic a clear title.' }, { status: 400 });
  }
  if (!text) {
    return NextResponse.json({ ok: false, error: 'Write your question.' }, { status: 400 });
  }

  if (board.houseOnly) {
    const profile = await getHubProfile(user);
    if (!profile.isModerator) {
      return NextResponse.json(
        { ok: false, error: 'Only the house posts in this board.' },
        { status: 403 },
      );
    }
  }

  // Tag: slug de aeronave viva do Hub ou um dos mundos — o resto vira null.
  let tag: string | null = null;
  const rawTag = clean(body?.tag, 60);
  if (rawTag) {
    if ((FORUM_WORLD_TAGS as readonly string[]).includes(rawTag)) {
      tag = rawTag;
    } else {
      const list = await getHubAircraftList();
      if (list.some((a) => a.slug === rawTag && a.active)) tag = rawTag;
    }
  }

  try {
    const check = await checkForumWrite(user, 'topic', `${title}\n${text}`);
    if (!check.ok) {
      return NextResponse.json(
        { ok: false, error: 'Write limit reached.', code: check.code },
        { status: 429 },
      );
    }
    const topic = await prisma.forumTopic.create({
      data: { board: board.slug, title, body: text, tag, authorId: user.id },
    });
    // Quem pergunta segue o próprio tópico automaticamente.
    await prisma.forumSubscription.create({
      data: { userId: user.id, topicId: topic.id },
    }).catch(() => undefined);
    // A casa é avisada de cada pergunta nova (caixa dos moderadores),
    // pra nenhuma ficar sem resposta no próprio dia. O quadro Avisos
    // é da própria casa e não gera aviso. Fail-soft: nunca quebra a
    // criação do tópico (dono, 3/dez/2026).
    if (!board.houseOnly) {
      await notifyForumModeratorsNewTopic({
        id: topic.id,
        board: board.slug,
        title,
        authorId: user.id,
      });
    }
    return NextResponse.json({ ok: true, id: topic.id });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'The forum is not available yet. Please try again later.' },
      { status: 503 },
    );
  }
}
