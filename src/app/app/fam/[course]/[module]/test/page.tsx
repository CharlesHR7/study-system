'use client';

import { useParams } from 'next/navigation';

import FamTestContent from '@/components/fam/FamTestContent';
import FamProgressSync from '@/components/fam/FamProgressSync';

// Casca fina: o corpo da prova vive em FamTestContent (partilhado com
// a rota de treinamento, que não tem o segmento [course]).
export default function FamTestPage() {
  const params = useParams<{ course: string; module: string }>();
  const courseSlug = String(params?.course ?? '');
  return (
    <>
      {/* Sincronização do progresso com o servidor (Fase 1 FAA):
          a nota da prova gravada pelo motor sobe ao sair/voltar. */}
      <FamProgressSync courseSlug={courseSlug} />
      <FamTestContent
        courseSlug={courseSlug}
        moduleParam={String(params?.module ?? '')}
      />
    </>
  );
}
