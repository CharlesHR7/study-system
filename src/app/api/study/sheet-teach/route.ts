import { NextResponse } from 'next/server';

import { getSessionUser } from '@/lib/serverAuth';
import { loadCompassTeach } from '@/lib/compassTeach.server';
import { hasStudySheetAccess } from '@/lib/studySheetsAccess';

// GET /api/study/sheet-teach?ids=P08,C01
//
// Serves the Compass teaching excerpt (sheet title + the summary passage
// that teaches the concept + sheet slug) for the flashcard mode of the
// study engine — the owner asked for the passage that explains WHY on the
// card itself (2 Dec 2026), not just the one-line explanation and the
// "Verify in" reference. Logged-in users only, like the deck route;
// unknown or excerpt-less sheets are simply absent from the response, and
// the card renders no block for them.
//
// PORTA DO PASSE (costura D2, dono 23/dez/2026): até aqui a rota só
// verificava a sessão — qualquer conta logada lia excertos de folhas
// de licenças que não tinha, um atalho que furava a cadeia
// questão → curso → deep dive. Agora o excerto de cada folha só é
// servido a quem abre essa folha (hasStudySheetAccess: passe da
// licença, pack, dono/admin/validador); as restantes ficam ausentes
// da resposta, como as desconhecidas — sem erro, sem placeholder.
export async function GET(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const ids = String(searchParams.get('ids') ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 8);

  const sheets: Record<string, Awaited<ReturnType<typeof loadCompassTeach>>> = {};
  await Promise.all(
    ids.map(async (id) => {
      if (!(await hasStudySheetAccess(id))) return;
      const teach = await loadCompassTeach(id);
      if (teach) sheets[teach.id] = teach;
    }),
  );

  return NextResponse.json({ ok: true, sheets });
}
