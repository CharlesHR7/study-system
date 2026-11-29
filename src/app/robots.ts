import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/app/', '/api/', '/admin/', '/sign/', '/signatory/', '/question/'],
    },
    sitemap: 'https://hangar101.app/sitemap.xml',
  };
}
