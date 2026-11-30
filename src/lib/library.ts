import "server-only";

import { prisma } from "@/lib/prisma";

/**
 * Biblioteca de Referências do Hangar 101 (Charles, 2026-11-29):
 * documentos de referência PÚBLICOS hospedados no próprio site pra
 * download, sempre a edição mais atual.
 *
 * REGRA DURA dele: só domínio público ou material oficialmente livre
 * pra redistribuir (obras do governo dos EUA — handbooks/ACs da FAA —
 * são o caso clássico). Na dúvida, o documento fica FORA. O cadastro
 * mora no painel admin (/app/admin/library) e exige a fonte oficial.
 *
 * Enquanto o SQL de produção (~/workspace/hangar101/library-prod.sql)
 * não roda, a tabela não existe: a leitura degrada pra lista vazia e a
 * página mostra o estado vazio desenhado — nunca um erro 500.
 */

export type ReferenceDocView = {
  id: string;
  title: string;
  publisher: string;
  category: string;
  editionLabel: string;
  docDate: Date;
  description: string;
  fileUrl: string;
  fileName: string;
  fileSizeBytes: number;
  sourceUrl: string;
  verifiedCurrentOn: Date;
  sortOrder: number;
};

/** Documentos publicados, na ordem da prateleira (sortOrder, título). */
export async function getPublishedReferenceDocs(): Promise<ReferenceDocView[]> {
  try {
    return await prisma.referenceDoc.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
      select: {
        id: true,
        title: true,
        publisher: true,
        category: true,
        editionLabel: true,
        docDate: true,
        description: true,
        fileUrl: true,
        fileName: true,
        fileSizeBytes: true,
        sourceUrl: true,
        verifiedCurrentOn: true,
        sortOrder: true,
      },
    });
  } catch {
    return []; // tabela ainda não existe (SQL pendente)
  }
}

export type ReferenceShelf = {
  publisher: string;
  categories: { category: string; docs: ReferenceDocView[] }[];
};

/**
 * Agrupa por editora/regulador — FAA sempre primeiro, o resto em
 * ordem alfabética — e, dentro da editora, por categoria (na ordem em
 * que os documentos aparecem na prateleira).
 */
export function groupIntoShelves(docs: ReferenceDocView[]): ReferenceShelf[] {
  const byPublisher = new Map<string, ReferenceDocView[]>();
  for (const d of docs) {
    const list = byPublisher.get(d.publisher) ?? [];
    list.push(d);
    byPublisher.set(d.publisher, list);
  }
  const publishers = [...byPublisher.keys()].sort((a, b) => {
    const fa = a.trim().toUpperCase() === "FAA" ? 0 : 1;
    const fb = b.trim().toUpperCase() === "FAA" ? 0 : 1;
    return fa - fb || a.localeCompare(b);
  });
  return publishers.map((publisher) => {
    const list = byPublisher.get(publisher)!;
    const byCategory = new Map<string, ReferenceDocView[]>();
    for (const d of list) {
      const key = d.category || "";
      const arr = byCategory.get(key) ?? [];
      arr.push(d);
      byCategory.set(key, arr);
    }
    return {
      publisher,
      categories: [...byCategory.entries()].map(([category, docsIn]) => ({
        category,
        docs: docsIn,
      })),
    };
  });
}

/** Tamanho legível do arquivo: "92.5 MB", "850 KB". */
export function formatFileSize(bytes: number): string {
  if (!bytes || bytes <= 0) return "";
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  const kb = bytes / 1024;
  if (kb >= 1) return `${Math.round(kb)} KB`;
  return `${bytes} B`;
}

/** Data curta de documento/verificação (inglês, como nas seções editoriais). */
export function formatDocDate(d: Date | null | undefined): string {
  if (!d) return "";
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
