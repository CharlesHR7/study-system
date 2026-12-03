import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { markEdited } from '@/lib/editedAt';

function clean(v: unknown, max: number): string {
  return String(v ?? '').trim().slice(0, max);
}

// PATCH /api/hub-one/posts/[id] — o AUTOR edita o próprio post do Hub
// (os campos de texto do formulário, conforme o tipo). Não-autor: 403.
// Editar NÃO toca em validações, vouches/pontos, resposta vencedora,
// estado nem autoria de conversão — só o texto e a marca (editado).
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const post = await prisma.hubPost
    .findUnique({ where: { id }, select: { id: true, authorId: true, kind: true } })
    .catch(() => null);
  if (!post) return NextResponse.json({ ok: false, error: 'Post not found' }, { status: 404 });
  if (post.authorId !== user.id) {
    return NextResponse.json({ ok: false, error: 'Only the author can edit this post.' }, { status: 403 });
  }

  const body = await req.json().catch(() => ({} as any));
  const title = clean(body?.title, 160);
  const symptom = clean(body?.symptom, 4000);
  const investigation = clean(body?.investigation, 6000);
  const ataChapter = clean(body?.ataChapter, 20);
  const reference = clean(body?.reference, 200);

  if (post.kind === 'question') {
    // Pergunta: causa raiz e conserto não são do autor da pergunta —
    // nascem da resposta/conversão; ficam como estão.
    if (!title || !symptom || !investigation) {
      return NextResponse.json(
        { ok: false, error: 'Title, the fault and what you already tried are required.' },
        { status: 400 },
      );
    }
    await prisma.hubPost.update({
      where: { id },
      data: {
        title,
        ataChapter: ataChapter || null,
        symptom,
        investigation,
        reference: reference || null,
      },
    });
  } else {
    const rootCause = clean(body?.rootCause, 4000);
    const fix = clean(body?.fix, 6000);
    if (!title || !symptom || !investigation || !rootCause || !fix) {
      return NextResponse.json(
        { ok: false, error: 'Title, symptom, investigation, root cause and fix are required.' },
        { status: 400 },
      );
    }
    await prisma.hubPost.update({
      where: { id },
      data: {
        title,
        ataChapter: ataChapter || null,
        symptom,
        investigation,
        rootCause,
        fix,
        reference: reference || null,
      },
    });
  }

  await markEdited('HubPost', id);
  return NextResponse.json({ ok: true });
}
