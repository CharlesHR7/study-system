import FamCoursePage from '@/app/app/fam/[course]/page';

// Casa canónica do Fuel Tank Safety One: /app/training/fts1.
// A implementação é a mesma da rota /app/fam/[course], como no hf1;
// a Prova Final e o Mural (K-17) vivem em /app/training/fts1/final e
// /app/training/fts1/mural desde a produção (16/dez/2026).
export default function TrainingFts1Page() {
  return <FamCoursePage params={Promise.resolve({ course: 'fts1' })} />;
}
