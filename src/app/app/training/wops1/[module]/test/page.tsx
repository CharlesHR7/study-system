'use client';

import { useParams } from 'next/navigation';

import FamTestContent from '@/components/fam/FamTestContent';

// Prova de módulo do Winter Operations One na rota canónica
// /app/training/wops1/<módulo>/test: o corpo é o mesmo da rota
// /app/fam/[course]/[module]/test (FamTestContent) — o curso vem por
// prop porque esta rota não tem o segmento [course].
export default function TrainingWops1TestPage() {
  const params = useParams<{ module: string }>();
  return (
    <FamTestContent courseSlug="wops1" moduleParam={String(params?.module ?? '')} />
  );
}
