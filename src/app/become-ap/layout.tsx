import type { Metadata } from 'next';

// O guia é um componente de cliente; a metadata vive neste layout
// de rota (Fase 1, decisão 6, 16/dez/2026).
export const metadata: Metadata = {
  title: 'How to Obtain an FAA A&P Certificate',
  description:
    'The complete path to the FAA Airframe & Powerplant mechanic certificate: eligibility, the written, oral and practical tests, costs and timelines — a free guide from Hangar 101.',
  alternates: { canonical: '/become-ap' },
};

export default function BecomeApLayout({ children }: { children: React.ReactNode }) {
  return children;
}
