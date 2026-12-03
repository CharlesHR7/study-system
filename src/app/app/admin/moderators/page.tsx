import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { redirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { prisma } from '@/lib/prisma';
import { getHubUser } from '@/lib/hub/server';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { ROUTES } from '@/lib/routes';
import ModeratorsClient, { type ModeratorRow } from '@/components/admin/ModeratorsClient';

export const dynamic = 'force-dynamic';

/**
 * Moderadores do Hub One no painel (Charles, 2026-11-29): nomear e
 * revogar AQUI, sem sair do painel. A lista vem da tabela HubModerator
 * (nomeações); moderadores fundadores (grant pleno) não são nomeações e
 * não aparecem — o status deles mora em Access grants. As ações usam a
 * rota existente do Hub; a escada (Especialista primeiro) vale igual.
 */
export default async function AdminModeratorsPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);
  if (!(await isSiteAdmin(user.email))) {
    return <div className="p-6 text-[#334155]">This page is for the site admin only.</div>;
  }

  const rows = await prisma.hubModerator.findMany({
    where: { revokedAt: null },
    orderBy: { appointedAt: 'desc' },
    include: { user: { select: { username: true, email: true } } },
  });
  const appointerIds = [...new Set(rows.map((r) => r.appointedBy))];
  const appointers = appointerIds.length
    ? await prisma.user.findMany({
        where: { id: { in: appointerIds } },
        select: { id: true, username: true, email: true },
      })
    : [];
  const appointerLabel = new Map(appointers.map((u) => [u.id, u.username ?? u.email]));

  const initial: ModeratorRow[] = rows.map((r) => ({
    id: r.id,
    userId: r.userId,
    username: r.user.username,
    email: r.user.email,
    appointedByLabel: appointerLabel.get(r.appointedBy) ?? r.appointedBy,
    createdAt: r.appointedAt.toISOString(),
  }));

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Button asChild variant="outline" className="btn-outline-light">
        <Link href="/app/admin">
          <ArrowLeft className="h-4 w-4" /> Back to Admin panel
        </Link>
      </Button>
      <div>
        <h1 className="text-xl font-bold text-[#0d213f]">Hub Moderators</h1>
        <p className="text-sm text-[#64748b]">
          Appoint and revoke Hub One moderators. Every appointment and revocation is logged.
        </p>
      </div>
      <ModeratorsClient initial={initial} />
    </div>
  );
}
