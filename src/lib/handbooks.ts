// src/lib/handbooks.ts
//
// Os guias gratuitos da casa (16/dez/2026): o Handbook Part-66 nasceu
// no plano de ataque; no mesmo dia o proprietário mandou replicar a
// receita para as outras três licenças — AME (Transport Canada), A&P
// (FAA) e MMA (ANAC, em português). Os quatro PDFs são escrita
// original da casa, gerados em ~/workspace/hangar101/handbook/
// (build-handbook*.mjs) a partir dos textos oficiais de cada
// regulador, e servidos como ficheiros estáticos em public/handbook/.
//
// Este ficheiro é a parte PURA (allowlist + metadados), partilhada
// pela página /handbook, pelo formulário, pela rota /api/handbook e
// pelos testes. A captura distingue o guia pedido: a linha Feedback
// HANDBOOK_LEAD nomeia o guia e o evento de funil handbook_lead
// carrega meta.handbook — sem isto, os quatro guias contavam como um.

export const HANDBOOK_IDS = ['part66', 'ame', 'ap', 'mma'] as const;
export type HandbookId = (typeof HANDBOOK_IDS)[number];

export interface HandbookDef {
  id: HandbookId;
  /** Caminho público do PDF (ficheiro estático). */
  pdfPath: string;
  /** Nome do guia para registos internos (Feedback, email ao dono). */
  label: string;
  /** Regulador — para o assunto do email e a linha do registo. */
  authority: string;
}

export const HANDBOOKS: Record<HandbookId, HandbookDef> = {
  part66: {
    id: 'part66',
    pdfPath: '/handbook/part66-handbook.pdf',
    label: 'The Part-66 Handbook',
    authority: 'EASA',
  },
  ame: {
    id: 'ame',
    pdfPath: '/handbook/ame-handbook.pdf',
    label: 'The AME Handbook',
    authority: 'Transport Canada',
  },
  ap: {
    id: 'ap',
    pdfPath: '/handbook/ap-handbook.pdf',
    label: 'The A&P Handbook',
    authority: 'FAA',
  },
  mma: {
    id: 'mma',
    pdfPath: '/handbook/mma-handbook.pdf',
    label: 'O Manual do MMA',
    authority: 'ANAC',
  },
};

/** Guia assumido quando o pedido não declara nenhum (compatibilidade
 *  com o formulário original do Part-66). */
export const DEFAULT_HANDBOOK: HandbookId = 'part66';

/**
 * Valida um id de guia vindo do cliente. Devolve o id, ou null para
 * qualquer valor fora da allowlist — a rota responde 400 nesse caso
 * (um id inventado não cai silenciosamente noutro guia).
 */
export function parseHandbookId(v: unknown): HandbookId | null {
  if (typeof v !== 'string') return null;
  const s = v.trim().toLowerCase();
  return (HANDBOOK_IDS as readonly string[]).includes(s) ? (s as HandbookId) : null;
}
