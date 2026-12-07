'use client';

import { useParams } from 'next/navigation';

import FamTestContent from '@/components/fam/FamTestContent';

// Prova de módulo do Human Factors One na rota canónica
// /app/training/hf1/<módulo>/test: o corpo é o mesmo da rota
// /app/fam/[course]/[module]/test (FamTestContent) — o curso vem por
// prop porque esta rota não tem o segmento [course].
export default function TrainingHf1TestPage() {
  const params = useParams<{ module: string }>();
  return (
    <FamTestContent courseSlug="hf1" moduleParam={String(params?.module ?? '')} />
  );
}
