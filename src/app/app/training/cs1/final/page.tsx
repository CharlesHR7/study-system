import FamFinalTestPage from '@/app/app/fam/[course]/final/page';

// Prova Final do Chemical Safety One na rota canónica
// /app/training/cs1/final (K-17/K-19): a implementação é a mesma da
// rota /app/fam/[course]/final.
export default function TrainingCs1FinalPage() {
  return <FamFinalTestPage params={Promise.resolve({ course: 'cs1' })} />;
}
