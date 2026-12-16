import type { Metadata } from 'next';

// O guia é um componente de cliente; a metadata vive neste layout
// de rota (Fase 1, decisão 6, 16/dez/2026).
export const metadata: Metadata = {
  title: 'How to Obtain an AME Licence in Canada',
  description:
    'The complete path to a Transport Canada AME licence: categories M1 and M2, the exams, the experience requirements, costs and timelines — a free guide from Hangar 101.',
  alternates: { canonical: '/become-ame' },
};

export default function BecomeAmeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
