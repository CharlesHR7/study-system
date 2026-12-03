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
