// src/lib/serverAuth.ts
//
// Server-side session + access resolution — the single source used by API
// routes that serve paid content or mutate account-owned resources.
//
// Access model (licence-first):
// - A licence is accessible when the user owns a LicenseEntitlement row for
//   it (any plan — basic is the free tier created at registration), OR when
//   the admin/reviewer override applies (same rule as /api/me/student).
// - Paid tiers (standard/premium) are granted ONLY by the Stripe webhook,
//   an admin, or an active ReviewerGrant — never by user-facing endpoints.
// - FAM One (fam-* products): each course's free modules are open to any
//   logged-in user; the rest require that course's premium tier.

import 'server-only';

import { cookies } from 'next/headers';

import { prisma } from '@/lib/prisma';
import { verifySignedSession } from '@/lib/auth';
import { isSiteAdmin } from '@/lib/siteAdmin';
import {
  GRANT_LICENCE_KEYS,
  GRANT_LOGBOOK_KEY,
  getReviewerGrantScope,
} from '@/lib/grants';
import { ALL_LICENCE_IDS, effectiveEntitlement, logbookFeaturesAllowed } from '@/lib/planEntitlements';
import { FAM_COURSES, courseAccessProducts, isFamModuleFree, type FamCourse } from '@/lib/fam/courses';
import { isDemoFamProduct } from '@/lib/fam/foundingAccess';

export type SessionUser = { id: string; email: string };

export async function getSessionUser(): Promise<SessionUser | null> {
  const raw = (await cookies()).get('ameone_session')?.value;
  const sessionId = verifySignedSession(raw);
  if (!sessionId) return null;

  const session = await prisma.session.findUnique({ where: { id: sessionId } });
  if (!session || session.expiresAt.getTime() < Date.now()) return null;

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { id: true, email: true },
  });
  return user ?? null;
}

// --- F9 (Missão 4): consolidação gradual da resolução de sessão -----------
// A sequência "cookie assinado → linha Session na BD → expiração" vivia
// copiada em ~20 sítios. Os helpers abaixo são as ÚNICAS formas novas:
//   - getSessionUser()  — devolve { id, email } (acima).
//   - getSessionUserId() — a mesma resolução, devolvendo só o userId
//     (para rotas que nunca lêem a linha User); NÃO verifica que a linha
//     User existe — exactamente como as cópias inline que substitui.
//   - getAdminUser() — getSessionUser + gate isSiteAdmin (o antigo
//     adminUser() copiado nas rotas api/admin/*).
// Variantes legítimas que FICAM (semântica própria, não são cópias):
//   - hub/server.getHubUser — devolve o perfil Hub { id, email, username };
//     a resolução da sessão delega em getSessionUserId().
//   - api/admin/admins ownerUser() — gate do DONO (isAdminEmail do env),
//     deliberadamente mais estrito que isSiteAdmin.
//   - api/admin/releases adminCheck() — distingue sessão inválida (401)
//     de falta de privilégio (403); o resultado tri-estado é a semântica.
//   - api/auth/logout — usa verifySignedSession para REVOGAR a sessão
//     (F10), não para resolver identidade.

/** Session resolution returning only the user id (no User-row lookup). */
export async function getSessionUserId(): Promise<string | null> {
  const raw = (await cookies()).get('ameone_session')?.value;
  const sessionId = verifySignedSession(raw);
  if (!sessionId) return null;

  const session = await prisma.session.findUnique({ where: { id: sessionId } });
  if (!session || session.expiresAt.getTime() < Date.now()) return null;

  return session.userId;
}

/** Logged-in site admin (session + isSiteAdmin), or null. */
export async function getAdminUser(): Promise<SessionUser | null> {
  const user = await getSessionUser();
  if (!user || !(await isSiteAdmin(user.email))) return null;
  return user;
}

export type LicenceAccess = { plan: string; logbook: boolean };

export type UserAccess = {
  user: SessionUser;
  isAdmin: boolean;
  hasOverride: boolean;
  licenseEntitlements: Record<string, LicenceAccess>;
  /** Per-course FAM One tiers, keyed by product ("fam-a220", ...). */
  famTiers: Record<string, 'basic' | 'premium'>;
};

export async function getUserAccess(user: SessionUser): Promise<UserAccess> {
  const rows = await prisma.licenseEntitlement.findMany({
    where: { userId: user.id },
    select: { licenseId: true, plan: true, logbook: true, expiresAt: true, logbookExpiresAt: true },
  });

  const LICENCES = ['m', 'e', 's', 'balloons', 'regs'];
  const licenseEntitlements: Record<string, LicenceAccess> = {};
  for (const r of rows) {
    const key = String(r.licenseId).trim().toLowerCase();
    if (LICENCES.includes(key)) {
      // Vigência: passe vencido (expiresAt no passado) cai pra basic.
      // Linhas sem relógio (null) nunca expiram. FAM One: mesma régua
      // desde 29/nov/2026 (decisão do dono: validade de 12 meses) — o
      // ramo fam-* abaixo aplica effectiveEntitlement igual às licenças.
      const eff = effectiveEntitlement(r);
      licenseEntitlements[key] = { plan: eff.plan, logbook: eff.logbook };
    } else if (key.startsWith('fam-')) {
      // FAM One com vigência: compra vencida (12 meses) cai pra basic —
      // o curso volta a mostrar só os módulos gratuitos.
      const eff = effectiveEntitlement(r);
      licenseEntitlements[key] = { plan: eff.plan, logbook: eff.logbook };
    } else if (key.startsWith('faa-')) {
      // FAA One (30/nov/2026): mesma régua de vigência das licenças —
      // passe vencido (único 12 meses / mensal pelo período) cai pra basic.
      const eff = effectiveEntitlement(r);
      licenseEntitlements[key] = { plan: eff.plan, logbook: eff.logbook };
    } else if (key.startsWith('anac-')) {
      // ANAC One (30/nov/2026): idem — mesma régua de vigência.
      const eff = effectiveEntitlement(r);
      licenseEntitlements[key] = { plan: eff.plan, logbook: eff.logbook };
    } else if (key.startsWith('easa-')) {
      // EASA One (12/dez/2026, achado P2 da auditoria independente do
      // Agente 05): as linhas easa-* caíam no else final e devolviam o
      // plan cru, SEM verificar expiresAt — um passe EASA vencido
      // ficaria premium para sempre. Mesma régua faa-/anac-.
      const eff = effectiveEntitlement(r);
      licenseEntitlements[key] = { plan: eff.plan, logbook: eff.logbook };
    } else {
      // Ramo final FECHADO (17/dez/2026, achado 05-QUI-04 do Agente 05;
      // correcção autorizada pelo proprietário às 12:31 CST): IDs fora
      // da lista conhecida e dos prefixos fam-/faa-/anac-/easa- caíam
      // aqui e devolviam o plan cru, SEM verificar expiresAt — foi
      // exactamente assim que o achado P2 do EASA (12/dez) aconteceu:
      // um prefixo novo no checkout antes de o resolvedor o conhecer
      // ficaria premium para sempre, em silêncio. Agora o ramo final
      // aplica a MESMA régua de vigência (effectiveEntitlement,
      // fail-closed): ID desconhecido ou vencido resolve pela régua
      // geral — vencido cai pra basic; linha sem relógio (null) nunca
      // expira, como nas licenças.
      const eff = effectiveEntitlement(r);
      licenseEntitlements[key] = { plan: eff.plan, logbook: eff.logbook };
    }
  }

  // Linha ausente = basic (12/dez/2026): contas antigas podem não ter a
  // linha de uma licença criada depois do registo delas. O modelo
  // publicado é "toda a licença começa no gratuito", por isso a
  // ausência sintetiza basic (logbook fechado) em vez de trancar o
  // módulo. Compras/planos existentes nunca são tocados.
  for (const lic of ALL_LICENCE_IDS) {
    if (!licenseEntitlements[lic]) {
      licenseEntitlements[lic] = { plan: 'basic', logbook: false };
    }
  }

  const isAdmin = await isSiteAdmin(user.email);
  let hasOverride = isAdmin;
  // Concessão de validador com ESCOPO por produto (extensão 3 do painel):
  // plena (legado, products NULL) destrava tudo como sempre; com escopo,
  // destrava só os produtos escolhidos pelo dono — e NÃO liga o
  // hasOverride global (que é ferramenta de validador pleno).
  const grantScope = await getReviewerGrantScope(user.email);
  if (grantScope.kind === 'blanket') hasOverride = true;

  if (hasOverride) {
    for (const lic of ['m', 'e', 's', 'balloons', 'regs', 'english', 'math', 'metrology', 'faa-general', 'faa-airframe', 'faa-powerplant', 'anac-basico', 'anac-cel', 'anac-gmp', 'anac-avi', 'easa-a', 'easa-b1', 'easa-b2', 'easa-b3']) {
      licenseEntitlements[lic] = { plan: 'premium', logbook: true };
    }
    for (const course of FAM_COURSES) {
      licenseEntitlements[course.product] = { plan: 'premium', logbook: true };
    }
  } else if (grantScope.kind === 'scoped') {
    const p = grantScope.products;
    const withLogbook = p.has(GRANT_LOGBOOK_KEY);
    for (const lic of GRANT_LICENCE_KEYS) {
      if (p.has(lic)) {
        licenseEntitlements[lic] = { plan: 'premium', logbook: withLogbook };
      }
    }
    for (const course of FAM_COURSES) {
      if (p.has(course.product)) {
        licenseEntitlements[course.product] = { plan: 'premium', logbook: withLogbook };
      }
    }
    if (withLogbook) {
      licenseEntitlements[GRANT_LOGBOOK_KEY] = { plan: 'premium', logbook: true };
    }
  }

  // Curso demo da casa (decisões do dono, 21/dez/2026, 02:19–02:22):
  // Human Factors One é a demo permanente — TODA a conta registada
  // (nova ou existente) tem o entitlement do curso por omissão, sem
  // ativação nem compra, e ele aparece liberado na home/casa/Meu
  // Hangar. O visitante anónimo estuda o mesmo curso na superfície
  // pública /demo/human-factors-one. O modelo antigo "founding-free"
  // (Alternative F) foi desativado na mesma decisão: os outros 6
  // cursos Training fecharam e exigem o premium do próprio produto.
  // Ver src/lib/fam/foundingAccess.ts.
  for (const course of FAM_COURSES) {
    if (isDemoFamProduct(course.product) && licenseEntitlements[course.product]?.plan !== 'premium') {
      licenseEntitlements[course.product] = {
        plan: 'premium',
        logbook: licenseEntitlements[course.product]?.logbook ?? false,
      };
    }
  }

  const famTiers: Record<string, 'basic' | 'premium'> = {};
  for (const course of FAM_COURSES) {
    // Cursos incluídos em vários passes (accessProducts — EASA M10,
    // 21/dez/2026): premium de QUALQUER produto da lista abre o curso.
    // Sem accessProducts, a lista é [product] e a régua é a de sempre.
    // Todas as portas que lêem famTiers[course.product] (lições,
    // perguntas, progresso, final, revisão) herdam esta derivação.
    famTiers[course.product] = courseAccessProducts(course).some(
      (p) => licenseEntitlements[p]?.plan === 'premium',
    )
      ? 'premium'
      : 'basic';
  }

  return { user, isAdmin, hasOverride, licenseEntitlements, famTiers };
}

/** Mirror of canAccessModuleFromState (client) — server edition. */
export function canAccessModule(access: UserAccess, moduleKey: string): boolean {
  const raw = String(moduleKey ?? '').trim().toLowerCase().replace(/_/g, '-');
  const [licenseId, moduleId] = raw.includes('.') ? raw.split('.') : [raw, ''];
  const exp =
    access.licenseEntitlements[licenseId] ??
    ((ALL_LICENCE_IDS as readonly string[]).includes(licenseId)
      ? { plan: 'basic', logbook: false }
      : undefined);
  if (!exp) return false;
  // Logbook module (correção do dono, 12/dez/2026): a PÁGINA e os
  // REGISTOS são do gratuito — toda a conta registada abre o logbook
  // e regista tarefas. A flag `logbook` já NÃO abre a porta; ela
  // destrava as FUNÇÕES do passe (impressão, signatários e pedidos
  // de assinatura) — ver canUseLogbookFeatures abaixo.
  if (moduleId === 'logbook') return true;
  return true;
}

/**
 * Funções do logbook que exigem passe (correção do dono, 12/dez/2026):
 * imprimir, adicionar o mecânico signatário (endorser) e pedir
 * assinaturas. Vale a flag `logbook` da licença DESSE logbook (o
 * passe da própria licença acende-a na sua linha; a compra avulsa
 * do logbook acende-a em TODAS as linhas, no webhook) OU a linha de
 * produto 'logbook' de um grant com escopo. Um passe de OUTRA
 * licença não destrava as funções deste logbook (furo corrigido
 * 22/dez/2026 — a régua pura é logbookFeaturesAllowed, em
 * planEntitlements.ts). Registar tarefas NÃO passa por aqui — é do
 * gratuito.
 */
export function canUseLogbookFeatures(
  access: UserAccess,
  licenceId?: string | null,
): boolean {
  return logbookFeaturesAllowed(access.licenseEntitlements, licenceId);
}

/** Mensagem única das rotas quando o basic tenta uma função do passe. */
export const LOGBOOK_FEATURES_LOCKED_ERROR =
  'Printing, signatories and signature requests are included with a pass (or the standalone Logbook plan) — the free tier records entries only';

export function canAccessFamModule(
  access: UserAccess,
  course: FamCourse,
  moduleNum: number,
): boolean {
  // Curso demo (HF1): aberto a qualquer conta (o entitlement nasce
  // com a conta em getUserAccess; a regra fica explícita aqui também
  // para a fonte ser única). Módulos grátis 0–1 fecharam a
  // 21/dez/2026 — isFamModuleFree é sempre falso.
  if (isDemoFamProduct(course.product)) return true;
  return (
    isFamModuleFree(course, moduleNum) || access.famTiers[course.product] === 'premium'
  );
}

/** A logbook is manageable only by the user it is bound to. */
export async function getOwnedLogbook(userId: string, logbookId: string) {
  const logbook = await prisma.logbook.findUnique({ where: { id: logbookId } });
  if (!logbook) return { logbook: null, owned: false };
  return { logbook, owned: logbook.userId === userId };
}
