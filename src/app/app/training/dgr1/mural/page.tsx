import FamMuralPage from '@/app/app/fam/[course]/mural/page';

// Mural do Dangerous Goods One na rota canónica
// /app/training/dgr1/mural (K-17 aplicado ao K-18): a implementação
// é a mesma da rota /app/fam/[course]/mural.
export default function TrainingDgr1MuralPage() {
  return <FamMuralPage params={Promise.resolve({ course: 'dgr1' })} />;
}
