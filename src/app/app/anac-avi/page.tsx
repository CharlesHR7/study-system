import Link from 'next/link';
import { redirect } from 'next/navigation';

import ForcePtBr from '@/components/anac/ForcePtBr';
import ExamSpaceHome from '@/components/spaces/ExamSpaceHome';
import Ancavi1CourseCard from '@/components/spaces/Ancavi1CourseCard';
import { AnacExamNote } from '@/components/spaces/ExamNotes';
import { getExamSpace, getExamWorldData } from '@/lib/examSpaceServer';
import { getHubUser } from '@/lib/hub/server';
import { ROUTES } from '@/lib/routes';
import { LICENCE_SPACE_DEFS } from '@/lib/spaces';

export const dynamic = 'force-dynamic';

// LEARNING SPACE — ANAC Aviônicos (AVI) (separadores reais, dono
// 21/dez/2026 — "o site todo"): a antiga "Aviônicos — Início" entra
// na concha dos espaços (ExamSpaceHome), como a Licence M em
// a0be9f2. Com o Básico partilhado na mesma lista de matérias e no
// progresso (ver a nota na página da CEL). Área ANAC em PT-BR fixa
// (ForcePtBr). Destinos e textos de hoje verbatim.
const DEF = LICENCE_SPACE_DEFS.find((d) => d.id === 'anac-avi')!;

export default async function AnacAviSpacePage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const [space, world, basico] = await Promise.all([
    getExamSpace({ id: user.id, email: user.email }, DEF),
    getExamWorldData(user.id, 'anac-avi'),
    getExamWorldData(user.id, 'anac-basico'),
  ]);

  return (
    <>
      <ForcePtBr />
      <ExamSpaceHome
        space={space}
        familyLabel="ANAC One"
        familyHref={ROUTES.anac}
        productId="anac-avi"
        rows={[
          { world: 'anac-avi', moduleId: 'avi', href: ROUTES.anacAviModule },
          { world: 'anac-basico', moduleId: 'basico', href: ROUTES.anacBasicoModule },
        ]}
        groups={[
          { world: 'anac-avi', label: 'ANAC — AVI', modules: world.modules },
          { world: 'anac-basico', label: 'ANAC — Básico', modules: basico.modules },
        ]}
        sessions={[...world.sessions, ...basico.sessions]}
        intro={
          <p>
            Prepare-se para a habilitação Aviônicos do MMA (RBAC 65): eletrônica básica, eletrônica digital, instrumentos, sistemas elétricos de aeronaves, comunicação e navegação, inspeção de aviônicos, partida e proteção — 400 questões em 8 matérias, cada uma explicada com a fonte oficial. O módulo Básico está incluído neste passe.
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
        courseSlot={<Ancavi1CourseCard licenceId="anac-avi" />}
      />
    </>
  );
}
