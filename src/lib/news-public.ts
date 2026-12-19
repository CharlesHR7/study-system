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

/**
 * Imagem da notícia (Charles, 19/dez/2026): imageUrl do post manda;
 * sem ela, mapa por tipo/sistema no título com fotos CC/PD verificadas
 * em /editorial/news-*.jpg (crédito na legenda). ZERO SQL.
 */
const NEWS_IMAGES: { pattern: RegExp; url: string; caption: string }[] = [
  { pattern: /\bA350\b/i, url: '/editorial/news-a350-900.jpg', caption: 'An Airbus A350-900. Photo: Julian Herzog, CC BY 4.0, via Wikimedia Commons.' },
  { pattern: /\bA220\b/i, url: '/editorial/news-a220.jpg', caption: 'An Airbus A220-300. Photo: Romain Coupy, CC BY-SA 4.0, via Wikimedia Commons.' },
  { pattern: /Citation Mustang|Model 510/i, url: '/editorial/news-citation-mustang.jpg', caption: 'A Cessna Citation Mustang. Photo: N7912, CC BY 3.0, via Wikimedia Commons.' },
  { pattern: /\b757\b/i, url: '/editorial/news-boeing-757.jpg', caption: 'A Boeing 757-200. Photo: Acroterion, CC BY-SA 4.0, via Wikimedia Commons.' },
  { pattern: /GP72|Engine Alliance/i, url: '/editorial/news-gp7200.jpg', caption: 'An Engine Alliance GP7200, the A380 engine at the centre of the directive. Photo: Dr Brains, CC0, via Wikimedia Commons.' },
  { pattern: /CFM56/i, url: '/editorial/news-cfm56.jpg', caption: 'A CFM56 high-bypass turbofan. Photo: Manasseh Diverson, CC BY-SA 4.0, via Wikimedia Commons.' },
  { pattern: /\bA320neo\b/i, url: '/editorial/news-a320neo.jpg', caption: 'An Airbus A320neo. Photo: Acroterion, CC BY-SA 4.0, via Wikimedia Commons.' },
  { pattern: /\bA320\b/i, url: '/editorial/airbus-a320-swiss-zurich.jpg', caption: 'A Swiss Airbus A320 climbs out of Zurich Airport. Photo: Metodi Simeonov, CC0, via Wikimedia Commons.' },
  { pattern: /\bA330\b|\bA340\b/i, url: '/editorial/news-a330.jpg', caption: 'An Airbus A330-900. Photo: Acroterion, CC BY-SA 4.0, via Wikimedia Commons.' },
  { pattern: /\b787\b/i, url: '/editorial/news-boeing-787.jpg', caption: 'A Boeing 787-9 Dreamliner. Photo: Acroterion, CC BY-SA 4.0, via Wikimedia Commons.' },
  { pattern: /Embraer|E195|E2\b/i, url: '/editorial/news-embraer-e2.jpg', caption: 'An Embraer E195-E2 at Le Bourget. Photo: Matti Blume, CC BY-SA 4.0, via Wikimedia Commons.' },
  { pattern: /\bH160\b/i, url: '/editorial/news-h160.jpg', caption: 'An Airbus H160 helicopter. Photo: Domenjod, CC BY-SA 4.0, via Wikimedia Commons.' },
  { pattern: /Elixir/i, url: '/editorial/news-light-sport.jpg', caption: 'A light sport aircraft of the class covered by the directive. Photo: Cavebear42, CC BY-SA 3.0, via Wikimedia Commons.' },
  { pattern: /\b737\b/i, url: '/editorial/boeing-737-800-arkefly.jpg', caption: 'A Boeing 737-800. Photo: Danny-14-soetje, public domain, via Wikimedia Commons.' },
];

export function newsImage(post: Pick<NewsLike, 'title' | 'imageUrl' | 'imageCaption'>): { url: string; caption: string } | null {
  if (post.imageUrl) return { url: post.imageUrl, caption: post.imageCaption ?? post.title };
  for (const img of NEWS_IMAGES) if (img.pattern.test(post.title)) return { url: img.url, caption: img.caption };
  return null;
}
