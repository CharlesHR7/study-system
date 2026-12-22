import { redirect } from 'next/navigation';

import ExamSpaceHome from '@/components/spaces/ExamSpaceHome';
import Faap1CourseCard from '@/components/spaces/Faap1CourseCard';
import { FaaExamNote } from '@/components/spaces/ExamNotes';
import { getExamSpace, getExamWorldData } from '@/lib/examSpaceServer';
import { getHubUser } from '@/lib/hub/server';
import { ROUTES } from '@/lib/routes';
import type { SpaceDef } from '@/lib/spaces';

export const dynamic = 'force-dynamic';

// LEARNING SPACE — FAA Powerplant (AMP) (separadores reais, dono
// 21/dez/2026 — "o site todo"): a antiga "Powerplant — Home" entra
// na concha dos espaços (ExamSpaceHome), como a Licence M em
// a0be9f2. Def sintética desta prova — ver a nota na página da
// General e lib/examSpaceServer. Destinos de hoje intactos: o
// módulo (ROUTES.faaPowerplantExam) e o UnlockCard da prova;
// textos da home antiga verbatim (introdução e nota).
const DEF: SpaceDef = {
  id: 'faa-powerplant',
  family: 'faa',
  name: 'FAA — Powerplant (AMP)',
  meta: 'FAA · Mechanic Powerplant written exam',
  productKeys: ['faa-powerplant'],
  home: '/app/faa-powerplant',
  progressWorlds: ['faa-powerplant'],
  modulePrefix: null,
  sharedBaseId: null,
  emblem: '/emblems/faa.png',
};

export default async function FaaPowerplantSpacePage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const [space, world] = await Promise.all([
    getExamSpace({ id: user.id, email: user.email }, DEF),
    getExamWorldData(user.id, 'faa-powerplant'),
  ]);

  return (
    <ExamSpaceHome
      space={space}
      familyLabel="FAA One"
      familyHref={ROUTES.faa}
      productId="faa-powerplant"
      rows={[{ world: 'faa-powerplant', moduleId: 'powerplant', href: ROUTES.faaPowerplantExam }]}
      groups={[{ world: 'faa-powerplant', label: 'FAA — Powerplant (AMP)', modules: world.modules }]}
      sessions={world.sessions}
      intro={
        <p>
          Prepare for the FAA Mechanic Powerplant written exam: reciprocating and turbine engine theory and construction, engine inspection, fuel and fuel metering, induction and exhaust, ignition and starting, cooling, lubrication, propellers, powerplant electrical, auxiliary power units and fire protection — 500 questions across the 12 ACS areas, each explained with its official source.
        </p>
      }
      note={<FaaExamNote realQuestions={100} />}
      courseSlot={<Faap1CourseCard licenceId="faa-powerplant" />}
    />
  );
}
