/**
 * History of Aviation pública (Charles, 19/dez/2026): quem procura
 * uma aeronave no Google pode cair no Hangar 101. Slug derivado como
 * nas News (título + sufixo do id, zero migração; resolver pelo
 * sufixo, links sobrevivem a edições de título).
 */

export type HistoryLike = {
  id: string;
  year: number;
  category: string;
  title: string;
  body: string;
  fromManual: string | null;
  imageUrl: string | null;
  imageCaption: string | null;
  line: string | null;
  manufacturer: string | null;
  createdAt: Date;
};

export function historySlug(entry: Pick<HistoryLike, 'id' | 'title'>): string {
  const base = entry.title
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/g, '');
  return `${base || 'entry'}-${entry.id.slice(-6).toLowerCase()}`;
}

export function historyPath(entry: Pick<HistoryLike, 'id' | 'title'>): string {
  return `/aviation-history/${historySlug(entry)}`;
}

export function findHistoryBySlug<T extends HistoryLike>(entries: T[], slug: string): T | null {
  const suffix = slug.slice(-6).toLowerCase();
  return entries.find((e) => e.id.slice(-6).toLowerCase() === suffix) ?? null;
}

export function historyExcerpt(entry: Pick<HistoryLike, 'body'>, max = 200): string {
  const first = entry.body.split(/\n\s*\n/)[0]?.replace(/\s+/g, ' ').trim() ?? '';
  if (first.length <= max) return first;
  return `${first.slice(0, max - 1).replace(/\s+\S*$/, '')}…`;
}

/** Relacionados: mesmo fabricante, depois mesma linha, depois vizinhos de ano. */
export function relatedHistory<T extends HistoryLike>(entries: T[], current: T, limit = 3): T[] {
  const others = entries.filter((e) => e.id !== current.id);
  const sameMaker = current.manufacturer
    ? others.filter((e) => e.manufacturer === current.manufacturer)
    : [];
  const sameLine = others.filter(
    (e) => e.line && e.line === current.line && !sameMaker.includes(e),
  );
  const byYear = [...others]
    .filter((e) => !sameMaker.includes(e) && !sameLine.includes(e))
    .sort((a, b) => Math.abs(a.year - current.year) - Math.abs(b.year - current.year));
  return [...sameMaker, ...sameLine, ...byYear].slice(0, limit);
}
