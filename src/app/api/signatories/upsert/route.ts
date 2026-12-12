import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import {
  getSessionUser,
  getOwnedLogbook,
  getUserAccess,
  canUseLogbookFeatures,
  LOGBOOK_FEATURES_LOCKED_ERROR,
} from '@/lib/serverAuth';

// Pre-launch audit A3: writing a signatory slot requires a session AND
// ownership of the logbook. (This was the first link in the takeover
// chain: anyone could rewrite a victim signatory's email and then
// "verify" themselves into the logbook.)
export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });

  const logbookId = String(body.logbookId || '').trim();
  const slotNumber = Number(body.slotNumber);

  if (!logbookId || !Number.isInteger(slotNumber) || slotNumber < 1 || slotNumber > 15) {
    return NextResponse.json({ error: 'Missing/invalid logbookId or slotNumber' }, { status: 400 });
  }

  const { logbook, owned } = await getOwnedLogbook(user.id, logbookId);
  if (!logbook) {
    return NextResponse.json({ error: 'Logbook not found' }, { status: 404 });
  }
  if (!owned) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  // Modelo do dono (12/dez/2026): adicionar/editar o mecânico
  // signatário exige passe — o gratuito regista tarefas, não gere
  // signatários. Gate no SERVIDOR (a UI também mostra a função
  // trancada, mas é aqui que vale).
  const access = await getUserAccess(user);
  if (!canUseLogbookFeatures(access, logbook.licenceKey)) {
    return NextResponse.json(
      { error: LOGBOOK_FEATURES_LOCKED_ERROR },
      { status: 403 },
    );
  }

  const data = {
    name: String(body.name || ''),
    email: String(body.email || ''),
    licenceNumber: String(body.licenceNumber || ''),
    initials: String(body.initials || ''),
    dateSigned: String(body.dateSigned || ''),
  };

  const signatory = await prisma.signatory.upsert({
    where: { logbookId_slotNumber: { logbookId, slotNumber } },
    update: data,
    create: {
      logbookId,
      slotNumber,
      ...data,
      status: 'DRAFT',
      signatureSvg: '',
    },
  });

  return NextResponse.json({ signatory });
}
