import { redirect } from 'next/navigation';

import ExamSpaceHome from '@/components/spaces/ExamSpaceHome';
import Faag1CourseCard from '@/components/spaces/Faag1CourseCard';
import { FaaExamNote } from '@/components/spaces/ExamNotes';
import { getExamSpace, getExamWorldData } from '@/lib/examSpaceServer';
import { getHubUser } from '@/lib/hub/server';
import { ROUTES } from '@/lib/routes';
import type { SpaceDef } from '@/lib/spaces';

export const dynamic = 'force-dynamic';

// LEARNING SPACE — FAA General (AMG) (separadores reais, dono
// 21/dez/2026 — "o site todo"): a antiga "General — Home" (cartões
// soltos) entra na concha dos espaços (ExamSpaceHome), como a
// Licence M em a0be9f2. A FAA só tem UMA def agregada no registo
// (faa-ap, a portaria) — o espaço DESTA prova usa uma def sintética,
// calculada em lib/examSpaceServer com as mesmas fontes e regras
// da read-model canónica, sem tocar nos defs da Student Home.
// Destinos de hoje intactos: o módulo (ROUTES.faaGeneralExam) e o
// UnlockCard da prova; textos da home antiga verbatim (introdução
// e nota, em components/spaces/ExamNotes).
const DEF: SpaceDef = {
  id: 'faa-general',
  family: 'faa',
  name: 'FAA — General (AMG)',
  meta: 'FAA · Mechanic General written exam',
  productKeys: ['faa-general'],
  home: '/app/faa-general',
  progressWorlds: ['faa-general'],
  modulePrefix: null,
  sharedBaseId: null,
  emblem: '/emblems/faa.png',
};

export default async function FaaGeneralSpacePage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const [space, world] = await Promise.all([
    getExamSpace({ id: user.id, email: user.email }, DEF),
    getExamWorldData(user.id, 'faa-general'),
  ]);

  return (
    <ExamSpaceHome
      space={space}
      familyLabel="FAA One"
      familyHref={ROUTES.faa}
      productId="faa-general"
      rows={[{ world: 'faa-general', moduleId: 'general', href: ROUTES.faaGeneralExam }]}
      groups={[{ world: 'faa-general', label: 'FAA — General (AMG)', modules: world.modules }]}
      sessions={world.sessions}
      intro={
        <p>
          Prepare for the FAA Mechanic General written exam: regulations and mechanic privileges, applied physics and mathematics, drawings, weight &amp; balance, materials and hardware, fluid lines, cleaning and corrosion control, ground operations, inspection concepts and basic electricity — 400 questions across the 10 ACS areas, each explained with its official source.
        </p>
      }
      note={<FaaExamNote realQuestions={60} />}
      courseSlot={<Faag1CourseCard licenceId="faa-general" />}
    />
  );
}
