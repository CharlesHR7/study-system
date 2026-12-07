import FamFinalTestPage from '@/app/app/fam/[course]/final/page';

// Prova Final do Human Factors One na rota canónica
// /app/training/hf1/final (K-17): a implementação é a mesma da rota
// /app/fam/[course]/final.
export default function TrainingHf1FinalPage() {
  return <FamFinalTestPage params={Promise.resolve({ course: 'hf1' })} />;
}
