import type { MetadataRoute } from 'next';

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
  '/terms',
  '/privacy',
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PUBLIC_PATHS.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : 0.7,
  }));
}
