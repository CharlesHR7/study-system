import type { MetadataRoute } from 'next';

import { getHistoryTimeline, getPublishedNews } from '@/lib/editorial';
import { CASES } from '@/lib/cases';
import { historyPath } from '@/lib/history-public';
import { newsPath } from '@/lib/news-public';

const BASE = 'https://hangar101.app';

// Public pages only — nothing behind login belongs in the sitemap.
const PUBLIC_PATHS = [
  '/',
  '/pricing',
  '/catalog',
  '/instructions',
  '/about',
  '/help',
  '/become-ame',
  '/become-ame-brazil',
  '/become-easa',
  '/sample-quiz',
  '/english-for-mechanics',
  '/math-for-mechanics',
  '/metrology-for-mechanics',
  '/study-sheets',
  '/handbook',
  '/become-ap',
  '/become-mma',
  '/aviation',
  '/aviation-news',
  '/aviation-history',
  '/investigation-cases',
  '/editorial-policy',
  '/terms',
  '/privacy',
] as const;

// ISR (23/dez/2026, auditoria de CPU da Vercel): sem isto o sitemap
// regenerava com 3 consultas à BD a cada pedido dos crawlers — passa
// a ser gerado no máximo 1×/hora.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const pages: MetadataRoute.Sitemap = PUBLIC_PATHS.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency: path === '/' || path === '/aviation' || path === '/aviation-news' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : path === '/aviation' ? 0.8 : 0.7,
  }));
  // Artigos públicos da Aviation News (fase 1 editorial, 19/dez/2026).
  const posts = await getPublishedNews();
  const articles: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${BASE}${newsPath(p)}`,
    lastModified: p.publishedAt ?? p.createdAt,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));
  // Entradas públicas da History (19/dez/2026) — quem procura uma
  // aeronave no Google pode cair aqui.
  const history = await getHistoryTimeline();
  const entries: MetadataRoute.Sitemap = history.map((e) => ({
    url: `${BASE}${historyPath(e)}`,
    lastModified: e.createdAt,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));
  // Casos públicos (19/dez/2026) — em código, sem data de publicação.
  const cases: MetadataRoute.Sitemap = CASES.map((c) => ({
    url: `${BASE}/investigation-cases/${c.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));
  return [...pages, ...articles, ...entries, ...cases];
}
