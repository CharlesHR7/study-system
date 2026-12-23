// src/lib/notifications.ts
import 'server-only';

import { prisma } from '@/lib/prisma';

// Caixa de notificações do app — leitura. Nasce alimentada pelos
// eventos da fila de validação do Hub (ver lib/hub/queue.ts). Tudo
// degrada pra vazio enquanto a tabela não existe em produção.

export type NotificationItem = {
  id: string;
  kind: string;
  postId: string | null;
  aircraft: string | null;
  title: string;
  params: NotificationParams | null;
  createdAt: Date;
  readAt: Date | null;
};

// ─── Mensagens por MODELO no idioma do leitor (dono, 3/dez/2026) ────
// As mensagens que o SISTEMA gera a partir de um modelo (boas-vindas,
// medalha de mérito) guardam chave + parâmetros em `params` (JSON) e a
// caixa RENDERIZA o texto na língua seleccionada por quem lê (i18n no
// cliente, NotificationList) — deixam de depender do snapshot em
// inglês. O snapshot (title) continua a ser gravado e é o FALLBACK:
// linhas antigas sem params mostram o snapshot, tal e qual. Textos
// livres de humanos nunca são traduzidos: o título de um post do Hub /
// tópico do fórum (hub_queue / forum_reply) é conteúdo do autor. A
// novidade composta no painel admin (release) é o caso especial: pode
// ganhar params, mas SÓ com o DESTINO do botão no fim da mensagem
// ({tpl:'release', target}) — o texto continua a ser o snapshot do
// autor, nunca renderizado a partir de modelo.
// O aviso de PERGUNTA NOVA à moderação (forum_new, 3/dez/2026) é o
// híbrido deliberado: a MOLDURA é texto da casa e lê-se na língua do
// leitor, mas carrega dentro dos params o título do tópico — texto do
// autor, reproduzido tal e qual, nunca traduzido.
// O aviso de REPORT TRATADO (feedback_handled, dono 3/dez/2026) é o
// mesmo híbrido: a moldura lê-se na língua de quem reportou e a
// RESOLUÇÃO viaja nos params como texto de quem tratou — tal e qual,
// nunca traduzida.
export type NotificationParams =
  | { tpl: 'welcome' }
  | {
      tpl: 'merit';
      world: string;
      mk: 'exam' | 'question' | 'exam_result';
      first: boolean;
      pos: number | null;
    }
  | {
      tpl: 'course_medal';
      course: string;
      tier: 'latao' | 'bronze' | 'prata' | 'ouro';
      first: boolean;
      pos: number | null;
    }
  | { tpl: 'forum_new'; board: string; title: string; topicId: string }
  | { tpl: 'feedback_handled'; questionId?: string; resolution?: string }
  | { tpl: 'support_reply'; ref: string; body: string }
  | { tpl: 'dispute_opened' }
  | { tpl: 'dispute_won' }
  | { tpl: 'dispute_lost' }
  | { tpl: 'release'; target?: string };

export function serializeNotificationParams(p: NotificationParams): string {
  return JSON.stringify(p);
}

/** Parse defensivo: qualquer coisa fora dos modelos conhecidos → null
 *  (a leitura cai no snapshot). Nunca lança. */
export function parseNotificationParams(raw: string | null | undefined): NotificationParams | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as Record<string, unknown>;
    if (v.tpl === 'welcome') return { tpl: 'welcome' };
    if (
      v.tpl === 'merit' &&
      typeof v.world === 'string' &&
      (v.mk === 'exam' || v.mk === 'question' || v.mk === 'exam_result')
    ) {
      return {
        tpl: 'merit',
        world: v.world,
        mk: v.mk,
        first: v.first === true,
        pos: typeof v.pos === 'number' && Number.isFinite(v.pos) ? v.pos : null,
      };
    }
    if (
      v.tpl === 'course_medal' &&
      typeof v.course === 'string' &&
      (v.tier === 'latao' || v.tier === 'bronze' || v.tier === 'prata' || v.tier === 'ouro')
    ) {
      return {
        tpl: 'course_medal',
        course: v.course,
        tier: v.tier,
        first: v.first === true,
        pos: typeof v.pos === 'number' && Number.isFinite(v.pos) ? v.pos : null,
      };
    }
    if (
      v.tpl === 'forum_new' &&
      typeof v.board === 'string' &&
      typeof v.title === 'string' &&
      typeof v.topicId === 'string'
    ) {
      return { tpl: 'forum_new', board: v.board, title: v.title, topicId: v.topicId };
    }
    if (v.tpl === 'feedback_handled') {
      // Moldura da casa + texto livre de quem tratou (resolução) e o id
      // da questão reportada — ambos reproduzidos tal e qual na caixa.
      // Campos com tipo errado são descartados, nunca inventados.
      return {
        tpl: 'feedback_handled',
        questionId:
          typeof v.questionId === 'string' && v.questionId ? v.questionId.slice(0, 80) : undefined,
        resolution:
          typeof v.resolution === 'string' && v.resolution ? v.resolution.slice(0, 300) : undefined,
      };
    }
    if (v.tpl === 'support_reply' && typeof v.ref === 'string' && typeof v.body === 'string') {
      // Resposta do dono num caso da caixa de suporte (22/dez/2026):
      // a moldura lê-se na língua do cliente; o corpo é o texto do
      // dono, tal e qual. O destino (o caso) viaja no postId da linha.
      return { tpl: 'support_reply', ref: v.ref.slice(0, 20), body: v.body.slice(0, 5000) };
    }
    if (v.tpl === 'dispute_opened') return { tpl: 'dispute_opened' };
    if (v.tpl === 'dispute_won') return { tpl: 'dispute_won' };
    if (v.tpl === 'dispute_lost') return { tpl: 'dispute_lost' };
    if (v.tpl === 'release') {
      // Só o destino viaja nos params; destino inválido é descartado
      // (a leitura cai no destino habitual da novidade).
      return { tpl: 'release', target: isValidReleaseTarget(v.target) ? v.target : undefined };
    }
    return null;
  } catch {
    return null;
  }
}

type AppNotificationCreateData = {
  id?: string;
  userId: string;
  kind: string;
  postId?: string | null;
  aircraft?: string | null;
  title: string;
  params?: NotificationParams | null;
};

/**
 * Cria uma notificação tolerando a coluna `params` ainda não existir
 * em produção (o *-prod.sql é passo do dono): tenta COM params e, se a
 * escrita falhar, repete SEM eles — a mensagem é entregue com o
 * snapshot, como até aqui, e passa a renderizar localizada assim que
 * a coluna existir e novas linhas forem escritas. Lança só se as duas
 * tentativas falharem (quem chama decide o fail-soft, como até aqui).
 */
export async function createAppNotification(data: AppNotificationCreateData): Promise<void> {
  const { params, ...rest } = data;
  if (params) {
    try {
      await prisma.appNotification.create({
        data: { ...rest, params: serializeNotificationParams(params) },
      });
      return;
    } catch {
      /* coluna params ainda não existe em produção — repete sem ela */
    }
  }
  await prisma.appNotification.create({ data: rest });
}

// Boas-vindas da caixa de correspondência (Charles, 2/dez/2026): quem
// NUNCA RECEBEU A BOAS-VINDAS encontra UMA mensagem de boas-vindas à
// espera — o critério é a existência da própria boas-vindas, não a
// caixa vazia (um usuário antigo com avisos do Hub também a recebe).
// O snapshot fica em inglês (fallback), mas a linha nasce com
// params {tpl:'welcome'}: a caixa mostra a versão no idioma do leitor
// (ntWelcomeBody, dono 3/dez/2026).
const WELCOME_TITLE =
  'Welcome to Hangar 101! This is your mailbox — house notices, Hub validation updates and your merit badges will arrive here. At the end of this message you will find a link to see how the site works.';

/**
 * Semeia a boas-vindas se — e só se — a linha de boas-vindas daquele
 * usuário ainda não existe (verificação direta pela chave primária
 * determinística `welcome_<userId>`). A verificação NÃO exclui linhas
 * apagadas (exclusão suave): quem apagou a boas-vindas não a volta a
 * receber. Uma única vez por usuário, à
 * prova de corridas: duas chamadas simultâneas podem passar as duas
 * na verificação, mas só uma grava — a outra bate na PK e é engolida.
 * Fail-soft: nunca quebra o fluxo (e enquanto a tabela não existe em
 * produção, degrada pra nada).
 */
export async function ensureWelcomeNotification(userId: string): Promise<void> {
  try {
    const welcomeId = `welcome_${userId}`;
    const existing = await prisma.appNotification.findUnique({
      where: { id: welcomeId },
      select: { id: true },
    });
    if (existing) return;
    await createAppNotification({
      id: welcomeId,
      userId,
      kind: 'welcome',
      title: WELCOME_TITLE,
      params: { tpl: 'welcome' },
    });
  } catch {
    /* boas-vindas nunca quebram o fluxo */
  }
}

// ─── Aviso a quem reportou: "o teu report foi tratado" ─────────────
// Decisão do dono (3/dez/2026): ao marcar um feedback como tratado
// (PATCH /api/feedback, NEW → DONE), o AUTOR do report recebe uma nota
// na própria caixa a dizer o que foi feito — a resolução escrita por
// quem tratou viaja nos params como texto do autor (tal e qual, nunca
// traduzida) e a moldura lê-se na língua de quem lê (ntFeedback*).
// Idempotência pelo id determinístico `fbhandled_<feedbackId>`:
// remarcar (reabrir → tratar outra vez) bate na PK e é engolido —
// uma só nota por report, para sempre. Reabrir não apaga nem reenvia.
// Fail-soft no todo: avisar nunca quebra a marcação.
export const FEEDBACK_HANDLED_KIND = 'feedback_handled';

const FEEDBACK_HANDLED_TITLE = 'Your report was reviewed and handled.';

export async function notifyFeedbackHandled(feedback: {
  id: string;
  userId: string;
  questionId: string | null;
  resolution?: string;
}): Promise<void> {
  try {
    const questionId = feedback.questionId?.trim() ? feedback.questionId.trim().slice(0, 80) : undefined;
    const resolution = feedback.resolution?.trim()
      ? feedback.resolution.trim().slice(0, 300)
      : undefined;
    // Snapshot em inglês (fallback das linhas sem params renderizável):
    // a mesma frase que a caixa compõe a partir do modelo.
    let snapshot = FEEDBACK_HANDLED_TITLE;
    if (questionId) snapshot += ` It was about question ${questionId}.`;
    if (resolution) snapshot += ` What was done: ${resolution}`;
    await createAppNotification({
      id: `fbhandled_${feedback.id}`,
      userId: feedback.userId,
      kind: FEEDBACK_HANDLED_KIND,
      title: snapshot,
      params: { tpl: 'feedback_handled', questionId, resolution },
    });
  } catch {
    /* id determinístico: remarcar bate na PK e é engolido; qualquer
       outra falha de escrita nunca quebra a marcação como tratado */
  }
}

// ─── Avisos de disputa bancária (chargeback) ──────────────────────
// Política aprovada pelo dono (4/dez/2026): o aluno é avisado na
// própria caixa nas TRÊS transições — disputa aberta (acesso em
// pausa), ganha (acesso de volta, com os dias em pausa somados) e
// perdida (acesso daquela compra terminado) — sempre na língua dele:
// a moldura é modelo da casa (ntDispute*Body no dicionário) e o
// snapshot em inglês é o fallback. Idempotência pelo id
// determinístico `<kind>_<stripeDisputeId>`: reprocessar o mesmo
// evento do Stripe bate na PK e é engolido — uma nota por transição,
// para sempre. Fail-soft no todo: avisar nunca quebra o webhook.
export const DISPUTE_OPENED_KIND = 'dispute_opened';
export const DISPUTE_WON_KIND = 'dispute_won';
export const DISPUTE_LOST_KIND = 'dispute_lost';

export type DisputeNoticeKind =
  | typeof DISPUTE_OPENED_KIND
  | typeof DISPUTE_WON_KIND
  | typeof DISPUTE_LOST_KIND;

// Snapshot em inglês = o texto EN aprovado no desenho (secção 6);
// tem de ser IGUAL à chave ntDispute*Body do dicionário (EN).
const DISPUTE_TITLES: Record<DisputeNoticeKind, string> = {
  dispute_opened:
    'We received a bank dispute for your payment, so your premium access is paused while the bank reviews it. Your study data and logbook are safe. If the dispute is decided in our favour, your access comes back with the paused days added.',
  dispute_won:
    'The bank decided in our favour — your premium access is back, with the paused days added to your pass.',
  dispute_lost:
    'The bank returned your payment, so the premium access from that purchase has ended. Your account and the demo remain open, and you can buy a pass again whenever you like.',
};

export async function notifyDispute(
  userId: string,
  kind: DisputeNoticeKind,
  stripeDisputeId: string,
): Promise<void> {
  try {
    await createAppNotification({
      id: `${kind}_${stripeDisputeId}`,
      userId,
      kind,
      title: DISPUTE_TITLES[kind],
      params: { tpl: kind },
    });
  } catch {
    /* id determinístico: reprocessar bate na PK e é engolido;
       qualquer outra falha de escrita nunca quebra o webhook */
  }
}

/**
 * Novidades da casa (kind 'release') antigas contam como LIDAS
 * (QA logado, 21/dez/2026 — P1-D): os broadcasts só chegam a contas
 * existentes ao disparo, mas uma conta antiga que nunca abriu a caixa
 * acumulava o catálogo inteiro por ler (52 numa conta esparsa) e o
 * badge mentia urgência onde já não há novidade nenhuma. Releases
 * com mais de 30 dias por ler apresentam-se lidas e fora do badge;
 * kinds pessoais (boas-vindas, mérito, fórum…) NUNCA auto-lêem.
 */
export const RELEASE_STALE_DAYS = 30;

function releaseStaleCutoff(): Date {
  return new Date(Date.now() - RELEASE_STALE_DAYS * 24 * 60 * 60 * 1000);
}

function isStaleRelease(r: { kind: string; readAt: Date | null; createdAt: Date }): boolean {
  return r.kind === RELEASE_KIND && r.readAt === null && r.createdAt < releaseStaleCutoff();
}

export async function getNotificationSummary(
  userId: string,
): Promise<{ total: number; unread: number }> {
  try {
    const cutoff = releaseStaleCutoff();
    const [total, unread] = await Promise.all([
      prisma.appNotification.count({ where: { userId, deletedAt: null } }),
      prisma.appNotification.count({
        where: {
          userId,
          readAt: null,
          deletedAt: null,
          // Releases velhas não contam para o badge (ver acima).
          OR: [{ kind: { not: RELEASE_KIND } }, { createdAt: { gte: cutoff } }],
        },
      }),
    ]);
    return { total, unread };
  } catch {
    return { total: 0, unread: 0 };
  }
}

export async function listNotifications(userId: string): Promise<NotificationItem[]> {
  const baseSelect = {
    id: true,
    kind: true,
    postId: true,
    aircraft: true,
    title: true,
    createdAt: true,
    readAt: true,
  } as const;
  try {
    // Com params: a caixa renderiza os modelos no idioma do leitor.
    const rows = await prisma.appNotification.findMany({
      where: { userId, deletedAt: null },
      orderBy: { createdAt: 'desc' },
      take: 50,
      select: { ...baseSelect, params: true },
    });
    return rows.map((r) => ({
      ...r,
      // Release velha por ler apresenta-se lida (ver RELEASE_STALE_DAYS).
      readAt: isStaleRelease(r) ? r.createdAt : r.readAt,
      params: parseNotificationParams(r.params),
    }));
  } catch {
    // Coluna params ainda não existe em produção (SQL é passo do
    // dono): repete sem ela — a caixa funciona com os snapshots, como
    // até aqui, em vez de ler vazia.
    try {
      const rows = await prisma.appNotification.findMany({
        where: { userId, deletedAt: null },
        orderBy: { createdAt: 'desc' },
        take: 50,
        select: baseSelect,
      });
      return rows.map((r) => ({
        ...r,
        readAt: isStaleRelease(r) ? r.createdAt : r.readAt,
        params: null,
      }));
    } catch {
      return [];
    }
  }
}

/** Destino do LINK no fim da mensagem aberta (desde 3/dez/2026 o
 *  toque na notificação ABRE a leitura; já não redirecciona): direto
 *  ao tópico (Hub), à placa do ranking (badge de mérito), à página
 *  que explica como o site funciona (boas-vindas →
 *  ROUTES.instructions, /instructions — "How to use Hangar 101";
 *  Charles, 2/dez/2026) ou, nas novidades da casa (kind 'release'),
 *  ao destino escolhido no disparo quando ele viaja nos params
 *  ({tpl:'release', target} válido) — sem destino guardado, o
 *  habitual é o Hub One (é o caso de TODAS as notas antigas). A rota
 *  de leitura continua a devolver este destino. */
export function notificationTarget(n: {
  kind?: string | null;
  postId: string | null;
  aircraft: string | null;
  params?: NotificationParams | null;
}): string {
  if (n.kind === 'welcome') return '/instructions';
  if (n.kind === 'merit_badge') return '/app/ranking';
  // Report tratado: a nota não tem destino próprio — a caixa esconde o
  // botão neste kind; este alvo é só o fallback inofensivo de quem
  // consome a rota de leitura.
  if (n.kind === 'feedback_handled') return '/app/notifications';
  // Resposta num caso de suporte: postId guarda o id do CASO e o
  // destino é a vista da conversa, onde o cliente pode responder.
  if (n.kind === 'support_reply' && n.postId) return `/app/support/${n.postId}`;
  // Disputas bancárias (política de 4/dez/2026): aberta e ganha
  // voltam ao Lobby; perdida aponta aos passes (o aluno pode comprar
  // de novo quando quiser — é o destino que o texto da nota promete).
  if (n.kind === 'dispute_opened' || n.kind === 'dispute_won') return '/app';
  if (n.kind === 'dispute_lost') return '/pricing';
  if (n.kind === 'release') {
    const target = n.params?.tpl === 'release' ? n.params.target : undefined;
    return isValidReleaseTarget(target) ? target : '/app/hub-one';
  }
  // Fórum da comunidade: postId guarda o id do TÓPICO do fórum (não é
  // um post do Hub — a aeronave vem nula, por isso esta regra corre
  // antes do ramo do Hub). Vale pra resposta nova (forum_reply) e pra
  // pergunta nova avisada à moderação (forum_new_topic).
  if ((n.kind === 'forum_reply' || n.kind === 'forum_new_topic') && n.postId)
    return `/app/forum/topic/${n.postId}`;
  if (n.postId && n.aircraft) return `/app/hub-one/${n.aircraft}/${n.postId}`;
  return '/app/hub-one/queue';
}

// ─── Avisos de novidade (broadcast) ─────────────────────────────────
// Canal pré-autorizado pelo dono (Charles, 2/dez/2026, 23:42): todo o
// deploy com mudanças visíveis publica sozinho um aviso curto na caixa
// de correspondência de TODOS os usuários. As AppNotification nasciam
// só de eventos individuais (mérito, boas-vindas, Hub) — este helper é
// o mecanismo de broadcast que faltava, disparado da secção "Novidades"
// do painel admin (/app/admin/releases).
//
// Idempotência: o id de cada cópia é determinístico
// `release_<slug>_<userId>` — re-disparar o mesmo slug nunca duplica
// (quem já tem a linha conta como "já existente"). O slug é a
// identidade editorial do aviso: um slug = uma novidade, para sempre.
// Fail-soft por usuário: o erro de uma cópia não bloqueia as outras, e
// o resultado traz as contagens (alvo / inseridas / já existentes /
// erros) pra quem dispara ver exactamente o que aconteceu.

export const RELEASE_KIND = 'release';
const RELEASE_ID_PREFIX = 'release_';

/** Slug válido: minúsculas, dígitos e hífenes (sem underscores — é o
 *  que torna o id `release_<slug>_<userId>` decomponível sem ambiguidade,
 *  porque os userIds (cuid) também não têm underscores). */
export function isValidReleaseSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && slug.length <= 64;
}

export function releaseNotificationId(slug: string, userId: string): string {
  return `${RELEASE_ID_PREFIX}${slug}_${userId}`;
}

/** Páginas públicas internas que uma novidade pode apontar, além
 *  dos caminhos da app. Correspondência EXACTA da string: sem
 *  variantes com barra final, sem normalização, sem descodificação
 *  — uma string ou é uma destas constantes ou não é. Isso torna
 *  este ramo imune por construção a `//`, backslashes, codificações
 *  e contrabando de query/fragmento. A lista é congelada em
 *  runtime (Object.freeze): `as const` sozinho é só tempo de
 *  compilação e não impediria um push em processo. */
export const PUBLIC_RELEASE_TARGETS = Object.freeze([
  '/',
  '/pricing',
  '/instructions',
  '/help',
  '/about',
  '/terms',
  '/privacy',
  '/feedback',
  '/become-ame',
  '/become-ap',
  '/become-mma',
] as const);

/** Destino interno válido pra uma novidade: caminhos da app
 *  começados por `/app/` (sem query, sem fragmento, sem barras
 *  duplas nem backslashes — nada de URLs externas nem esquemas)
 *  OU uma das páginas públicas de PUBLIC_RELEASE_TARGETS, por
 *  correspondência exacta. É a mesma régua na escrita (painel/rota),
 *  na leitura dos params e no cálculo do destino: o que não passa
 *  aqui cai no fallback. */
export function isValidReleaseTarget(target: unknown): target is string {
  // O Lobby em si (/app ou /app/) é um destino legítimo.
  if (target === '/app' || target === '/app/') return true;
  if (typeof target === 'string' && (PUBLIC_RELEASE_TARGETS as readonly string[]).includes(target))
    return true;
  return (
    typeof target === 'string' &&
    target.length >= 6 &&
    target.length <= 200 &&
    target.startsWith('/app/') &&
    !/[\s\\?#]/.test(target) &&
    !target.includes('//') &&
    !target.includes('..')
  );
}

/** Snapshot guardado na caixa: título + corpo numa só string, o padrão
 *  da casa (mérito e boas-vindas fazem o mesmo — AppNotification só tem
 *  o campo title). */
export function releaseSnapshot(title: string, body: string): string {
  return body ? `${title} — ${body}` : title;
}

/**
 * Humaniza um segmento slug-like ("public-pages-signed-in-header" →
 * "Public pages signed in header") — QA logado, 21/dez/2026 (P1-D):
 * disparos antigos gravaram o SLUG interno como título da novidade e
 * o aluno lia código. Só transforma segmentos que são inequivocamente
 * slugs (minúsculas/dígitos separados por hífens, ≥2 hífens); títulos
 * humanos passam intactos. Usado na exibição (NotificationList) e no
 * snapshot de disparos futuros.
 */
export function humanizeSlugSegment(segment: string): string {
  const s = segment.trim();
  if (!/^[a-z0-9]+(-[a-z0-9]+){2,}$/.test(s)) return segment;
  const words = s.replace(/-/g, ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export type ReleaseBroadcastResult = {
  target: number;
  inserted: number;
  existing: number;
  failed: number;
};

/**
 * Cria a notificação de novidade `slug` na caixa de TODOS os usuários.
 * Não lança: devolve as contagens. `title`/`body` já vêm validados e
 * cortados pela rota chamadora. `target` é o destino OPCIONAL do botão
 * no fim da mensagem (caminho interno `/app/...`): quando válido,
 * viaja nos params da cópia ({tpl:'release', target}); sem ele, a
 * leitura cai no destino habitual (Hub One) — é o comportamento de
 * todas as notas disparadas antes desta opção existir.
 */
export async function broadcastReleaseNotice(args: {
  slug: string;
  title: string;
  body: string;
  target?: string;
}): Promise<ReleaseBroadcastResult> {
  const users = await prisma.user.findMany({ select: { id: true } });
  const ids = users.map((u) => releaseNotificationId(args.slug, u.id));
  // Sem filtro de deletedAt de propósito: uma cópia APAGADA pelo
  // usuário (exclusão suave) conta como existente — redisparar o slug
  // nunca a re-entrega a quem a apagou.
  const already = new Set(
    (
      await prisma.appNotification.findMany({
        where: { id: { in: ids } },
        select: { id: true },
      })
    ).map((r) => r.id),
  );
  // Título slug-like nunca mais entra na caixa como título (P1-D).
  const snapshot = releaseSnapshot(humanizeSlugSegment(args.title), args.body);
  const target = isValidReleaseTarget(args.target) ? args.target : undefined;
  const paramsJson = target ? serializeNotificationParams({ tpl: 'release', target }) : null;
  let inserted = 0;
  let failed = 0;
  const pending = users.filter((u) => !already.has(releaseNotificationId(args.slug, u.id)));
  // Lotes pequenos: cada cópia é independente e fail-soft.
  for (let i = 0; i < pending.length; i += 25) {
    const batch = pending.slice(i, i + 25);
    await Promise.all(
      batch.map(async (u) => {
        const data = {
          id: releaseNotificationId(args.slug, u.id),
          userId: u.id,
          kind: RELEASE_KIND,
          title: snapshot,
        };
        try {
          await prisma.appNotification.create({
            data: paramsJson ? { ...data, params: paramsJson } : data,
          });
          inserted += 1;
        } catch {
          // Com params, uma falha pode ser só a coluna params ainda não
          // existir: repete SEM eles (a cópia entrega-se com o destino
          // habitual) antes de contar como falha — o padrão tolerante
          // de createAppNotification.
          if (paramsJson) {
            try {
              await prisma.appNotification.create({ data });
              inserted += 1;
              return;
            } catch {
              /* cai pra contagem de falha abaixo */
            }
          }
          // Corrida com outro disparo do mesmo slug: a PK determinística
          // faz a segunda cópia bater e ser engolida — conta como falha
          // de inserção aqui, mas a linha existe (idempotente no efeito).
          failed += 1;
        }
      }),
    );
  }
  return { target: users.length, inserted, existing: already.size, failed };
}

export type ReleaseBroadcastSummary = {
  slug: string;
  title: string;
  recipients: number;
  firstSentAt: Date;
};

/** Novidades já disparadas (uma linha por slug), derivadas das próprias
 *  cópias na caixa — sem tabela nova. O slug sai do id determinístico. */
export async function listReleaseBroadcasts(): Promise<ReleaseBroadcastSummary[]> {
  const rows = await prisma.appNotification.findMany({
    where: { kind: RELEASE_KIND },
    select: { id: true, title: true, createdAt: true },
    orderBy: { createdAt: 'asc' },
  });
  const bySlug = new Map<string, ReleaseBroadcastSummary>();
  for (const r of rows) {
    const rest = r.id.startsWith(RELEASE_ID_PREFIX) ? r.id.slice(RELEASE_ID_PREFIX.length) : '';
    const cut = rest.lastIndexOf('_');
    if (cut <= 0) continue;
    const slug = rest.slice(0, cut);
    const cur = bySlug.get(slug);
    if (cur) {
      cur.recipients += 1;
    } else {
      bySlug.set(slug, { slug, title: r.title, recipients: 1, firstSentAt: r.createdAt });
    }
  }
  return [...bySlug.values()].sort((a, b) => b.firstSentAt.getTime() - a.firstSentAt.getTime());
}

/** Total de contas — o alvo de qualquer broadcast. */
export async function countAllUsers(): Promise<number> {
  return prisma.user.count();
}
