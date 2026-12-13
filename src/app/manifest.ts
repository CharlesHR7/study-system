import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Hangar 101',
    short_name: 'Hangar 101',
    description:
      'Prepare for AME (Transport Canada), FAA, ANAC and EASA Part-66 licence exams: commented question banks, aircraft familiarization and training courses, and a permanent electronic logbook.',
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
