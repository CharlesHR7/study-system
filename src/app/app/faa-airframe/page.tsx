import { redirect } from 'next/navigation';

import ExamSpaceHome from '@/components/spaces/ExamSpaceHome';
import Faaa1CourseCard from '@/components/spaces/Faaa1CourseCard';
import { FaaExamNote } from '@/components/spaces/ExamNotes';
import { getExamSpace, getExamWorldData } from '@/lib/examSpaceServer';
import { getHubUser } from '@/lib/hub/server';
import { ROUTES } from '@/lib/routes';
import type { SpaceDef } from '@/lib/spaces';

export const dynamic = 'force-dynamic';

// LEARNING SPACE — FAA Airframe (AMA) (separadores reais, dono
// 21/dez/2026 — "o site todo"): a antiga "Airframe — Home" entra na
// concha dos espaços (ExamSpaceHome), como a Licence M em a0be9f2.
// Def sintética desta prova — ver a nota na página da General e
// lib/examSpaceServer. Destinos de hoje intactos: o módulo
// (ROUTES.faaAirframeExam) e o UnlockCard da prova; textos da home
// antiga verbatim (introdução e nota).
const DEF: SpaceDef = {
  id: 'faa-airframe',
  family: 'faa',
  name: 'FAA — Airframe (AMA)',
  meta: 'FAA · Mechanic Airframe written exam',
  productKeys: ['faa-airframe'],
  home: '/app/faa-airframe',
  progressWorlds: ['faa-airframe'],
  modulePrefix: null,
  sharedBaseId: null,
  emblem: '/emblems/faa.png',
};

export default async function FaaAirframeSpacePage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const [space, world] = await Promise.all([
    getExamSpace({ id: user.id, email: user.email }, DEF),
    getExamWorldData(user.id, 'faa-airframe'),
  ]);

  return (
    <ExamSpaceHome
      space={space}
      familyLabel="FAA One"
      familyHref={ROUTES.faa}
      productId="faa-airframe"
      rows={[{ world: 'faa-airframe', moduleId: 'airframe', href: ROUTES.faaAirframeExam }]}
      groups={[{ world: 'faa-airframe', label: 'FAA — Airframe (AMA)', modules: world.modules }]}
      sessions={world.sessions}
      intro={
        <p>
          Prepare for the FAA Mechanic Airframe written exam: metallic and non-metallic structures and repairs, flight controls, inspection, landing gear, hydraulic and pneumatic systems, environmental systems, instruments, communication and navigation, fuel, electrical, ice and rain protection, fire protection, rotorcraft fundamentals and water &amp; waste — 600 questions across the 15 ACS areas, each explained with its official source.
        </p>
      }
      note={<FaaExamNote realQuestions={100} />}
      courseSlot={<Faaa1CourseCard licenceId="faa-airframe" />}
    />
  );
}
