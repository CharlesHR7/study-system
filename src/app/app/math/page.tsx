import Link from 'next/link';

import { SHEETS } from '@/lib/math/sheets.mjs';
import { hasMathAccess, sheetNeedsMath } from '@/lib/mathAccess';
import MathBuy from '@/components/math/MathBuy';
import MathMap from '@/components/math/MathMap';

export const metadata = { title: 'Math for Mechanics — 84 folhas | Hangar 101' };

export default async function MathCoursePage() {
  const mathAccess = await hasMathAccess();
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
          Math for Mechanics
        </p>
        <h1 className="mt-3 font-display text-3xl font-black tracking-tight md:text-4xl">
          A matemática que as provas cobram, folha a folha.
        </h1>
        <p className="mt-3 max-w-2xl text-slate-200">
          84 folhas em 6 níveis, pelo método Hangar — folhas em passos pequenos, mãozinha a sumir, aprender sozinho: <b>exemplo anotado, depois falta o último passo, depois os dois últimos,
          7 sozinho</b> — uma mudança só por folha, números novos a cada tentativa. Faça no rascunho, digite só a
          solução, corrija só os erros até 100%. Domínio: <b>6/7 sozinho na 1ª tentativa em 2 dias diferentes</b> — pacote do dia ≈20 min (1 folha nova + revisões), diagnóstico rápido para começar um passo abaixo do seu limite. Só a matemática da
          prova e do hangar: frações de calço, torque, lei de Ohm, peso e balanceamento.
        </p>
        <p className="mt-2 text-sm text-slate-200">
          {mathAccess
            ? 'Curso completo desbloqueado na sua conta — as 84 folhas são suas.'
            : 'O curso completo (84 folhas, Nível 0 incluído) abre com o passe: bundle Licença M + Math C$14,90/mês, bundle completo Licença M + English + Math C$16,90/mês ou só a matemática C$39,90/12 meses.'}
        </p>
        {mathAccess ? null : <MathBuy />}
      </header>
      <MathMap
        sheets={SHEETS.map((s) => ({
          id: s.id,
          title: s.title,
          level: s.level,
          en: s.en,
          locked: sheetNeedsMath(s.level) && !mathAccess,
        }))}
      />
    </div>
  );
}
