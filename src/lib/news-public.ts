/**
 * Aviation News pública (Charles, 19/dez/2026 — fase 1 do canal
 * editorial): slug, categoria e excerto derivados dos dados que já
 * existem em NewsPost. ZERO migração: o slug é título + sufixo do id
 * (estável mesmo se o título for editado? não — muda com o título;
 * o sufixo do id garante unicidade e o resolver aceita qualquer slug
 * que termine no sufixo certo, por isso links antigos sobrevivem a
 * edições de título).
 */

export type NewsLike = {
  id: string;
  title: string;
  body: string;
  deepDive: string | null;
  imageUrl: string | null;
  imageCaption: string | null;
  publishedAt: Date | null;
  createdAt: Date;
};

export function newsSlug(post: Pick<NewsLike, 'id' | 'title'>): string {
  const base = post.title
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/g, '');
  return `${base || 'story'}-${post.id.slice(-6).toLowerCase()}`;
}

export function newsPath(post: Pick<NewsLike, 'id' | 'title'>): string {
  return `/aviation-news/${newsSlug(post)}`;
}

/** Resolve um slug da URL para o post (pelo sufixo do id). */
export function findNewsBySlug<T extends NewsLike>(posts: T[], slug: string): T | null {
  const suffix = slug.slice(-6).toLowerCase();
  return posts.find((p) => p.id.slice(-6).toLowerCase() === suffix) ?? null;
}

const CATEGORIES: { name: string; pattern: RegExp }[] = [
  { name: 'Regulation & Airworthiness', pattern: /\b(airworthiness directive|AD \d|proposed rule|NPRM|regulation|certification|FAA proposes|EASA (orders|proposes|issues))\b/i },
  { name: 'Safety & Investigations', pattern: /\b(TSB|NTSB|investigat|accident|incident|recommendation|shutdown|failure)\b/i },
  { name: 'Maintenance & MRO', pattern: /\b(maintenance|inspection|MRO|repair|overhaul|mechanic|technician)\b/i },
  { name: 'Aircraft & Technology', pattern: /\b(A3\d\d|737|747|777|787|engine|software|flight-control|avionics|system)\b/i },
  { name: 'Airlines & Airports', pattern: /\b(airline|airport|route|fleet|order|delivery)\b/i },
];

/** Categoria editorial derivada do título+corpo (sem campo novo). */
export function newsCategory(post: Pick<NewsLike, 'title' | 'body'>): string {
  const text = `${post.title}\n${post.body}`;
  for (const c of CATEGORIES) if (c.pattern.test(text)) return c.name;
  return 'Breaking & Industry News';
}

export function newsExcerpt(post: Pick<NewsLike, 'body'>, max = 200): string {
  const first = post.body.split(/\n\s*\n/)[0]?.replace(/\s+/g, ' ').trim() ?? '';
  if (first.length <= max) return first;
  return `${first.slice(0, max - 1).replace(/\s+\S*$/, '')}…`;
}

/** URLs citadas no corpo/deep dive = fontes referenciadas do artigo. */
export function newsSources(post: Pick<NewsLike, 'body' | 'deepDive'>): string[] {
  const text = `${post.body}\n${post.deepDive ?? ''}`;
  const urls = text.match(/https?:\/\/[^\s)>\]]+/g) ?? [];
  return [...new Set(urls.map((u) => u.replace(/[.,;]+$/, '')))];
}

/** Relacionados: mesma categoria primeiro, depois mais recentes. */
export function relatedNews<T extends NewsLike>(posts: T[], current: T, limit = 3): T[] {
  const cat = newsCategory(current);
  const others = posts.filter((p) => p.id !== current.id);
  const same = others.filter((p) => newsCategory(p) === cat);
  const rest = others.filter((p) => newsCategory(p) !== cat);
  return [...same, ...rest].slice(0, limit);
}
