import "server-only";

/**
 * Vercel Blob — o armazenamento dos PDFs da Biblioteca de Referências.
 * O token (BLOB_READ_WRITE_TOKEN) só existe depois que o dono cria o
 * Blob store do projeto na Vercel (Storage → Create → Blob). Enquanto
 * ele não existe, NADA aqui pode quebrar: o admin mostra o aviso de
 * "storage not configured" e os uploads respondem 503.
 */
export function isBlobConfigured(): boolean {
  return !!process.env.BLOB_READ_WRITE_TOKEN;
}
