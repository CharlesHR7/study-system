import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { getHubUser } from '@/lib/hub/server';
import { isSiteAdmin } from '@/lib/siteAdmin';
import {
  getBridgeMetrics,
  listAllRoomsForHouse,
  listReservedRoomNameRows,
} from '@/lib/rooms/server';
import { T } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';
import { ReservedNamesManager } from '@/components/rooms/RoomControls';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

/**
 * Painel da casa para as salas de membros (Etapa B, Fase 1): todas as
 * salas (incl. suspensas/encerradas/não listadas), a lista de nomes
 * reservados editável sem deploy, e a leitura da instrumentação da
 * ponte (métricas do pacote §1.8 — a leitura oficial da primeira
 * semana é do 00/11; isto é o contador cru). Os poderes sobre cada
 * sala executam-se na própria sala (controlos da casa, com registo).
 */
export default async function AdminRoomsPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);
  if (!(await isSiteAdmin(user.email))) {
    return <div className="p-6 text-[#334155]">This page is for the site admin only.</div>;
  }

  const [rooms, reserved] = await Promise.all([
    listAllRoomsForHouse(),
    listReservedRoomNameRows(),
  ]);
  const bridge = rooms.find((r) => r.isBridge) ?? null;
  const bridgeMetrics = bridge ? await getBridgeMetrics(bridge) : null;

  return (
    <div className="space-y-6">
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href="/app/admin">
            <ArrowLeft className="h-4 w-4" /> Admin
          </Link>
        </Button>
      </div>

      <h1 className="text-2xl font-bold tracking-tight text-[#0d213f]">
        <T k="rmAdminTitle" />
      </h1>

      <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-[#0d213f]">
            <T k="rmAdminRoomsTitle" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          {rooms.length === 0 ? (
            <p className="text-sm text-[#64748b]">
              <T k="huRoomsEmpty" />
            </p>
          ) : (
            <ul className="divide-y divide-[#eef1f5]">
              {rooms.map((r) => (
                <li key={r.id} className="flex flex-wrap items-center gap-2 py-2.5 text-sm">
                  <Link
                    href={`/app/hub-one/rooms/${r.slug}`}
                    className="font-semibold text-[#1d4ed8] underline underline-offset-2"
                  >
                    {r.name}
                  </Link>
                  <span className="rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-2 py-0.5 text-xs text-[#334155]">
                    {r.status}
                    {r.listed ? '' : ' · unlisted'}
                    {r.isBridge ? ' · bridge' : ''}
                  </span>
                  <span className="text-xs text-[#64748b]">
                    {r.ownerName} · {r.language.toUpperCase()} · {r.postCount} posts
                  </span>
                </li>
              ))}
            </ul>
          )}
          {bridge && bridgeMetrics && (
            <div className="mt-4 rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] px-4 py-3 text-xs leading-relaxed text-[#334155]">
              <strong className="text-[#0d213f]">{bridge.name}</strong> — posts{' '}
              {bridgeMetrics.roomPosts} · replies {bridgeMetrics.roomReplies} · contributors{' '}
              {bridgeMetrics.distinctContributors} (7d {bridgeMetrics.contributorsActive7d} · 30d{' '}
              {bridgeMetrics.contributorsActive30d}) · traversal {bridgeMetrics.traversalContributors}{' '}
              · validated from contributors {bridgeMetrics.validatedFromContributors}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-[#0d213f]">
            <T k="rmAdminReservedTitle" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ReservedNamesManager
            initial={reserved.map((r) => ({
              id: r.id,
              value: r.value,
              kind: r.kind,
              note: r.note,
              createdBy: r.createdBy,
              active: r.active,
            }))}
          />
        </CardContent>
      </Card>
    </div>
  );
}
