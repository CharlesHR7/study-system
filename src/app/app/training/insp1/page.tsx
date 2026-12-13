import FamCoursePage from '@/app/app/fam/[course]/page';

// Casa canónica do Aircraft Inspection One: /app/training/insp1.
// A implementação é a mesma da rota /app/fam/[course], como no hf1;
// a Prova Final e o Mural (K-17) vivem em /app/training/insp1/final e
// /app/training/insp1/mural desde a produção (13/dez/2026).
export default function TrainingInsp1Page() {
  return <FamCoursePage params={Promise.resolve({ course: 'insp1' })} />;
}
