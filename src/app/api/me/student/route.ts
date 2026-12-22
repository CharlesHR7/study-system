// src/app/api/me/student/route.ts
import { NextResponse } from 'next/server';

import { prisma } from '@/lib/prisma';
import { getSessionUserId } from '@/lib/serverAuth';
import { isSiteAdmin } from '@/lib/siteAdmin';
import {
  GRANT_LICENCE_KEYS,
  GRANT_LOGBOOK_KEY,
  getReviewerGrantScope,
} from '@/lib/grants';
import { ALL_LICENCE_IDS, effectiveEntitlement, experienceForPlan } from '@/lib/planEntitlements';
import { FAM_COURSES, courseAccessProducts } from '@/lib/fam/courses';
import { isDemoFamProduct } from '@/lib/fam/foundingAccess';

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
  // F9 (Missão 4): resolução de sessão partilhada (antes: cópia inline).
  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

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
      logbookExpiresAt: string | null;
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
      logbookExpiresAt: r.logbookExpiresAt ? r.logbookExpiresAt.toISOString() : null,
    };
    if (LICENCE_IDS.includes(key)) {
      // Vigência do passe: vencido → a experiência emitida é a basic
      // (o cliente segue o payload). FAM One segue a mesma régua desde
      // 29/nov/2026 (validade de 12 meses, decisão do dono) — ver o
      // ramo fam-* abaixo.
      // Os limites vêm SEMPRE do mapeamento central experienceForPlan
      // sobre o plano efetivo — nunca das colunas cruas da linha: o
      // webhook do Stripe concede plan='premium' sem atualizar
      // flashcards/practice/test, e a linha crua exibiria os limites
      // basic (daily_limit/cooldown/weekly_limit) no cartão premium.
      const eff = effectiveEntitlement(r);
      const exp = experienceForPlan(eff.plan);
      licenseEntitlements[key] = {
        plan: eff.plan,
        flashcards: exp.flashcards,
        practice: exp.practice,
        test: exp.test,
        logbook: eff.logbook,
        ...meta,
      };
    } else if (key.startsWith('fam-')) {
      // FAM One: vigência de 12 meses aplicada (decisão do dono,
      // 29/nov/2026). Vencido → basic; limites sempre do mapeamento
      // central sobre o plano efetivo, como nas licenças.
      const eff = effectiveEntitlement(r);
      const exp = experienceForPlan(eff.plan);
      licenseEntitlements[key] = {
        plan: eff.plan,
        flashcards: exp.flashcards,
        practice: exp.practice,
        test: exp.test,
        logbook: eff.logbook,
        ...meta,
      };
    } else if (key.startsWith('faa-')) {
      // FAA One (30/nov/2026): mesma régua das licenças — vigência pelo
      // relógio da linha e limites do mapeamento central sobre o plano
      // efetivo (o webhook grava plan='premium' sem tocar nas colunas de
      // acesso, igual às licenças AME).
      const eff = effectiveEntitlement(r);
      const exp = experienceForPlan(eff.plan);
      licenseEntitlements[key] = {
        plan: eff.plan,
        flashcards: exp.flashcards,
        practice: exp.practice,
        test: exp.test,
        logbook: eff.logbook,
        ...meta,
      };
    } else if (key.startsWith('anac-')) {
      // ANAC One (30/nov/2026): idem — mesma régua das licenças.
      const eff = effectiveEntitlement(r);
      const exp = experienceForPlan(eff.plan);
      licenseEntitlements[key] = {
        plan: eff.plan,
        flashcards: exp.flashcards,
        practice: exp.practice,
        test: exp.test,
        logbook: eff.logbook,
        ...meta,
      };
    } else if (key.startsWith('easa-')) {
      // EASA One (12/dez/2026, achado P2 da auditoria independente do
      // Agente 05): as linhas easa-* caíam no else final e devolviam o
      // plan cru, SEM verificar expiresAt — um passe EASA vencido
      // ficaria premium para sempre. Mesma régua faa-/anac-.
      const eff = effectiveEntitlement(r);
      const exp = experienceForPlan(eff.plan);
      licenseEntitlements[key] = {
        plan: eff.plan,
        flashcards: exp.flashcards,
        practice: exp.practice,
        test: exp.test,
        logbook: eff.logbook,
        ...meta,
      };
    } else {
      // Ramo final FECHADO (17/dez/2026, achado 05-QUI-04 do Agente 05;
      // correcção autorizada pelo proprietário às 12:31 CST): IDs fora
      // da lista conhecida e dos prefixos fam-/faa-/anac-/easa-
      // devolviam o plan cru e as colunas cruas de acesso, SEM
      // verificar expiresAt — o mesmo padrão do achado P2 do EASA
      // (12/dez). Agora aplica a MESMA régua dos outros ramos:
      // vigência por effectiveEntitlement (fail-closed — vencido cai
      // pra basic; sem relógio nunca expira) e limites SEMPRE do
      // mapeamento central experienceForPlan sobre o plano efetivo.
      const eff = effectiveEntitlement(r);
      const exp = experienceForPlan(eff.plan);
      licenseEntitlements[key] = {
        plan: eff.plan,
        flashcards: exp.flashcards,
        practice: exp.practice,
        test: exp.test,
        logbook: eff.logbook,
        ...meta,
      };
    }
  }

  // Linha ausente = basic (decisão do dono, 12/dez/2026 — caso Cleiton):
  // o modelo publicado é "toda a licença começa no gratuito", e contas
  // antigas podem não ter a linha de licenças criadas depois do registo
  // delas. Sintetizamos a experiência basic (20/2/1, logbook fechado)
  // para o cliente mostrar o gratuito em vez de "trancado". Isto NÃO
  // concede plano pago nenhum: premium continua a vir só do webhook do
  // Stripe, de admin ou de grant de validador (abaixo).
  for (const lic of ALL_LICENCE_IDS) {
    if (!licenseEntitlements[lic]) {
      const exp = experienceForPlan('basic');
      licenseEntitlements[lic] = {
        plan: 'basic',
        flashcards: exp.flashcards,
        practice: exp.practice,
        test: exp.test,
        logbook: false,
        grantedAt: null,
        planType: null,
        expiresAt: null,
        amountCents: null,
        currency: null,
        logbookExpiresAt: null,
      };
    }
  }

  // Acesso temporário de validador: grant ativo (por e-mail, sem revogação,
  // dentro do prazo) eleva todas as licenças a premium enquanto durar.
  // Admin (ADMIN_EMAILS) recebe o mesmo override — determinístico, sem
  // depender de linhas legadas no banco.
  const me = await prisma.user.findUnique({
    where: { id: userId },
    select: { email: true, createdAt: true },
  });
  let reviewer: { active: boolean; expiresAt?: string } = { active: false };
  // isAdmin EXPOSTO ao cliente (12/dez/2026): é o isSiteAdmin PURO
  // (dono ou admin concedido), derivado no servidor — nunca o
  // hasOverride, que também liga com grants de validador. Serve para
  // o preview de módulos coming_soon (EntitlementGuard/ChooserDoors);
  // a imposição a sério é sempre no servidor (rotas /api/study/*).
  const siteAdmin = await isSiteAdmin(me?.email);
  let hasOverride = siteAdmin;
  // Concessão de validador com ESCOPO por produto (extensão 3 do painel):
  // plena (legado) = override total, como sempre; com escopo = só os
  // produtos escolhidos, sintetizados abaixo sem ligar o override global.
  const grantScope = await getReviewerGrantScope(me?.email);
  if (grantScope.kind !== 'none') {
    reviewer = { active: true, expiresAt: grantScope.expiresAt.toISOString() };
    if (grantScope.kind === 'blanket') hasOverride = true;
  }

  const premiumEntry = (logbook: boolean) => ({
    plan: 'premium' as const,
    flashcards: 'unlimited' as const,
    practice: 'unlimited' as const,
    test: 'unlimited' as const,
    logbook,
    grantedAt: null,
    planType: null,
    expiresAt: null,
    amountCents: null,
    currency: null,
    logbookExpiresAt: null,
  });

  // Chaves planas de módulo por licença (a lista legada que os hubs leem).
  const MODULE_KEYS_BY_LICENCE: Record<string, string[]> = {
    regs: ['regs.core'],
    m: ['m.standard-practices', 'm.airframe', 'm.powerplant'],
    e: ['e.standard-practices', 'e.rating-avionics'],
    s: ['s.standard-practices', 's.rating-structures'],
    balloons: ['balloons.bregs'],
  };
  const pushKey = (k: string) => {
    if (!entitlements.includes(k)) entitlements.push(k);
  };

  if (hasOverride) {
    // O override de validador cobre também a linha FAM One (todos os
    // cursos) e as três provas do FAA One (desde 30/nov/2026).
    for (const lic of [
      'm', 'e', 's', 'balloons', 'regs',
      'faa-general', 'faa-airframe', 'faa-powerplant',
      'anac-basico', 'anac-cel', 'anac-gmp', 'anac-avi',
      'easa-a', 'easa-b1', 'easa-b2', 'easa-b3',
      ...FAM_COURSES.map((c) => c.product),
    ]) {
      licenseEntitlements[lic] = premiumEntry(true);
    }

    // IMPORTANTE (consistência): consumidores legados leem a lista plana
    // `entitlements` (linhas Entitlement criadas pelo fluxo antigo de
    // créditos), enquanto o restante do app lê `licenseEntitlements`.
    // Sem sintetizar a lista plana aqui, o MESMO usuário premium aparecia
    // "Unlocked" nas páginas de módulo e "Locked" nos hubs de licença.
    // Com o override, emitimos as duas visões — sempre idênticas.
    for (const lic of GRANT_LICENCE_KEYS) {
      for (const k of MODULE_KEYS_BY_LICENCE[lic]) pushKey(k);
      // A lista legada não tinha 'regs.logbook' (REGS não tem logbook
      // próprio) — manter exatamente o mesmo conjunto de chaves.
      if (lic !== 'regs') pushKey(`${lic}.logbook`);
    }
  } else if (grantScope.kind === 'scoped') {
    const p = grantScope.products;
    const withLogbook = p.has(GRANT_LOGBOOK_KEY);
    for (const lic of GRANT_LICENCE_KEYS) {
      if (!p.has(lic)) continue;
      licenseEntitlements[lic] = premiumEntry(withLogbook);
      for (const k of MODULE_KEYS_BY_LICENCE[lic]) pushKey(k);
      if (withLogbook && lic !== 'regs') pushKey(`${lic}.logbook`);
    }
    for (const course of FAM_COURSES) {
      if (p.has(course.product)) {
        licenseEntitlements[course.product] = premiumEntry(withLogbook);
      }
    }
    if (withLogbook) {
      licenseEntitlements[GRANT_LOGBOOK_KEY] = premiumEntry(true);
    }
  }

  // Linhas de produto fora do modelo de licenças (FAM One).
  // Cada curso fam-*: premium = compra (LicenseEntitlement '<produto>'
  // premium, gravado pelo webhook do Stripe) OU validador ativo OU admin.
  const products: Record<string, 'basic' | 'premium'> = {};
  for (const course of FAM_COURSES) {
    // Espelho de serverAuth.getUserAccess: cursos com accessProducts
    // (EASA M10) abrem com o premium de qualquer produto da lista.
    products[course.product] =
      courseAccessProducts(course).some(
        (p) => licenseEntitlements[p]?.plan === 'premium',
      ) || hasOverride
        ? 'premium'
        : 'basic';
  }
  // Curso demo da casa (decisão do dono, 21/dez/2026): Human Factors
  // One = premium para TODA a conta registada — espelho de
  // serverAuth.getUserAccess. O modelo antigo "founding-free"
  // (Alternative F) foi desativado na mesma decisão.
  for (const course of FAM_COURSES) {
    if (isDemoFamProduct(course.product)) products[course.product] = 'premium';
  }

  // Pacotes com compra ATIVA no histórico (WS2): é a fonte que distingue
  // "licença veio do pacote" de "licença comprada avulsa" — as linhas de
  // entitlement dos membros são idênticas nos dois casos. Meus Planos
  // (Esqueleto, estágio 3) usa isto pra marcar "via Bundle" em vez de
  // duplicar linhas. Defensivo: sem a tabela, a lista vai vazia e o
  // comportamento é o de hoje.
  let bundlesOwned: string[] = [];
  try {
    const rows = await prisma.purchase.findMany({
      where: {
        userId,
        status: 'active',
        productKey: { in: ['bundle', 'faa-bundle', 'anac-bundle', 'easa-bundle'] },
      },
      select: { productKey: true },
    });
    bundlesOwned = [...new Set(rows.map((r) => r.productKey))];
  } catch { /* tabela ausente = comportamento de hoje */ }

  return NextResponse.json({
    ok: true,
    isAdmin: siteAdmin,
    entitlements,
    licenseEntitlements,
    products,
    reviewer,
    bundlesOwned,
  });
}
