import FamCoursePage from '@/app/app/fam/[course]/page';

// Casa canónica do Chemical Safety One (K-19): /app/training/cs1.
// A implementação é a mesma da rota /app/fam/[course], como no hf1;
// a Prova Final e o Mural (K-17) vivem em /app/training/cs1/final e
// /app/training/cs1/mural desde a produção integral (6/dez/2026).
export default function TrainingCs1Page() {
  return <FamCoursePage params={Promise.resolve({ course: 'cs1' })} />;
}
