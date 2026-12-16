import type { Metadata } from 'next';

// O guia é um componente de cliente; a metadata vive neste layout
// de rota (Fase 1, decisão 6, 16/dez/2026).
export const metadata: Metadata = {
  title: 'How to Obtain an MMA Licence in Brazil',
  description:
    'The complete path to an ANAC MMA licence in Brazil: the basic module and the specialties (airframe, powerplant and avionics), the exams, experience and timelines — a free guide from Hangar 101.',
  alternates: { canonical: '/become-mma' },
};

export default function BecomeMmaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
