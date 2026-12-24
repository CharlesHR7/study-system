import { getPublishedNews } from '@/lib/editorial';
import { newsCategory, newsExcerpt, newsPath } from '@/lib/news-public';

// ISR (23/dez/2026, auditoria de CPU da Vercel): o polling dos
// leitores de feeds deixa de correr função+BD a cada pedido.
export const revalidate = 300;

const BASE = 'https://hangar101.app';

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** RSS público da Aviation News (fase 1 editorial, 19/dez/2026). */
export async function GET() {
  const posts = await getPublishedNews();
  const items = posts
    .map((p) => {
      const link = `${BASE}${newsPath(p)}`;
      const date = (p.publishedAt ?? p.createdAt).toUTCString();
      return `    <item>
      <title>${esc(p.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${date}</pubDate>
      <category>${esc(newsCategory(p))}</category>
      <description>${esc(newsExcerpt(p, 300))}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Hangar 101 — Aviation News</title>
    <link>${BASE}/aviation-news</link>
    <atom:link href="${BASE}/aviation-news/rss.xml" rel="self" type="application/rss+xml" />
    <description>Aviation news explained for maintenance professionals, from official sources.</description>
    <language>en</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=1800' },
  });
}
