import type { Metadata } from 'next';

import HomePage from '@/components/home/HomePage';
import { formatEditorialDate, getLatestNews } from '@/lib/editorial';
import { newsCategory, newsPath } from '@/lib/news-public';

// A landing é um componente de cliente (vive do LanguageProvider);
// este wrapper de servidor existe para a página poder declarar a
// sua metadata — Fase 1 da reorganização (decisão 6 do dono,
// 16/dez/2026): títulos/descrições por página + canonical, sem
// hreflang (a língua é uma preferência do cliente sobre o MESMO
// URL). O conteúdo mora em components/home/HomePage.tsx.
// Desde 19/dez/2026 o wrapper também busca as últimas manchetes
// da Aviation News pública para a secção revista da landing —
// a landing continua a vender licenças primeiro.
export const metadata: Metadata = {
  title: 'Hangar 101 — Aircraft Maintenance Exam Prep & Training',
  description:
    'Pass your aircraft maintenance licence exam — AME (Transport Canada), FAA A&P, ANAC MMA and EASA Part-66 question banks in the real exam format, aircraft familiarization courses and continuing training. Start free, no card required.',
  alternates: { canonical: '/' },
};

export const dynamic = 'force-dynamic';

export default async function Page() {
  const posts = await getLatestNews(3);
  const headlines = posts.map((p) => ({
    title: p.title,
    href: newsPath(p),
    category: newsCategory(p),
    date: formatEditorialDate(p.publishedAt ?? p.createdAt),
  }));
  return <HomePage headlines={headlines} />;
}
