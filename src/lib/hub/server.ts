import 'server-only';
import { cookies } from 'next/headers';

import { prisma } from '@/lib/prisma';
import { verifySignedSession } from '@/lib/auth';
import { isAdminEmail } from '@/lib/adminAuth';
import { hasActiveAdminGrant } from '@/lib/siteAdmin';
import { hasBlanketReviewerGrant } from '@/lib/grants';
import {
  HUB_CONVERTED_AUTHOR_POINTS,
  HUB_CONVERTED_REPORTER_POINTS,
  HUB_CREDIT_CENTS_PER_POINT,
  HUB_POINTS_PER_VALIDATION,
  HUB_SPECIALIST_THRESHOLD,
  hubAircraftShortLabel,
} from '@/lib/hub/constants';
import { getHubAircraftLabels } from '@/lib/hub/aircraft';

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

/**
 * Grant de validador PLENO ativo (moderador fundador) para um e-mail.
 * Desde a extensão 3 do painel (escopo por produto), só a concessão
 * PLENA (products NULL, o formato legado) dá status de fundador —
 * concessão com escopo destrava produtos, não poderes de moderação.
 */
export async function hasActiveReviewerGrant(email: string): Promise<boolean> {
  return hasBlanketReviewerGrant(email);
}

/** Nomeação de moderador do Hub ativa (tabela HubModerator). */
export async function hasActiveModeratorAppointment(userId: string): Promise<boolean> {
  try {
    const row = await prisma.hubModerator.findFirst({
      where: { userId, revokedAt: null },
      select: { id: true },
    });
    return !!row;
  } catch {
    return false; // tabela ainda não existe (SQL de produção pendente)
  }
}

/**
 * Aeronaves onde o usuário é Especialista DESIGNADO pelo dono
 * (tabela HubSpecialistGrant, casamento por e-mail como o ReviewerGrant).
 * Designação e conquista se somam: os direitos são os mesmos.
 */
export async function getGrantedSpecialistAircraft(email: string): Promise<string[]> {
  try {
    const rows = await prisma.hubSpecialistGrant.findMany({
      where: {
        email: email.toLowerCase(),
        revokedAt: null,
        OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }],
      },
      select: { aircraft: true },
    });
    return [...new Set(rows.map((r) => r.aircraft))];
  } catch {
    return []; // tabela ainda não existe (SQL de produção pendente)
  }
}

export type HubProfile = {
  validatedTotal: number; // validações finais ativas (não anuladas) recebidas
  validatedByAircraft: Record<string, number>;
  specialistAircraft: string[]; // slugs onde é Aircraft Specialist (conquistado OU designado — direitos idênticos)
  earnedSpecialistAircraft: string[]; // só o caminho conquistado (5 validações)
  grantedSpecialistAircraft: string[]; // só designações ativas do dono
  pointsBalance: number; // saldo do ledger (prêmios − estornos − baixas)
  couponCreditCents: number; // saldo de pontos convertido − cupons já emitidos
  couponIssuedCents: number;
  postsCount: number;
  isAdmin: boolean;
  isFoundingModerator: boolean; // grant ativo ou admin (os fundadores)
  isModerator: boolean; // fundador OU moderador nomeado (poderes de moderação)
};

/**
 * Perfil do Hub calculado a partir das tabelas (sem estado duplicado):
 * nível, badges por aeronave, pontos (ledger) e crédito de cupom.
 */
export async function getHubProfile(user: HubUser): Promise<HubProfile> {
  const [validations, ledgerAgg, issuedAgg, postsCount, founding, appointed, grantedAircraft, dbAdmin] = await Promise.all([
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
    hasActiveModeratorAppointment(user.id),
    getGrantedSpecialistAircraft(user.email),
    hasActiveAdminGrant(user.email),
  ]);

  const validatedByAircraft: Record<string, number> = {};
  for (const v of validations) {
    const a = v.post.aircraft;
    validatedByAircraft[a] = (validatedByAircraft[a] ?? 0) + 1;
  }
  const earnedSpecialistAircraft = Object.entries(validatedByAircraft)
    .filter(([, n]) => n >= HUB_SPECIALIST_THRESHOLD)
    .map(([slug]) => slug);
  // Designado e conquistado têm exatamente os mesmos direitos: a lista
  // que TODOS os consumidores leem (validação, resolver, pins) é a união.
  const specialistAircraft = [...new Set([...earnedSpecialistAircraft, ...grantedAircraft])];

  const pointsBalance = ledgerAgg._sum.delta ?? 0;
  const couponIssuedCents = issuedAgg._sum.amountCents ?? 0;
  // Baixas de cupom já entram no ledger como delta negativo (COUPON_ISSUED),
  // então o saldo de pontos já reflete o gasto; o crédito disponível é o
  // saldo convertido, nunca abaixo de zero.
  const couponCreditCents = Math.max(0, pointsBalance * HUB_CREDIT_CENTS_PER_POINT);

  const isAdmin = isAdminEmail(user.email) || dbAdmin;
  const isFoundingModerator = isAdmin || founding;
  return {
    validatedTotal: validations.length,
    validatedByAircraft,
    specialistAircraft,
    earnedSpecialistAircraft,
    grantedSpecialistAircraft: grantedAircraft,
    pointsBalance,
    couponCreditCents,
    couponIssuedCents,
    postsCount,
    isAdmin,
    isFoundingModerator,
    isModerator: isFoundingModerator || appointed,
  };
}

export type HubLobbyActivity = {
  /** Discussão mais recente do Hub (qualquer autor) — o aperitivo do cartão. */
  latest: { title: string; aircraftLabel: string; at: string } | null;
  /**
   * Instantes (ISO) dos posts recentes de OUTROS autores (janela de 30
   * dias, teto de 200) — o cliente conta quantos são posteriores à
   * última visita do usuário ao Hub (marcador local) e acende o selo.
   */
  recentAts: string[];
};

/**
 * Actividade do Hub pra porta do saguão (Charles, 2026-12-02): os posts
 * estavam invisíveis — "se postarem ninguém vê, fica escondido dentro
 * do cartão do Hub". O cartão passa a mostrar selo de novidades +
 * título da discussão mais recente, estilo WhatsApp, pra puxar o
 * clique por curiosidade. Só posts REAIS e visíveis: o HubPost não tem
 * estado oculto/pendente — tudo o que existe na tabela é o que as
 * listagens do Hub mostram (sinalização é só sinal; moderação não
 * esconde post). Falha de banco degrada pra "sem actividade" — o
 * saguão nunca quebra por causa do selo.
 */
export async function getHubLobbyActivity(userId: string): Promise<HubLobbyActivity> {
  try {
    const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const [latest, recent] = await Promise.all([
      prisma.hubPost.findFirst({
        orderBy: { createdAt: 'desc' },
        select: { title: true, aircraft: true, createdAt: true },
      }),
      prisma.hubPost.findMany({
        where: { createdAt: { gte: since }, authorId: { not: userId } },
        orderBy: { createdAt: 'desc' },
        take: 200,
        select: { createdAt: true },
      }),
    ]);
    if (!latest) return { latest: null, recentAts: [] };
    const labels = await getHubAircraftLabels();
    return {
      latest: {
        title: latest.title,
        aircraftLabel: labels[latest.aircraft] ?? hubAircraftShortLabel(latest.aircraft),
        at: latest.createdAt.toISOString(),
      },
      recentAts: recent.map((r) => r.createdAt.toISOString()),
    };
  } catch {
    return { latest: null, recentAts: [] };
  }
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
  profile: Pick<HubProfile, 'isAdmin' | 'isFoundingModerator' | 'isModerator' | 'validatedTotal' | 'specialistAircraft'>,
  opts?: { aircraft?: string; labels?: Record<string, string> },
): HubPinDescriptor[] {
  const label = (slug: string) => opts?.labels?.[slug] ?? hubAircraftShortLabel(slug);
  const pins: HubPinDescriptor[] = [];

  if (profile.isAdmin) pins.push({ kind: 'admin' });
  else if (profile.isFoundingModerator) pins.push({ kind: 'founding' });
  else if (profile.isModerator) pins.push({ kind: 'moderator' });

  if (opts?.aircraft) {
    if (profile.specialistAircraft.includes(opts.aircraft)) {
      pins.push({ kind: 'specialist', aircraft: label(opts.aircraft) });
    } else if (profile.validatedTotal >= 1) {
      pins.push({ kind: 'contributor' });
    } else {
      pins.push({ kind: 'beginner' });
    }
    return pins;
  }

  if (profile.specialistAircraft.length > 0) {
    for (const slug of profile.specialistAircraft) {
      pins.push({ kind: 'specialist', aircraft: label(slug) });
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
export type ValidateBlockCode = 'own' | 'replied' | 'role' | 'reporter';

export async function canValidatePost(
  user: HubUser,
  profile: HubProfile,
  post: { authorId: string; aircraft: string; reporterId?: string | null },
  replierIds: string[],
): Promise<{ ok: boolean; reason?: string; reasonCode?: ValidateBlockCode }> {
  if (post.authorId === user.id) {
    return { ok: false, reason: 'You cannot validate your own post.', reasonCode: 'own' };
  }
  if (post.reporterId && post.reporterId === user.id) {
    // Quem trouxe o caso ganha 1 ponto se a solução for validada (4+1) —
    // validar o próprio caso seria validar o próprio prêmio.
    return {
      ok: false,
      reason: 'You reported this case, so you cannot validate its solution.',
      reasonCode: 'reporter',
    };
  }
  if (replierIds.includes(user.id)) {
    return {
      ok: false,
      reason: 'You replied to this post, so you cannot validate it.',
      reasonCode: 'replied',
    };
  }
  if (profile.isModerator) return { ok: true };
  if (profile.specialistAircraft.includes(post.aircraft)) return { ok: true };
  return {
    ok: false,
    reason: 'Only a moderator or an Aircraft Specialist of this aircraft can give the final validation.',
    reasonCode: 'role',
  };
}

// =====================================================================
// PONTO DE DECISÃO — Pergunta → Solução e a divisão 4+1
// (Charles, 2026-11-29 — TODA a regra de autoria/prêmio da conversão
// mora aqui; se um dia ele mudar de ideia, é só este bloco que muda.)
//
// 1. AUTORIA: a solução convertida nasce no nome de QUEM RESPONDEU com
//    o conserto (autor da resposta marcada como "a que funcionou").
//    Quem PERGUNTOU fica registrado como relator do caso (reporterId).
// 2. PRÊMIO: pergunta não gera ponto; marca "funcionou" é só sinal.
//    Na VALIDAÇÃO FINAL de uma solução CONVERTIDA, os 5 pontos se
//    dividem: 4 pro autor da solução + 1 pro relator — "sem a pergunta
//    não teria a resposta". Os dois prêmios nascem só na validação, na
//    mesma transação, e o teto mensal de eventos pontuados (5/mês)
//    vale pra cada recebedor separadamente.
// 3. Solução DIRETA (não convertida): 5 pontos inteiros pro autor.
// =====================================================================

export function hubSolutionAuthorFromQuestion(
  question: { authorId: string },
  winningReply: { authorId: string },
): { authorId: string; reporterId: string } {
  return { authorId: winningReply.authorId, reporterId: question.authorId };
}

export function hubValidationAwards(args: {
  isConverted: boolean;
  authorPointedThisMonth: number;
  reporterPointedThisMonth: number;
  monthlyCap: number;
}): { authorPoints: number; reporterPoints: number } {
  if (!args.isConverted) {
    return {
      authorPoints:
        args.authorPointedThisMonth >= args.monthlyCap ? 0 : HUB_POINTS_PER_VALIDATION,
      reporterPoints: 0,
    };
  }
  return {
    authorPoints:
      args.authorPointedThisMonth >= args.monthlyCap ? 0 : HUB_CONVERTED_AUTHOR_POINTS,
    reporterPoints:
      args.reporterPointedThisMonth >= args.monthlyCap ? 0 : HUB_CONVERTED_REPORTER_POINTS,
  };
}

/**
 * Escada de privilégios (Charles, 2026-11-29) — quem mexe numa PERGUNTA:
 * - Marcar/desmarcar a resposta que funcionou (resolver/reabrir): quem
 *   perguntou, moderador (fundador ou nomeado) ou Especialista DAQUELA
 *   aeronave.
 * - Publicar como solução: quem perguntou ou moderador.
 */
export function canResolveQuestion(
  user: HubUser,
  profile: Pick<HubProfile, 'isModerator' | 'specialistAircraft'>,
  post: { authorId: string; aircraft: string },
): boolean {
  return (
    post.authorId === user.id ||
    profile.isModerator ||
    profile.specialistAircraft.includes(post.aircraft)
  );
}

export function canPublishAsSolution(
  user: HubUser,
  profile: Pick<HubProfile, 'isModerator'>,
  post: { authorId: string },
): boolean {
  return post.authorId === user.id || profile.isModerator;
}
