import FamFinalTestPage from '@/app/app/fam/[course]/final/page';

// Prova Final do Winter Operations One na rota canónica
// /app/training/wops1/final (K-17): a implementação é a mesma da
// rota /app/fam/[course]/final.
export default function TrainingWops1FinalPage() {
  return <FamFinalTestPage params={Promise.resolve({ course: 'wops1' })} />;
}
