import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { getHubAircraftList } from '@/lib/hub/aircraft';
import { hubAircraftNamesSimilar } from '@/lib/hub/constants';

function clean(v: unknown, max: number): string {
  return String(v ?? '').trim().slice(0, max);
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
}

// GET /api/hub-one/aircraft — lista viva dos espaços (banco, com
// fallback pras sementes). Usado por componentes client (formulários,
// página da conta).
export async function GET() {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  const list = await getHubAircraftList();
  return NextResponse.json({ ok: true, aircraft: list });
}

// POST /api/hub-one/aircraft — qualquer usuário logado abre um espaço
// de aeronave nova; entra no ar NA HORA. Guarda anti-duplicada: se já
// existe espaço de nome parecido, responde 409 com os parecidos e só
// cria com force=true (confirmação explícita de "criar mesmo assim").
export async function POST(req: NextRequest) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({} as any));
  const manufacturer = clean(body?.manufacturer, 60);
  const name = clean(body?.name, 80);
  const givenShortLabel = clean(body?.shortLabel, 12).toUpperCase();
  const note = clean(body?.note, 300);
  const force = body?.force === true;
  if (!name) {
    return NextResponse.json(
      { ok: false, error: 'Name is required.' },
      { status: 400 },
    );
  }
  const fullName = manufacturer && !name.toLowerCase().includes(manufacturer.toLowerCase())
    ? `${manufacturer} ${name}`
    : name;

  const existing = await getHubAircraftList();
  // Código curto OPCIONAL (direção do dono, 2/dez/2026 — abertura de
  // aeronave mais aberta): vazio → gerado do nome do modelo, único
  // contra os espaços vivos, sem travar quem abre o espaço.
  let shortLabel = givenShortLabel;
  if (!shortLabel) {
    const base =
      (name.replace(/[^A-Za-z0-9]/g, ' ').trim().split(/\s+/)[0] ?? '').toUpperCase().slice(0, 8) || 'AC';
    shortLabel = base;
    for (let n = 2; existing.some((a) => (a.shortLabel ?? '').toUpperCase() === shortLabel); n++) {
      shortLabel = `${base}${n}`.slice(0, 12);
    }
  }
  const similars = existing.filter(
    (a) => hubAircraftNamesSimilar(fullName, a.name) || hubAircraftNamesSimilar(name, a.name),
  );
  if (similars.length > 0 && !force) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Similar aircraft spaces already exist.',
        similars: similars.map((a) => ({ slug: a.slug, name: a.name })),
      },
      { status: 409 },
    );
  }

  const baseSlug = slugify(shortLabel) || slugify(name);
  if (!baseSlug) {
    return NextResponse.json({ ok: false, error: 'Invalid name.' }, { status: 400 });
  }
  let slug = baseSlug;
  for (let n = 2; existing.some((a) => a.slug === slug); n++) {
    slug = `${baseSlug}-${n}`;
  }

  try {
    const created = await prisma.hubAircraft.create({
      data: {
        slug,
        name: fullName,
        shortLabel,
        manufacturer: manufacturer || null,
        note: note || null,
        official: false,
        active: true,
        createdById: user.id,
      },
    });
    return NextResponse.json({ ok: true, slug: created.slug });
  } catch {
    // Tabela ainda não existe em produção (SQL pendente) — erro claro
    // em vez de 500 genérico; a lista segue nas sementes.
    return NextResponse.json(
      { ok: false, error: 'Aircraft spaces are not available yet. Please try again later.' },
      { status: 503 },
    );
  }
}
