import FamFinalTestPage from '@/app/app/fam/[course]/final/page';

// Prova Final do Dangerous Goods One na rota canónica
// /app/training/dgr1/final (K-17 aplicado ao K-18): a implementação
// é a mesma da rota /app/fam/[course]/final.
export default function TrainingDgr1FinalPage() {
  return <FamFinalTestPage params={Promise.resolve({ course: 'dgr1' })} />;
}
