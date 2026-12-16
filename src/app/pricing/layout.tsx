import type { Metadata } from 'next';

// A página de preços é um componente de cliente; a metadata vive
// neste layout de rota (Fase 1, decisão 6, 16/dez/2026): título/
// descrição próprios + canonical, sem hreflang.
export const metadata: Metadata = {
  title: 'Plans & Pricing',
  description:
    'Licence exam passes for AME (Transport Canada), FAA A&P, ANAC MMA and EASA Part-66, aircraft familiarization courses and the professional logbook. Founding prices until May 31, 2027, a 7-day money-back guarantee, and a free tier from registration.',
  alternates: { canonical: '/pricing' },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
