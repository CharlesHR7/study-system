import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Hangar 101',
    short_name: 'Hangar 101',
    description:
      'Study for your Transport Canada AME licence exams: 1,400+ commented practice questions, a permanent electronic logbook, A220 familiarization training (FAM One) and the Hub One mechanics community.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#eef1f5',
    theme_color: '#0b1e3a',
    lang: 'en',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
