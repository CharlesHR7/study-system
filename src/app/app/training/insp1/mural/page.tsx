import FamMuralPage from '@/app/app/fam/[course]/mural/page';

// Mural do Aircraft Inspection One na rota canónica
// /app/training/insp1/mural (K-17): a implementação é a mesma da
// rota /app/fam/[course]/mural.
export default function TrainingInsp1MuralPage() {
  return <FamMuralPage params={Promise.resolve({ course: 'insp1' })} />;
}
