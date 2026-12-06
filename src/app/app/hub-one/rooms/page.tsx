import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, DoorOpen, Plus } from 'lucide-react';

import { getHubProfile, getHubUser } from '@/lib/hub/server';
import { canCreateRoom } from '@/lib/rooms/core';
import { getRoomActor, listCommunityRooms } from '@/lib/rooms/server';
import { Plural, T } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

/**
 * Directório "Salas da Comunidade" (Etapa B, Fase 1; pacote §1.6):
 * o ÚNICO sítio onde as salas de membros se listam — nunca misturadas
 * nas listagens das salas por aeronave (critério A7). Cada cartão
 * carrega a etiqueta permanente de sala de membro.
 */
export default async function CommunityRoomsPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const profile = await getHubProfile(user);
  const actor = await getRoomActor(user, profile);
  const rooms = await listCommunityRooms();

  return (
    <div className="space-y-6">
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.hubOne}>
            <ArrowLeft className="h-4 w-4" /> <T k="rmBackToHub" />
          </Link>
        </Button>
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
          <T k="rmTitle" />
        </h1>
        <p className="text-sm text-[#334155] max-w-2xl">
          <T k="rmSubtitle" /> <T k="rmDirectoryNote" />
        </p>
      </div>

      {canCreateRoom(actor) ? (
        <div>
          <Button asChild className="btn-amber h-10">
            <Link href={ROUTES.hubRoomsNew}>
              <Plus className="h-4 w-4" /> <T k="rmNewRoom" />
            </Link>
          </Button>
        </div>
      ) : (
        <p className="text-xs text-[#64748b]">
          <T k="rmNewRoomDenied" />
        </p>
      )}

      {rooms.length === 0 ? (
        <p className="text-sm text-[#64748b]">
          <T k="huRoomsEmpty" />
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room) => (
            <Link key={room.id} href={`/app/hub-one/rooms/${room.slug}`} className="block">
              <Card className="h-full rounded-[30px] border-[#d7dee8] bg-white shadow-sm transition-all hover:bg-[#f7f8fa] hover:shadow-md">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-sm text-[#0d213f]">
                    <span className="h-8 w-8 rounded-2xl bg-[#0b1e3a] flex items-center justify-center">
                      <DoorOpen className="h-4 w-4 text-white" />
                    </span>
                    {room.name}
                  </CardTitle>
                  <CardDescription className="text-xs text-[#64748b]">
                    <T k="rmMemberLabel" />
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  {room.description && (
                    <p className="mb-3 line-clamp-3 text-sm text-[#334155]">{room.description}</p>
                  )}
                  <div className="flex flex-wrap gap-2 text-xs text-[#334155]">
                    <span className="rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-2.5 py-1">
                      <Plural count={room.postCount} one="hbPostOne" many="hbPostMany" />
                    </span>
                    <span className="rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-2.5 py-1 uppercase">
                      {room.language}
                    </span>
                  </div>
                  <p className="mt-3 text-xs font-semibold text-[#1d4ed8]">
                    <T k="rmEnter" /> →
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
