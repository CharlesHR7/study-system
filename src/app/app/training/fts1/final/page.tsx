import FamFinalTestPage from '@/app/app/fam/[course]/final/page';

// Prova Final do Fuel Tank Safety One na rota canónica
// /app/training/fts1/final (K-17): a implementação é a mesma da
// rota /app/fam/[course]/final.
export default function TrainingFts1FinalPage() {
  return <FamFinalTestPage params={Promise.resolve({ course: 'fts1' })} />;
}
