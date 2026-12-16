import type { Metadata } from 'next';

// O guia é um componente de cliente; a metadata vive neste layout
// de rota (mesmo padrão dos guias /become-ame, /become-ap, /become-mma
// e /become-ame-brazil).
export const metadata: Metadata = {
  title: 'How to Become an EASA Part-66 Licensee',
  description:
    'The complete path to the European aircraft maintenance licence: the Part-66 categories A, B1, B2, B3 and C, the module examinations and their 75% pass mark, the experience requirements by category and route, type ratings, and how to apply. A free guide from Hangar 101.',
  alternates: { canonical: '/become-easa' },
};

export default function BecomeEasaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
