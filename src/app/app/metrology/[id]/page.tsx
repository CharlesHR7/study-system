import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SHEETS } from '@/lib/metrology/sheets.mjs';
import { hasMetrologyAccess, sheetNeedsMetrology } from '@/lib/metrologyAccess';
import MetrologyBuy from '@/components/metrology/MetrologyBuy';
import MetrologySheetPlayer from '@/components/metrology/MetrologySheetPlayer';

// Porta do servidor: folha dos níveis 1–5 sem entitlement
// 'metrology' premium (ou dono/validador pleno) não renderiza
// exercício nenhum — só a compra. Nível 0 é grátis para registrados.
// ?mode=short abre o conjunto curto de reforço da folha.
export default async function MetrologySheetPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ mode?: string }>;
}) {
  const { id } = await params;
  const { mode } = await searchParams;
  const idx = SHEETS.findIndex((s) => s.id === decodeURIComponent(id));
  if (idx < 0) notFound();
  const sheet = SHEETS[idx];
  if (sheetNeedsMetrology(sheet.level) && !(await hasMetrologyAccess())) {
    return (
      <div className="page-shell space-y-4">
        <Link href="/app/metrology" className="text-sm font-bold text-[#b45309]">
          ← Metrology for Mechanics
        </Link>
        <h1 className="font-display text-2xl font-extrabold text-[#0b1e3a]">
          Folha {sheet.id} · {sheet.title} — {sheet.level}
        </h1>
        <p className="text-slate-700">
          Esta folha faz parte dos níveis 1–5 do Metrology for Mechanics. O Nível 0 (6 folhas)
          continua grátis para registrados — comece por lá, ou desbloqueie as 42 folhas:
        </p>
        <p className="text-sm text-slate-600">
          Metrology avulso C$39,90 por 12 meses — add-on sobre qualquer bundle (os bundles
          mensais não incluem Metrology).
        </p>
        <MetrologyBuy />
      </div>
    );
  }
  const nextSheet = SHEETS[idx + 1];
  return (
    <div className="page-shell">
      <MetrologySheetPlayer
        sheetId={sheet.id}
        mode={mode === 'short' ? 'short' : 'course'}
        next={nextSheet ? { id: nextSheet.id, title: nextSheet.title } : null}
      />
    </div>
  );
}
