import FamFinalTestPage from '@/app/app/fam/[course]/final/page';

// Prova Final do Aircraft Inspection One na rota canónica
// /app/training/insp1/final (K-17): a implementação é a mesma da
// rota /app/fam/[course]/final.
export default function TrainingInsp1FinalPage() {
  return <FamFinalTestPage params={Promise.resolve({ course: 'insp1' })} />;
}
