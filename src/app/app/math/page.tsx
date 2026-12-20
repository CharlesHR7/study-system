import { SHEETS } from '@/lib/math/sheets.mjs';
import { hasMathAccess, sheetNeedsMath } from '@/lib/mathAccess';
import MathBuy from '@/components/math/MathBuy';
import MathMap from '@/components/math/MathMap';

export const metadata = { title: 'Math for Mechanics — 84 folhas | Hangar 101' };

export default async function MathCoursePage() {
  const mathAccess = await hasMathAccess();
  return (
    <div className="page-shell space-y-6">
      <header className="rounded-[30px] bg-[#0c1f3f] px-5 py-8 text-white md:px-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
          Math for Mechanics
        </p>
        <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">
          A matemática que as provas cobram, folha a folha.
        </h1>
        <p className="mt-3 max-w-2xl text-slate-200">
          84 folhas em 6 níveis, pelo método Hangar — folhas em passos pequenos, mãozinha a sumir, aprender sozinho: <b>3 exercícios guiados com a mãozinha a sumir,
          7 sozinho</b>, números novos a cada tentativa. Faça no seu rascunho e digite só a
          solução. Domínio: <b>6 dos 7 sozinho</b> (os guiados não mascaram) — e a folha volta na revisão espaçada. Só a matemática da
          prova e do hangar: frações de calço, torque, lei de Ohm, peso e balanceamento.
        </p>
        <p className="mt-2 text-sm text-slate-200">
          {mathAccess
            ? 'Níveis 1–5 desbloqueados na tua conta — as 84 folhas são tuas.'
            : 'Nível 0 (13 folhas) grátis para registados. Níveis 1–5: bundle Licença M + Math C$14,90/mês, bundle completo Licença M + English + Math C$16,90/mês ou só a matemática C$39,90/12 meses.'}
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
