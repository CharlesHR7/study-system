// src/app/api/me/student/route.ts
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

import { prisma } from '@/lib/prisma';
import { verifySignedSession } from '@/lib/auth';
import { isAdminEmail } from '@/lib/adminAuth';
import { defaultLicenseExperience, effectiveEntitlement } from '@/lib/planEntitlements';
import { FAM_COURSES } from '@/lib/fam/courses';

function norm(s: string) {
  return String(s ?? '').trim().toLowerCase().replace(/_/g, '-');
}

function normalizeModuleKey(moduleKey: string): string {
  const raw = String(moduleKey ?? '').trim();
  if (!raw.includes('.')) return norm(raw);
  const [licenseRaw, modRaw] = raw.split('.');
  return `${norm(licenseRaw)}.${norm(modRaw)}`;
}

export async function GET() {
  const cookieStore = await cookies();
  const raw = cookieStore.get('ameone_session')?.value;

  const sessionId = verifySignedSession(raw);
  if (!sessionId) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const session = await prisma.session.findUnique({ where: { id: sessionId } });
  if (!session || session.expiresAt.getTime() < Date.now()) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const userId = session.userId;

  const entRows = await prisma.entitlement.findMany({
    where: { userId, granted: true },
    select: { moduleKey: true },
  });

  const entitlements = entRows
    .map((r) => normalizeModuleKey(r.moduleKey))
    .filter(Boolean);

  const licRows = await prisma.licenseEntitlement.findMany({
    where: { userId },
    select: {
      licenseId: true,
      plan: true,
      flashcards: true,
      practice: true,
      test: true,
      logbook: true,
      grantedAt: true,
      planType: true,
      expiresAt: true,
      amountCents: true,
      currency: true,
      logbookExpiresAt: true,
    },
  });

  const licenseEntitlements: Record<
    string,
    {
      plan: string;
      flashcards: string;
      practice: string;
      test: string;
      logbook: boolean;
      grantedAt: string | null;
      planType: string | null;
      expiresAt: string | null;
      amountCents: number | null;
      currency: string | null;
    }
  > = {};

  const LICENCE_IDS = ['m', 'e', 's', 'balloons', 'regs'];
  for (const r of licRows) {
    const key = norm(r.licenseId);
    const meta = {
      grantedAt: r.grantedAt ? r.grantedAt.toISOString() : null,
      planType: r.planType ?? null,
      expiresAt: r.expiresAt ? r.expiresAt.toISOString() : null,
      amountCents: r.amountCents ?? null,
      currency: r.currency ?? null,
    };
    if (LICENCE_IDS.includes(key)) {
      // Vigência do passe: vencido → a experiência emitida é a basic
      // (o cliente segue o payload). FAM One não entra aqui: a
      // expiração é gravada, mas a vigência FAM não é aplicada por ora.
      const eff = effectiveEntitlement(r);
      if (eff.expired) {
        const basic = defaultLicenseExperience('basic');
        licenseEntitlements[key] = {
          plan: basic.plan,
          flashcards: basic.flashcards,
          practice: basic.practice,
          test: basic.test,
          logbook: eff.logbook,
          ...meta,
        };
        continue;
      }
      licenseEntitlements[key] = {
        plan: r.plan,
        flashcards: r.flashcards,
        practice: r.practice,
        test: r.test,
        logbook: eff.logbook,
        ...meta,
      };
    } else {
      licenseEntitlements[key] = {
        plan: r.plan,
        flashcards: r.flashcards,
        practice: r.practice,
        test: r.test,
        logbook: !!r.logbook,
        ...meta,
      };
    }
  }

  // IMPORTANT: do NOT auto-grant default access.
  // Missing licenseEntitlements means the user has not purchased that license/plan yet.

  // Acesso temporário de validador: grant ativo (por e-mail, sem revogação,
  // dentro do prazo) eleva todas as licenças a premium enquanto durar.
  // Admin (ADMIN_EMAILS) recebe o mesmo override — determinístico, sem
  // depender de linhas legadas no banco.
  const me = await prisma.user.findUnique({
    where: { id: userId },
    select: { email: true },
  });
  let reviewer: { active: boolean; expiresAt?: string } = { active: false };
  let hasOverride = isAdminEmail(me?.email);
  if (me?.email) {
    const grant = await prisma.reviewerGrant.findFirst({
      where: {
        email: me.email.toLowerCase(),
        revokedAt: null,
        expiresAt: { gt: new Date() },
      },
      orderBy: { expiresAt: 'desc' },
    });
    if (grant) {
      reviewer = { active: true, expiresAt: grant.expiresAt.toISOString() };
      hasOverride = true;
    }
  }

  if (hasOverride) {
    // O override de validador cobre também a linha FAM One (todos os cursos).
    for (const lic of ['m', 'e', 's', 'balloons', 'regs', ...FAM_COURSES.map((c) => c.product)]) {
      licenseEntitlements[lic] = {
        plan: 'premium',
        flashcards: 'unlimited',
        practice: 'unlimited',
        test: 'unlimited',
        logbook: true,
        grantedAt: null,
        planType: null,
        expiresAt: null,
        amountCents: null,
        currency: null,
      };
    }

    // IMPORTANTE (consistência): consumidores legados leem a lista plana
    // `entitlements` (linhas Entitlement criadas pelo fluxo antigo de
    // créditos), enquanto o restante do app lê `licenseEntitlements`.
    // Sem sintetizar a lista plana aqui, o MESMO usuário premium aparecia
    // "Unlocked" nas páginas de módulo e "Locked" nos hubs de licença.
    // Com o override, emitimos as duas visões — sempre idênticas.
    const OVERRIDE_MODULE_KEYS = [
      'regs.core',
      'm.standard-practices',
      'm.airframe',
      'm.powerplant',
      'm.logbook',
      'e.standard-practices',
      'e.rating-avionics',
      'e.logbook',
      's.standard-practices',
      's.rating-structures',
      's.logbook',
      'balloons.bregs',
      'balloons.logbook',
    ];
    for (const k of OVERRIDE_MODULE_KEYS) {
      if (!entitlements.includes(k)) entitlements.push(k);
    }
  }

  // Linhas de produto fora do modelo de licenças (FAM One).
  // Cada curso fam-*: premium = compra (LicenseEntitlement '<produto>'
  // premium, gravado pelo webhook do Stripe) OU validador ativo OU admin.
  const products: Record<string, 'basic' | 'premium'> = {};
  for (const course of FAM_COURSES) {
    products[course.product] =
      licenseEntitlements[course.product]?.plan === 'premium' || isAdminEmail(me?.email)
        ? 'premium'
        : 'basic';
  }

  return NextResponse.json({
    ok: true,
    entitlements,
    licenseEntitlements,
    products,
    reviewer,
  });
}
