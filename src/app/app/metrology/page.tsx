import Link from 'next/link';

import { SHEETS } from '@/lib/metrology/sheets.mjs';
import { hasMetrologyAccess, sheetNeedsMetrology } from '@/lib/metrologyAccess';
import MetrologyBuy from '@/components/metrology/MetrologyBuy';
import MetrologyMap from '@/components/metrology/MetrologyMap';

export const metadata = { title: 'Metrology for Mechanics — 42 folhas | Hangar 101' };

export default async function MetrologyCoursePage() {
  const metrologyAccess = await hasMetrologyAccess();
  return (
    <div className="page-shell space-y-6">
      <Link
        href="/app/skills"
        className="inline-block text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4"
      >
        ← Prateleira de Habilidades
      </Link>
      <header className="rounded-[24px] bg-[#0b1e3a] px-5 py-8 text-white md:px-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
          Metrology for Mechanics
        </p>
        <h1 className="mt-3 font-display text-3xl font-black tracking-tight md:text-4xl">
          Medir como profissional, folha a folha.
        </h1>
        <p className="mt-3 max-w-2xl text-slate-200">
          42 folhas em 6 níveis, pelo método Hangar — folhas em passos pequenos, mãozinha a sumir,
          aprender sozinho: <b>brief da ferramenta, exemplo anotado, depois falta o último passo,
          depois os dois últimos, 7 sozinho</b> — uma mudança só por folha, números novos a cada
          tentativa. Faça no rascunho, digite só a solução, corrija só os erros até 100%. Domínio:{' '}
          <b>6/7 sozinho na 1ª tentativa em 2 dias diferentes</b> — pacote do dia ≈20 min,
          diagnóstico rápido para começar um passo abaixo do seu limite. Paquímetro, micrômetro,
          relógio comparador, calibre de folga, súbito, tolerâncias e a decisão serve/condena.
        </p>
        <p className="mt-2 text-sm text-slate-200">
          {metrologyAccess
            ? 'Curso completo desbloqueado na sua conta — as 42 folhas são suas.'
            : 'O curso completo (42 folhas, Nível 0 incluído) abre com o passe: Metrology avulso C$39,90/12 meses — add-on sobre qualquer bundle (os bundles mensais não incluem Metrology).'}
        </p>
        {metrologyAccess ? null : <MetrologyBuy />}
      </header>
      <MetrologyMap
        sheets={SHEETS.map((s) => ({
          id: s.id,
          title: s.title,
          level: s.level,
          en: s.en,
          change: s.change,
          locked: sheetNeedsMetrology(s.level) && !metrologyAccess,
        }))}
      />
    </div>
  );
}
