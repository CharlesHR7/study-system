import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';
import { LanguageProvider } from '@/lib/i18n';

const inter = Inter({ subsets: ['latin'] });

const SITE_TITLE = 'Hangar 101 — Aircraft Maintenance Exam Prep & Training';
const SITE_DESCRIPTION =
  'Prepare for AME (Transport Canada), FAA, ANAC and EASA Part-66 licence exams: commented question banks, aircraft familiarization and training courses, and a permanent electronic logbook.';

export const metadata: Metadata = {
  metadataBase: new URL('https://hangar101.app'),
  title: {
    default: SITE_TITLE,
    // O título leva o GUARDA-CHUVA (Hangar 101), não uma das áreas:
    // Hub One e FAM One são áreas irmãs do AME One, não filhas dele
    // (Charles, 2026-11-29).
    template: '%s • Hangar 101',
  },
  description: SITE_DESCRIPTION,
  appleWebApp: {
    capable: true,
    title: 'Hangar 101',
    statusBarStyle: 'default',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: { url: '/apple-icon.png', sizes: '180x180' },
  },
  openGraph: {
    type: 'website',
    siteName: 'Hangar 101',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: 'https://hangar101.app',
    images: [{ url: '/mascot.webp', alt: 'Hangar 101 mascot — the meerkat mechanic' }],
  },
  twitter: {
    card: 'summary',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/mascot.webp'],
  },
};

export const viewport: Viewport = {
  themeColor: '#0b1e3a',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} ame-bg antialiased`}>
        <LanguageProvider>{children}</LanguageProvider>
        {/* D6 (16/dez/2026): pageviews via Vercel Analytics — sem
            cookies nem fingerprinting; os eventos do topo do funil
            são próprios (lib/funnel.ts → /api/events → FunnelEvent). */}
        <Analytics />
      </body>
    </html>
  );
}
