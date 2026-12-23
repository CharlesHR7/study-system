// src/lib/feedbackAdmin.ts
//
// NF-01 (Mission 4) — lógica PURA da caixa de entrada de feedback do
// painel admin (/app/admin/feedback): tipos, estados e o filtro da
// lista. Client-safe: nenhum acesso a banco aqui; quem lê/grava é a
// rota /api/feedback (GET admin-gated + PATCH admin de estado).
//
// O modelo Feedback já nasce com status "NEW" (default no schema);
// marcar como tratado é só a transição NEW ⇄ DONE — sem migração.

export const FEEDBACK_TYPES = ['QUESTION_REPORT', 'EXAM_REPORT', 'GENERAL'] as const;
export type FeedbackType = (typeof FEEDBACK_TYPES)[number];

export const FEEDBACK_STATUSES = ['NEW', 'DONE'] as const;
export type FeedbackStatus = (typeof FEEDBACK_STATUSES)[number];

export type FeedbackTypeFilter = 'ALL' | FeedbackType;
export type FeedbackStatusFilter = 'ALL' | FeedbackStatus;

export const FEEDBACK_TYPE_LABEL: Record<FeedbackType, string> = {
  QUESTION_REPORT: 'Question report',
  EXAM_REPORT: 'Exam report',
  GENERAL: 'General',
};

export function isFeedbackStatus(v: unknown): v is FeedbackStatus {
  return v === 'NEW' || v === 'DONE';
}

export function isFeedbackType(v: unknown): v is FeedbackType {
  return v === 'QUESTION_REPORT' || v === 'EXAM_REPORT' || v === 'GENERAL';
}

export type FeedbackListItem = {
  type: string;
  status: string;
};

/** Filtro da lista do admin: por tipo e por estado, ordem intacta
 *  (a rota já devolve por data, mais recentes primeiro). */
export function filterFeedbackItems<T extends FeedbackListItem>(
  items: readonly T[],
  typeFilter: FeedbackTypeFilter,
  statusFilter: FeedbackStatusFilter,
): T[] {
  return items.filter((it) => {
    if (typeFilter !== 'ALL' && it.type !== typeFilter) return false;
    if (statusFilter !== 'ALL' && it.status !== statusFilter) return false;
    return true;
  });
}

/** Próximo estado ao clicar "marcar como tratado / reabrir". */
export function toggledFeedbackStatus(status: string): FeedbackStatus {
  return status === 'DONE' ? 'NEW' : 'DONE';
}

// ─── Caixa de suporte unificada (dono, 22/dez/2026) ───────────────
// A caixa passa a CASOS com fio de conversa: categorias escolhidas
// por quem envia, referência humana curta, e estados novo →
// respondido → fechado. O DONE antigo continua válido e lê-se como
// CLOSED (fechado). Lógica pura, partilhada por rotas, páginas e
// e-mails; o armazenamento (colunas category/email/lang + tabela
// FeedbackMessage) é fail-soft em lib/supportCases.ts.

export const SUPPORT_CATEGORIES = [
  'suporte',
  'pagamento',
  'conteudo',
  'sugestao',
  'reclamacao',
  'outro',
] as const;
export type SupportCategory = (typeof SUPPORT_CATEGORIES)[number];

export const DEFAULT_SUPPORT_CATEGORY: SupportCategory = 'outro';

export function isSupportCategory(v: unknown): v is SupportCategory {
  return typeof v === 'string' && (SUPPORT_CATEGORIES as readonly string[]).includes(v);
}

/** Categoria vinda de um formulário: valor conhecido passa tal e
 *  qual; qualquer outra coisa cai no fallback (default 'outro'). */
export function normalizeSupportCategory(
  v: unknown,
  fallback: SupportCategory = DEFAULT_SUPPORT_CATEGORY,
): SupportCategory {
  return isSupportCategory(v) ? v : fallback;
}

/** Como normalizeSupportCategory, mas devolve null para valores
 *  desconhecidos — para quem quer tentar outro mapeamento antes do
 *  fallback (ex.: as categorias antigas do /feedback). */
export function supportCategoryOrNull(v: unknown): SupportCategory | null {
  return isSupportCategory(v) ? v : null;
}

/** Categorias antigas do formulário público /feedback (pré-caixa):
 *  general/exam/question/idea → categorias da caixa. */
export function legacyPublicCategory(v: unknown): SupportCategory | null {
  switch (v) {
    case 'question':
      return 'conteudo';
    case 'idea':
      return 'sugestao';
    case 'general':
    case 'exam':
      return 'outro';
    default:
      return null;
  }
}

/** Categoria por omissão de cada superfície interna (/app/feedback),
 *  pela natureza do envio — quem envia pode sempre mudar. O report
 *  junto a uma questão nasce 'conteudo'. */
export function defaultCategoryForFeedbackType(type: string, hasQuestion: boolean): SupportCategory {
  if (type === 'QUESTION_REPORT' || hasQuestion) return 'conteudo';
  if (type === 'EXAM_REPORT') return 'outro';
  return 'suporte';
}

export const CASE_STATUSES = ['NEW', 'ANSWERED', 'CLOSED'] as const;
export type CaseStatus = (typeof CASE_STATUSES)[number];

/** Estado canónico do caso: o DONE antigo é CLOSED; valores
 *  desconhecidos lêem-se como NEW (o estado de entrada). */
export function normalizeCaseStatus(v: unknown): CaseStatus {
  if (v === 'ANSWERED') return 'ANSWERED';
  if (v === 'CLOSED' || v === 'DONE') return 'CLOSED';
  return 'NEW';
}

export type CaseCategoryFilter = 'ALL' | SupportCategory;
export type CaseStatusFilter = 'ALL' | CaseStatus;

export type CaseListItem = {
  category?: string | null;
  status: string;
};

/** Filtro da lista de casos do admin: por categoria e por estado
 *  canónico (um caso DONE antigo aparece em "fechado"). Itens sem
 *  categoria guardada contam como 'outro'. */
export function filterCases<T extends CaseListItem>(
  items: readonly T[],
  categoryFilter: CaseCategoryFilter,
  statusFilter: CaseStatusFilter,
): T[] {
  return items.filter((it) => {
    if (
      categoryFilter !== 'ALL' &&
      normalizeSupportCategory(it.category ?? null) !== categoryFilter
    ) {
      return false;
    }
    if (statusFilter !== 'ALL' && normalizeCaseStatus(it.status) !== statusFilter) {
      return false;
    }
    return true;
  });
}

/** Referência humana curta do caso, derivada do id (cuid): estável,
 *  única na prática (últimos 6 caracteres do id) e válida também
 *  para os casos antigos — nenhuma coluna nova é precisa. */
export function caseRef(feedbackId: string): string {
  const tail = String(feedbackId ?? '').replace(/[^a-zA-Z0-9]/g, '').slice(-6).toUpperCase();
  return `H101-${tail || '000000'}`;
}
