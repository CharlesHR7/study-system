import 'server-only';
import { cookies } from 'next/headers';

import { prisma } from '@/lib/prisma';
import { verifySignedSession } from '@/lib/auth';
import { isAdminEmail } from '@/lib/adminAuth';
import {
  HUB_CREDIT_CENTS_PER_POINT,
  HUB_SPECIALIST_THRESHOLD,
  hubAircraftShortLabel,
} from '@/lib/hub/constants';

export type HubUser = {
  id: string;
  email: string;
  username: string | null;
};

export function hubDisplayName(u: { email: string; username: string | null }): string {
  return u.username?.trim() || u.email.split('@')[0];
}

/** Usuário logado a partir do cookie de sessão assinado (mesmo padrão do feedback). */
export async function getHubUser(): Promise<HubUser | null> {
  const raw = (await cookies()).get('ameone_session')?.value;
  const sessionId = verifySignedSession(raw);
  if (!sessionId) return null;
  const session = await prisma.session.findUnique({ where: { id: sessionId } });
  if (!session || session.expiresAt.getTime() < Date.now()) return null;
  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  if (!user) return null;
  return { id: user.id, email: user.email, username: user.username };
}

/** Grant de validador ativo (moderador fundador) para um e-mail. */
export async function hasActiveReviewerGrant(email: string): Promise<boolean> {
  const grant = await prisma.reviewerGrant.findFirst({
    where: {
      email: email.toLowerCase(),
      revokedAt: null,
      expiresAt: { gt: new Date() },
    },
    select: { id: true },
  });
  return !!grant;
}

export type HubProfile = {
  validatedTotal: number; // validações finais ativas (não anuladas) recebidas
  validatedByAircraft: Record<string, number>;
  specialistAircraft: string[]; // slugs onde é Aircraft Specialist
  pointsBalance: number; // saldo do ledger (prêmios − estornos − baixas)
  couponCreditCents: number; // saldo de pontos convertido − cupons já emitidos
  couponIssuedCents: number;
  postsCount: number;
  isAdmin: boolean;
  isFoundingModerator: boolean; // grant ativo ou admin
};

/**
 * Perfil do Hub calculado a partir das tabelas (sem estado duplicado):
 * nível, badges por aeronave, pontos (ledger) e crédito de cupom.
 */
export async function getHubProfile(user: HubUser): Promise<HubProfile> {
  const [validations, ledgerAgg, issuedAgg, postsCount, founding] = await Promise.all([
    prisma.hubValidation.findMany({
      where: { post: { authorId: user.id }, annulledAt: null },
      select: { post: { select: { aircraft: true } } },
    }),
    prisma.hubPointsLedger.aggregate({
      where: { userId: user.id },
      _sum: { delta: true },
    }),
    prisma.hubCouponIssuance.aggregate({
      where: { userId: user.id },
      _sum: { amountCents: true },
    }),
    prisma.hubPost.count({ where: { authorId: user.id } }),
    hasActiveReviewerGrant(user.email),
  ]);

  const validatedByAircraft: Record<string, number> = {};
  for (const v of validations) {
    const a = v.post.aircraft;
    validatedByAircraft[a] = (validatedByAircraft[a] ?? 0) + 1;
  }
  const specialistAircraft = Object.entries(validatedByAircraft)
    .filter(([, n]) => n >= HUB_SPECIALIST_THRESHOLD)
    .map(([slug]) => slug);

  const pointsBalance = ledgerAgg._sum.delta ?? 0;
  const couponIssuedCents = issuedAgg._sum.amountCents ?? 0;
  // Baixas de cupom já entram no ledger como delta negativo (COUPON_ISSUED),
  // então o saldo de pontos já reflete o gasto; o crédito disponível é o
  // saldo convertido, nunca abaixo de zero.
  const couponCreditCents = Math.max(0, pointsBalance * HUB_CREDIT_CENTS_PER_POINT);

  const isAdmin = isAdminEmail(user.email);
  return {
    validatedTotal: validations.length,
    validatedByAircraft,
    specialistAircraft,
    pointsBalance,
    couponCreditCents,
    couponIssuedCents,
    postsCount,
    isAdmin,
    isFoundingModerator: isAdmin || founding,
  };
}

/**
 * Descritores de pin de nível (serializáveis) a partir do perfil:
 * papel (admin × moderador fundador) + nível da escada real
 * (Beginner → Contributor → Aircraft Specialist por aeronave).
 * Com `aircraft`, o pin de especialista é o DAQUELA aeronave (ou o
 * nível base, se o autor não for especialista nela).
 */
export type HubPinDescriptor = import('@/lib/hub/constants').HubPinDescriptor;

export function hubPinDescriptors(
  profile: Pick<HubProfile, 'isAdmin' | 'isFoundingModerator' | 'validatedTotal' | 'specialistAircraft'>,
  opts?: { aircraft?: string },
): HubPinDescriptor[] {
  const pins: HubPinDescriptor[] = [];

  if (profile.isAdmin) pins.push({ kind: 'admin' });
  else if (profile.isFoundingModerator) pins.push({ kind: 'founding' });

  if (opts?.aircraft) {
    if (profile.specialistAircraft.includes(opts.aircraft)) {
      pins.push({ kind: 'specialist', aircraft: hubAircraftShortLabel(opts.aircraft) });
    } else if (profile.validatedTotal >= 1) {
      pins.push({ kind: 'contributor' });
    } else {
      pins.push({ kind: 'beginner' });
    }
    return pins;
  }

  if (profile.specialistAircraft.length > 0) {
    for (const slug of profile.specialistAircraft) {
      pins.push({ kind: 'specialist', aircraft: hubAircraftShortLabel(slug) });
    }
  } else if (profile.validatedTotal >= 1) {
    pins.push({ kind: 'contributor' });
  } else {
    pins.push({ kind: 'beginner' });
  }
  return pins;
}

/**
 * Quem pode dar a validação final num post:
 * admin, moderador fundador (grant ativo) ou Aircraft Specialist DAQUELA
 * aeronave. Anti-esquema: nunca o autor do post, nunca quem respondeu nele.
 */
export type ValidateBlockCode = 'own' | 'replied' | 'role';

export async function canValidatePost(
  user: HubUser,
  profile: HubProfile,
  post: { authorId: string; aircraft: string },
  replierIds: string[],
): Promise<{ ok: boolean; reason?: string; reasonCode?: ValidateBlockCode }> {
  if (post.authorId === user.id) {
    return { ok: false, reason: 'You cannot validate your own post.', reasonCode: 'own' };
  }
  if (replierIds.includes(user.id)) {
    return {
      ok: false,
      reason: 'You replied to this post, so you cannot validate it.',
      reasonCode: 'replied',
    };
  }
  if (profile.isFoundingModerator) return { ok: true };
  if (profile.specialistAircraft.includes(post.aircraft)) return { ok: true };
  return {
    ok: false,
    reason: 'Only a moderator or an Aircraft Specialist of this aircraft can give the final validation.',
    reasonCode: 'role',
  };
}
