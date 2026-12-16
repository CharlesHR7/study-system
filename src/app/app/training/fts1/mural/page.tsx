import FamMuralPage from '@/app/app/fam/[course]/mural/page';

// Mural do Fuel Tank Safety One na rota canónica
// /app/training/fts1/mural (K-17): a implementação é a mesma da
// rota /app/fam/[course]/mural.
export default function TrainingFts1MuralPage() {
  return <FamMuralPage params={Promise.resolve({ course: 'fts1' })} />;
}
