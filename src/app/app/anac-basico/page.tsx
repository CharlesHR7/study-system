import { redirect } from 'next/navigation';

import ForcePtBr from '@/components/anac/ForcePtBr';
import ExamSpaceHome from '@/components/spaces/ExamSpaceHome';
import Ancbas1CourseCard from '@/components/spaces/Ancbas1CourseCard';
import { AnacExamNote } from '@/components/spaces/ExamNotes';
import { getExamSpace, getExamWorldData } from '@/lib/examSpaceServer';
import { getHubUser } from '@/lib/hub/server';
import { ROUTES } from '@/lib/routes';
import { LICENCE_SPACE_DEFS } from '@/lib/spaces';

export const dynamic = 'force-dynamic';

// LEARNING SPACE — ANAC Básico (separadores reais, dono 21/dez/2026
// — "o site todo"): a antiga "Básico — Início" (cartões soltos)
// entra na concha dos espaços (ExamSpaceHome), como a Licence M em
// a0be9f2. A def é a canónica do registo (LICENCE_SPACE_DEFS); a
// leitura faz-se em lib/examSpaceServer com as mesmas fontes e
// regras da read-model. Área ANAC em PT-BR fixa (ForcePtBr), como
// sempre. Destinos de hoje intactos: o módulo
// (ROUTES.anacBasicoModule) e o UnlockCard; textos da home antiga
// verbatim (introdução e nota, em components/spaces/ExamNotes).
const DEF = LICENCE_SPACE_DEFS.find((d) => d.id === 'anac-basico')!;

export default async function AnacBasicoSpacePage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const [space, world] = await Promise.all([
    getExamSpace({ id: user.id, email: user.email }, DEF),
    getExamWorldData(user.id, 'anac-basico'),
  ]);

  return (
    <>
      <ForcePtBr />
      <ExamSpaceHome
        space={space}
        familyLabel="ANAC One"
        familyHref={ROUTES.anac}
        productId="anac-basico"
        rows={[{ world: 'anac-basico', moduleId: 'basico', href: ROUTES.anacBasicoModule }]}
        groups={[{ world: 'anac-basico', label: 'ANAC — Básico', modules: world.modules }]}
        sessions={world.sessions}
        intro={
          <p>
            Prepare-se para o módulo comum do MMA (RBAC 65): matemática, ciências aplicadas, desenho técnico, inglês técnico, conhecimentos sobre aeronaves, materiais e processos, corrosão, tubulações e conexões, combustíveis e lubrificantes, eletricidade, geradores e motores elétricos, peso e balanceamento, metrologia e ferramentas, inspeção e documentação, manuseio no solo e regulamentação — 400 questões em 16 matérias, cada uma explicada com a fonte oficial.
          </p>
        }
        note={<AnacExamNote />}
        courseSlot={<Ancbas1CourseCard licenceId="anac-basico" />}
      />
    </>
  );
}
