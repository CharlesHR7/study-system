import type { Metadata } from 'next';

// O guia é um componente de cliente; a metadata vive neste layout
// de rota (mesmo padrão dos guias /become-ame, /become-ap, /become-mma).
export const metadata: Metadata = {
  title: 'From a Brazilian Licence to the Canadian AME Licence',
  description:
    'The complete bridge for Brazilian-licensed mechanics: how Transport Canada assesses your training, the AME examinations, the experience requirements — and how to build the Appendix B task logbook from the work you already did in Brazil. A free guide from Hangar 101.',
  alternates: { canonical: '/become-ame-brazil' },
};

export default function BecomeAmeBrazilLayout({ children }: { children: React.ReactNode }) {
  return children;
}
