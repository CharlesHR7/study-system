import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { getHubProfile, getHubUser } from '@/lib/hub/server';
import { canCreateRoom } from '@/lib/rooms/core';
import { getRoomActor } from '@/lib/rooms/server';
import { T } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';
import { NewRoomForm } from '@/components/rooms/RoomControls';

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
        <Link href={ROUTES.hubRooms} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">
            <ArrowLeft className="h-4 w-4" /> <T k="rmBackToRooms" />
          </Link>
      </div>

      <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <CardHeader>
          <CardTitle className="font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">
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
