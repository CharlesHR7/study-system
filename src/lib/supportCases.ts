import 'server-only';

import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import {
  caseRef,
  normalizeCaseStatus,
  normalizeSupportCategory,
  type CaseStatus,
  type SupportCategory,
} from '@/lib/feedbackAdmin';
import { normalizeMailLang, type MailLang } from '@/lib/supportMailText';
import { createAppNotification } from '@/lib/notifications';
import { sendCaseReplyMail } from '@/lib/supportMail';

// src/lib/supportCases.ts
//
// Caixa de suporte unificada (dono, 22/dez/2026) — camada de dados.
// Um CASO é uma linha Feedback; o fio vive em FeedbackMessage; a
// categoria, o e-mail do remetente e o idioma do envio vivem nas
// colunas category/email/lang de Feedback.
//
// Regime fail-soft (o mesmo do fullName da Fase 1 FAA e da coluna
// params das notificações): as colunas e a tabela são criadas por
// caixa-suporte-prod.sql, passo do dono no Neon. ENQUANTO o SQL não
// corre em produção: os casos lêem-se com categoria 'outro' e sem
// fio persistido, as escritas de meta/fio devolvem false — e NADA
// parte: as entregas ao cliente (caixa + e-mail) acontecem na mesma.

export type CaseMeta = {
  category: SupportCategory;
  email: string | null;
  lang: MailLang;
};

export const DEFAULT_CASE_META: CaseMeta = { category: 'outro', email: null, lang: 'en' };

function rowToMeta(r: { category: string | null; email: string | null; lang: string | null }): CaseMeta {
  return {
    category: normalizeSupportCategory(r.category ?? null),
    email: r.email?.trim() ? r.email.trim().slice(0, 200) : null,
    lang: normalizeMailLang(r.lang),
  };
}

/** Grava categoria/e-mail/idioma de um caso recém-criado. Devolve
 *  false quando as colunas ainda não existem (SQL pendente) — quem
 *  chama regista e segue: o caso ficou gravado na mesma. */
export async function setCaseMeta(
  feedbackId: string,
  meta: { category: SupportCategory; email: string | null; lang: MailLang },
): Promise<boolean> {
  try {
    await prisma.$executeRaw`
      UPDATE "Feedback"
      SET "category" = ${meta.category}, "email" = ${meta.email}, "lang" = ${meta.lang}
      WHERE "id" = ${feedbackId}
    `;
    return true;
  } catch {
    return false;
  }
}

/** Meta de UM caso (default quando as colunas não existem). */
export async function getCaseMeta(feedbackId: string): Promise<CaseMeta> {
  try {
    const rows = await prisma.$queryRaw<
      { category: string | null; email: string | null; lang: string | null }[]
    >`
      SELECT "category", "email", "lang" FROM "Feedback" WHERE "id" = ${feedbackId} LIMIT 1
    `;
    return rows[0] ? rowToMeta(rows[0]) : DEFAULT_CASE_META;
  } catch {
    return DEFAULT_CASE_META;
  }
}

/** Meta de VÁRIOS casos de uma vez (lista do admin / "os meus
 *  casos"): mapa id → meta; ids sem meta gravada ficam de fora
 *  (quem lê usa o default). Sem as colunas (SQL pendente) → vazio. */
export async function getCaseMetaMap(ids: string[]): Promise<Map<string, CaseMeta>> {
  const out = new Map<string, CaseMeta>();
  if (ids.length === 0) return out;
  try {
    const rows = await prisma.$queryRaw<
      { id: string; category: string | null; email: string | null; lang: string | null }[]
    >`
      SELECT "id", "category", "email", "lang" FROM "Feedback"
      WHERE "id" IN (${Prisma.join(ids)})
    `;
    for (const r of rows) out.set(r.id, rowToMeta(r));
  } catch {
    /* colunas ainda não existem — defaults por quem lê */
  }
  return out;
}

export type CaseMessage = {
  id: string;
  author: 'customer' | 'admin';
  body: string;
  createdAt: Date;
};

/** Fio de um caso, por ordem. Sem a tabela (SQL pendente) → [].
 *  Acesso RAW SQL (como as colunas novas): a tabela é do SQL do
 *  dono e o fio tem de degradar sem partir enquanto ela não existe
 *  — o cliente gerado nem precisa de conhecer o modelo. */
export async function listCaseMessages(feedbackId: string): Promise<CaseMessage[]> {
  try {
    const rows = await prisma.$queryRaw<
      { id: string; author: string; body: string; createdAt: Date }[]
    >`
      SELECT "id", "author", "body", "createdAt" FROM "FeedbackMessage"
      WHERE "feedbackId" = ${feedbackId}
      ORDER BY "createdAt" ASC
      LIMIT 200
    `;
    return rows.map((r) => ({
      id: r.id,
      author: r.author === 'admin' ? 'admin' : 'customer',
      body: r.body,
      createdAt: r.createdAt,
    }));
  } catch {
    return [];
  }
}

/** Acrescenta uma mensagem ao fio. Devolve false quando a tabela
 *  ainda não existe (SQL pendente) — a entrega ao cliente NÃO
 *  depende disto (ver deliverAdminReply). */
export async function addCaseMessage(
  feedbackId: string,
  author: 'customer' | 'admin',
  body: string,
): Promise<boolean> {
  try {
    const id = `fbm_${crypto.randomUUID().replace(/[^a-zA-Z0-9]/g, '')}`;
    await prisma.$executeRaw`
      INSERT INTO "FeedbackMessage" ("id", "feedbackId", "author", "body", "createdAt")
      VALUES (${id}, ${feedbackId}, ${author}, ${body.trim().slice(0, 10000)}, NOW())
    `;
    return true;
  } catch {
    return false;
  }
}

/** E-mail do cliente de um caso: meta gravada → e-mail da conta →
 *  linha "Email:" das mensagens públicas antigas (pré-caixa). */
export function legacyEmailFromMessage(message: string): string | null {
  const m = /^\s*Email:\s*(\S+@\S+)\s*$/m.exec(message ?? '');
  if (!m) return null;
  const email = m[1].trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}

export type SupportCase = {
  id: string;
  ref: string;
  createdAt: Date;
  type: string;
  status: CaseStatus;
  rawStatus: string;
  userId: string | null;
  userEmail: string | null;
  username: string | null;
  questionId: string | null;
  licence: string | null;
  examDate: string | null;
  passed: boolean | null;
  score: string | null;
  topicsSeen: string | null;
  missingTopics: string | null;
  message: string;
  category: SupportCategory;
  contactEmail: string | null;
  lang: MailLang;
};

/** Caso completo (linha + meta resolvida + e-mail de contacto
 *  efectivo). null quando o caso não existe. */
export async function loadCase(feedbackId: string): Promise<SupportCase | null> {
  const fb = await prisma.feedback.findUnique({
    where: { id: feedbackId },
    include: { user: { select: { email: true, username: true } } },
  });
  if (!fb) return null;
  const meta = await getCaseMeta(feedbackId);
  return {
    id: fb.id,
    ref: caseRef(fb.id),
    createdAt: fb.createdAt,
    type: fb.type,
    status: normalizeCaseStatus(fb.status),
    rawStatus: fb.status,
    userId: fb.userId,
    userEmail: fb.user?.email ?? null,
    username: fb.user?.username ?? null,
    questionId: fb.questionId,
    licence: fb.licence,
    examDate: fb.examDate,
    passed: fb.passed,
    score: fb.score,
    topicsSeen: fb.topicsSeen,
    missingTopics: fb.missingTopics,
    message: fb.message,
    category: meta.category,
    contactEmail: meta.email ?? fb.user?.email ?? legacyEmailFromMessage(fb.message),
    lang: meta.lang,
  };
}

/** Actualiza o estado gravado do caso. */
export async function setCaseStatus(feedbackId: string, status: CaseStatus): Promise<void> {
  await prisma.feedback.update({ where: { id: feedbackId }, data: { status } });
}

// ─── Ligação caso ↔ conta (dono, 23/dez/2026) ────────────────────
// Defeito confirmado ao vivo com o caso H101-TWEIQX: um caso enviado
// pelos formulários PÚBLICOS sem sessão ficava ligado só ao E-MAIL
// do remetente ("(no account)" no admin) — nunca aparecia em
// /app/support do cliente (a lista é por conta), o cliente só o
// seguia por e-mail e o fecho não lhe mandava a nota na caixa.
//
// A correcção liga o caso à CONTA sempre que o e-mail do remetente
// coincide EXACTAMENTE com o e-mail de uma conta existente:
//   (a) à nascença — nos envios sem sessão (com sessão, a conta da
//       sessão já é o dono e manda ela);
//   (b) à entrada — reclamação (claim) dos casos antigos ainda sem
//       dono quando o titular abre /app/support ou um caso seu.
// Segurança da ligação por e-mail: as contas guardam o e-mail
// normalizado (registo/login fazem trim+minúsculas, como os envios
// públicos), a comparação é por igualdade exacta do endereço
// normalizado, e a ligação NUNCA rouba um caso já ligado a outra
// conta (só linhas com userId NULL). Quem ganha visibilidade é
// apenas o titular da conta com esse e-mail — o mesmo pressuposto
// de identidade que o fluxo de recuperação de senha já faz (o
// controlo da conta resolve-se, em última instância, pela caixa de
// correio). Casos cujo e-mail não coincide com conta nenhuma ficam
// exactamente como hoje: só e-mail, "(no account)", sem nota.

const CASE_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Normaliza um e-mail para comparação/ligação (trim + minúsculas).
 *  null quando vazio ou inválido. */
export function normalizeCaseEmail(email: string | null | undefined): string | null {
  const e = String(email ?? '').trim().toLowerCase();
  return CASE_EMAIL_RE.test(e) ? e : null;
}

/** Id da conta cujo e-mail é exactamente este — ou null (sem conta
 *  com esse e-mail, e-mail inválido, ou erro de leitura: fail-soft,
 *  o caso fica sem dono como hoje). */
export async function findAccountIdByEmail(
  email: string | null | undefined,
): Promise<string | null> {
  const e = normalizeCaseEmail(email);
  if (!e) return null;
  try {
    const u = await prisma.user.findUnique({ where: { email: e }, select: { id: true } });
    return u?.id ?? null;
  } catch {
    return null;
  }
}

/** Liga UM caso a uma conta — só se o caso ainda estiver sem dono
 *  (o `userId: null` no WHERE torna a operação idempotente e imune
 *  a corridas: um caso já ligado nunca muda de dono por aqui).
 *  Devolve true quando ligou agora. */
export async function bindCaseToAccount(feedbackId: string, userId: string): Promise<boolean> {
  try {
    const r = await prisma.feedback.updateMany({
      where: { id: feedbackId, userId: null },
      data: { userId },
    });
    return r.count > 0;
  } catch {
    return false;
  }
}

/** Ligação à nascença: se o e-mail do remetente coincide com uma
 *  conta existente, o caso nasce ligado a essa conta. Devolve o
 *  userId ligado — ou null quando não há conta com esse e-mail. */
export async function bindCaseBySenderEmail(
  feedbackId: string,
  email: string | null | undefined,
): Promise<string | null> {
  const accountId = await findAccountIdByEmail(email);
  if (!accountId) return null;
  const bound = await bindCaseToAccount(feedbackId, accountId);
  return bound ? accountId : null;
}

/** Reclamação ao entrar: liga à conta TODOS os casos ainda sem dono
 *  cujo e-mail gravado coincide com o e-mail da conta, num único
 *  UPDATE — é assim que os casos antigos dos formulários públicos
 *  passam a aparecer em /app/support do titular. Idempotente (a
 *  segunda chamada encontra 0 por ligar) e fail-soft: enquanto a
 *  coluna `email` não existir (SQL pendente), devolve 0 e nada
 *  parte. Devolve quantos casos ligou. */
export async function claimUnboundCasesForUser(user: {
  id: string;
  email: string;
}): Promise<number> {
  const e = normalizeCaseEmail(user.email);
  if (!e) return 0;
  try {
    const n = await prisma.$executeRaw`
      UPDATE "Feedback" SET "userId" = ${user.id}
      WHERE "userId" IS NULL AND "email" IS NOT NULL AND lower("email") = ${e}
    `;
    return typeof n === 'number' ? n : 0;
  } catch {
    return 0;
  }
}

// ─── Resposta do dono → cliente, pelos dois caminhos ─────────────
// (1) nota na caixa do cliente dentro da app (kind support_reply,
// com a resposta e a referência — a nota liga à vista do caso);
// (2) e-mail via Resend com a mesma resposta. O fio persiste a
// resposta ANTES das entregas; se a tabela ainda não existir, as
// entregas acontecem na mesma e o resultado diz threadStored:false.

export const SUPPORT_REPLY_KIND = 'support_reply';

export async function deliverAdminReply(
  kase: SupportCase,
  body: string,
): Promise<{ threadStored: boolean; notified: boolean; emailed: boolean }> {
  const clean = body.trim().slice(0, 10000);
  const threadStored = await addCaseMessage(kase.id, 'admin', clean);

  let notified = false;
  if (kase.userId) {
    try {
      const snapshot = `Hangar 101 replied to your case ${kase.ref}: ${clean}`.slice(0, 2000);
      await createAppNotification({
        userId: kase.userId,
        kind: SUPPORT_REPLY_KIND,
        postId: kase.id,
        title: snapshot,
        params: { tpl: 'support_reply', ref: kase.ref, body: clean.slice(0, 5000) },
      });
      notified = true;
    } catch {
      notified = false;
    }
  }

  let emailed = false;
  if (kase.contactEmail) {
    const mail = await sendCaseReplyMail({
      to: kase.contactEmail,
      ref: kase.ref,
      body: clean,
      lang: kase.lang,
    });
    emailed = mail.ok;
    if (!mail.ok) console.error('[support] reply mail failed:', mail.error);
  }

  // Responder marca o caso como respondido — inclusive a partir de
  // fechado (responder a um caso fechado reabre a conversa nele).
  await setCaseStatus(kase.id, 'ANSWERED').catch(() => undefined);

  return { threadStored, notified, emailed };
}
