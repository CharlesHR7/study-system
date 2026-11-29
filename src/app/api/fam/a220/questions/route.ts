import { NextResponse } from 'next/server';

import { getSessionUser, getUserAccess, canAccessFamModule } from '@/lib/serverAuth';
import { parseFamModuleParam } from '@/lib/fam/a220';
import { getFamQuestions } from '@/lib/fam/questions.server';

// GET /api/fam/a220/questions?module=02
//
// Serves one FAM A220 module's questions ONLY to a logged-in user allowed
// to access that module: free modules (00+01) for any account; paid modules
// (02–12) only for fam-a220 premium (purchase / reviewer grant / admin).
// Replaces the old static client-side bank import (pre-launch audit A2).
export async function GET(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const num = parseFamModuleParam(String(searchParams.get('module') ?? ''));
  if (num === null) {
    return NextResponse.json({ ok: false, error: 'Unknown module' }, { status: 404 });
  }

  const access = await getUserAccess(user);
  if (!canAccessFamModule(access, num)) {
    return NextResponse.json({ ok: false, error: 'Locked for your current plan' }, { status: 403 });
  }

  return NextResponse.json({ ok: true, questions: getFamQuestions(num) });
}
