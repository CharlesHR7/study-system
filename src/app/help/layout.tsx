import type { Metadata } from 'next';

// A página de ajuda é um componente de cliente; a metadata vive
// neste layout de rota (Fase 1, decisão 6, 16/dez/2026).
export const metadata: Metadata = {
  title: 'Help & FAQ',
  description:
    'Answers about Hangar 101 accounts, the demo and the passes, study modes, payments, the 7-day refund guarantee and the professional logbook.',
  alternates: { canonical: '/help' },
};

export default function HelpLayout({ children }: { children: React.ReactNode }) {
  return children;
}
