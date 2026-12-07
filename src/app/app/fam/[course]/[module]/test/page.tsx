'use client';

import { useParams } from 'next/navigation';

import FamTestContent from '@/components/fam/FamTestContent';

// Casca fina: o corpo da prova vive em FamTestContent (partilhado com
// a rota de treinamento, que não tem o segmento [course]).
export default function FamTestPage() {
  const params = useParams<{ course: string; module: string }>();
  return (
    <FamTestContent
      courseSlug={String(params?.course ?? '')}
      moduleParam={String(params?.module ?? '')}
    />
  );
}
