import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { getHubProfile, getHubUser } from '@/lib/hub/server';
import { canCreateRoom } from '@/lib/rooms/core';
import { getRoomActor } from '@/lib/rooms/server';
import { T } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';
import { NewRoomForm } from '@/components/rooms/RoomControls';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

/**
 * Criar sala (Etapa B, Fase 1): a página explica a restrição a quem
 * não pode — mas a REGRA mora no servidor (POST /api/hub-one/rooms
 * rejeita conta comum com 403; critério A1). Esconder o formulário
 * não é a protecção; é só honestidade de interface.
 */
export default async function NewRoomPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const profile = await getHubProfile(user);
  const actor = await getRoomActor(user, profile);
  const allowed = canCreateRoom(actor);

  return (
    <div className="space-y-6">
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.hubRooms}>
            <ArrowLeft className="h-4 w-4" /> <T k="rmBackToRooms" />
          </Link>
        </Button>
      </div>

      <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
        <CardHeader>
          <CardTitle className="text-base text-[#0d213f]">
            <T k="rmNewRoom" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          {allowed ? (
            <NewRoomForm />
          ) : (
            <p className="text-sm text-[#334155]">
              <T k="rmNewRoomDenied" />
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
