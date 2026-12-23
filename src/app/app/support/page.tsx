import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, LifeBuoy } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { getSessionUser } from '@/lib/serverAuth';
import { prisma } from '@/lib/prisma';
import { caseRef, normalizeCaseStatus, type CaseStatus } from '@/lib/feedbackAdmin';
import { claimUnboundCasesForUser, getCaseMetaMap } from '@/lib/supportCases';

export const dynamic = 'force-dynamic';

// Os meus casos de suporte (22/dez/2026): tudo o que o aluno enviou
// pelos formulários (públicos com a conta ligada, ou dentro da app)
// aparece aqui como CASOS com referência, categoria e estado — e
// cada um abre a conversa inteira, onde ele pode responder.

const CATEGORY_KEY = {
  suporte: 'scCatSuporte',
  pagamento: 'scCatPagamento',
  conteudo: 'scCatConteudo',
  sugestao: 'scCatSugestao',
  reclamacao: 'scCatReclamacao',
  outro: 'scCatOutro',
} as const;

const STATUS_KEY: Record<CaseStatus, 'scStatusNew' | 'scStatusAnswered' | 'scStatusClosed'> = {
  NEW: 'scStatusNew',
  ANSWERED: 'scStatusAnswered',
  CLOSED: 'scStatusClosed',
};

const STATUS_CLS: Record<CaseStatus, string> = {
  NEW: 'bg-amber-100 text-amber-800',
  ANSWERED: 'bg-sky-100 text-sky-800',
  CLOSED: 'bg-emerald-100 text-emerald-800',
};

export default async function MySupportCasesPage() {
  const user = await getSessionUser();
  if (!user) redirect(ROUTES.login);

  // Reclamação ao entrar (dono, 23/dez/2026): casos antigos enviados
  // pelos formulários públicos sem sessão, cujo e-mail gravado é o
  // desta conta, ligam-se a ela antes da lista — passam a aparecer
  // aqui (antes ficavam invisíveis, ligados só ao e-mail). Um único
  // UPDATE idempotente e fail-soft (lib/supportCases).
  await claimUnboundCasesForUser(user);

  const rows = await prisma.feedback.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: 'desc' },
    take: 100,
  });
  const meta = await getCaseMetaMap(rows.map((r) => r.id));

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.appHome}>
            <ArrowLeft className="h-4 w-4" /> <T k="libBack" />
          </Link>
        </Button>
      </div>

      <section className="rounded-[24px] bg-[#0b1e3a] p-6 text-white shadow-[0_8px_28px_rgba(13,33,63,0.12)] md:p-8">
        <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">Hangar 101</div>
        <h1 className="mt-2 flex items-center gap-2 font-display text-3xl font-black tracking-tight">
          <LifeBuoy className="h-7 w-7 text-amber-400" />
          <T k="scMyCases" />
        </h1>
      </section>

      {rows.length === 0 ? (
        <div className="rounded-[20px] border border-[#d7dee8] bg-white px-6 py-6 text-sm text-[#64748b] shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <T k="scMyCasesEmpty" />
        </div>
      ) : (
        <div className="space-y-3">
          {rows.map((r) => {
            const status = normalizeCaseStatus(r.status);
            const category = meta.get(r.id)?.category ?? 'outro';
            return (
              <Link
                key={r.id}
                href={`/app/support/${r.id}`}
                className="block rounded-[20px] border border-[#d7dee8] bg-white px-5 py-4 shadow-[0_8px_28px_rgba(13,33,63,0.05)] transition hover:border-[#0b1e3a]"
              >
                <span className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#0b1e3a]">{caseRef(r.id)}</span>
                  <span className="rounded-full bg-[#0b1e3a] px-2 py-0.5 text-[11px] font-bold text-white">
                    <T k={CATEGORY_KEY[category]} />
                  </span>
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${STATUS_CLS[status]}`}>
                    <T k={STATUS_KEY[status]} />
                  </span>
                  <span className="ml-auto text-xs text-[#94a3b8]">
                    {r.createdAt.toISOString().slice(0, 10)}
                  </span>
                </span>
                <span className="mt-2 block truncate text-sm text-[#475569]">{r.message}</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
