import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { searchForum } from '@/lib/forum/server';

// GET /api/forum/search?q= — busca global do fórum (tópicos +
// respostas, todos os quadros). Alimenta a sugestão de semelhantes ao
// abrir um tópico novo ("já foi respondido?") — a página de busca em
// si é renderizada no servidor pela mesma lib.
export async function GET(req: NextRequest) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const q = String(req.nextUrl.searchParams.get('q') ?? '').trim().slice(0, 200);
  if (q.length < 3) return NextResponse.json({ ok: true, hits: [] });
  const hits = await searchForum(q, 8);
  return NextResponse.json({
    ok: true,
    hits: hits.map((h) => ({
      topicId: h.topicId,
      board: h.board,
      title: h.title,
      authorName: h.authorName,
      snippet: h.snippet,
      inReply: h.inReply,
    })),
  });
}
