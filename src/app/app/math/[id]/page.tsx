import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SHEETS } from '@/lib/math/sheets.mjs';
import { hasMathAccess, sheetNeedsMath } from '@/lib/mathAccess';
import MathBuy from '@/components/math/MathBuy';
import MathSheetPlayer from '@/components/math/MathSheetPlayer';

// Porta do servidor: folha dos níveis 1–5 sem entitlement 'math'
// premium (ou dono/validador pleno) não renderiza exercício nenhum —
// só a compra. Nível 0 é grátis para registrados.
export default async function MathSheetPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const idx = SHEETS.findIndex((s) => s.id === decodeURIComponent(id));
  if (idx < 0) notFound();
  const sheet = SHEETS[idx];
  if (sheetNeedsMath(sheet.level) && !(await hasMathAccess())) {
    return (
      <div className="page-shell space-y-4">
        <Link href="/app/math" className="text-sm font-bold text-[#b45309]">
          ← Math for Mechanics
        </Link>
        <h1 className="font-display text-2xl font-extrabold text-[#0b1e3a]">
          Folha {sheet.id} · {sheet.title} — {sheet.level}
        </h1>
        <p className="text-slate-700">
          Esta folha faz parte dos níveis 1–5 do Math for Mechanics. O Nível 0 (13 folhas)
          continua grátis para registrados — comece por lá, ou desbloqueie as 84 folhas:
        </p>
        <p className="text-sm text-slate-600">
          Bundle Licença M + Math C$14,90/mês, bundle completo Licença M + English + Math C$16,90/mês, ou só a matemática C$39,90 por 12 meses.
        </p>
        <MathBuy />
      </div>
    );
  }
  const nextSheet = SHEETS[idx + 1];
  return (
    <div className="page-shell">
      <MathSheetPlayer
        sheetId={sheet.id}
        mode="course"
        next={nextSheet ? { id: nextSheet.id, title: nextSheet.title } : null}
      />
    </div>
  );
}
