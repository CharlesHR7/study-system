'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';

import FamTestContent from '@/components/fam/FamTestContent';

// Prática do curso demo (HF1) para visitantes anónimos: o MESMO
// componente da app, alimentado pela mesma API de questões — que
// serve o curso demo sem sessão (régua DEMO, foundingAccess.ts).
// Sem FamProgressSync: guardar progresso exige conta. (O botão
// "voltar ao curso" dentro do FamTestContent aponta para a página
// do curso na app; a navegação da demo fica na faixa acima.)
export default function DemoTestPage() {
  const params = useParams<{ module: string }>();
  const moduleParam = String(params?.module ?? '');
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link href="/demo/human-factors-one" className="text-sm font-semibold text-[#0c1f3f] underline underline-offset-4">
          ← Human Factors One · curso demo
        </Link>
        <Link href={`/demo/human-factors-one/${moduleParam}/lessons`} className="text-sm font-semibold text-[#0c1f3f] underline underline-offset-4">
          Voltar às aulas deste módulo
        </Link>
      </div>
      <FamTestContent courseSlug="hf1" moduleParam={moduleParam} />
    </div>
  );
}
