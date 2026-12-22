import Link from 'next/link';
import { redirect } from 'next/navigation';

import ForcePtBr from '@/components/anac/ForcePtBr';
import ExamSpaceHome from '@/components/spaces/ExamSpaceHome';
import Anccel1CourseCard from '@/components/spaces/Anccel1CourseCard';
import { AnacExamNote } from '@/components/spaces/ExamNotes';
import { getExamSpace, getExamWorldData } from '@/lib/examSpaceServer';
import { getHubUser } from '@/lib/hub/server';
import { ROUTES } from '@/lib/routes';
import { LICENCE_SPACE_DEFS } from '@/lib/spaces';

export const dynamic = 'force-dynamic';

// LEARNING SPACE — ANAC Célula (CEL) (separadores reais, dono
// 21/dez/2026 — "o site todo"): a antiga "Célula — Início" entra na
// concha dos espaços (ExamSpaceHome), como a Licence M em a0be9f2.
// A habilitação inclui o módulo Básico partilhado (sharedBaseId da
// def): a linha do Básico vive na MESMA lista de matérias, com os
// dados reais do mundo anac-basico e o destino de hoje
// (ROUTES.anacBasicoModule), e o progresso mostra os dois mundos.
// Área ANAC em PT-BR fixa (ForcePtBr). Textos verbatim.
const DEF = LICENCE_SPACE_DEFS.find((d) => d.id === 'anac-cel')!;

export default async function AnacCelSpacePage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const [space, world, basico] = await Promise.all([
    getExamSpace({ id: user.id, email: user.email }, DEF),
    getExamWorldData(user.id, 'anac-cel'),
    getExamWorldData(user.id, 'anac-basico'),
  ]);

  return (
    <>
      <ForcePtBr />
      <ExamSpaceHome
        space={space}
        familyLabel="ANAC One"
        familyHref={ROUTES.anac}
        productId="anac-cel"
        rows={[
          { world: 'anac-cel', moduleId: 'cel', href: ROUTES.anacCelModule },
          { world: 'anac-basico', moduleId: 'basico', href: ROUTES.anacBasicoModule },
        ]}
        groups={[
          { world: 'anac-cel', label: 'ANAC — CEL', modules: world.modules },
          { world: 'anac-basico', label: 'ANAC — Básico', modules: basico.modules },
        ]}
        sessions={[...world.sessions, ...basico.sessions]}
        intro={
          <p>
            Prepare-se para a habilitação Célula do MMA (RBAC 65): estruturas e controle, entelagem, pintura, reparos estruturais, soldagem, materiais compostos, montagem e alinhamento, proteção, sistemas elétricos, instrumentos, comunicação e navegação, hidráulico e trem de pouso, pneumático e cabine — 500 questões em 14 matérias, cada uma explicada com a fonte oficial. O módulo Básico está incluído neste passe.
          </p>
        }
        subjectsNote={
          <p className="text-sm text-[#64748b]">
            O módulo Básico está incluído neste passe —{' '}
            <Link
              href={ROUTES.anacBasicoModule}
              className="font-semibold text-[#b45309] underline underline-offset-2 hover:text-[#92400e]"
            >
              abrir o Módulo Básico
            </Link>
          </p>
        }
        note={<AnacExamNote />}
        courseSlot={<Anccel1CourseCard licenceId="anac-cel" />}
      />
    </>
  );
}
