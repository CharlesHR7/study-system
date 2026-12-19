import type { MetadataRoute } from 'next';

import { getPublishedNews } from '@/lib/editorial';
import { newsPath } from '@/lib/news-public';

const BASE = 'https://hangar101.app';

// Public pages only — nothing behind login belongs in the sitemap.
const PUBLIC_PATHS = [
  '/',
  '/pricing',
  '/instructions',
  '/about',
  '/help',
  '/become-ame',
  '/become-ame-brazil',
  '/become-easa',
  '/sample-quiz',
  '/handbook',
  '/become-ap',
  '/become-mma',
  '/aviation-news',
  '/editorial-policy',
  '/terms',
  '/privacy',
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const pages: MetadataRoute.Sitemap = PUBLIC_PATHS.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency: path === '/' || path === '/aviation-news' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : 0.7,
  }));
  // Artigos públicos da Aviation News (fase 1 editorial, 19/dez/2026).
  const posts = await getPublishedNews();
  const articles: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${BASE}${newsPath(p)}`,
    lastModified: p.publishedAt ?? p.createdAt,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));
  return [...pages, ...articles];
}
