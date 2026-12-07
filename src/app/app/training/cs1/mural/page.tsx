import FamMuralPage from '@/app/app/fam/[course]/mural/page';

// Mural do Chemical Safety One na rota canónica
// /app/training/cs1/mural (K-17/K-19): a implementação é a mesma da
// rota /app/fam/[course]/mural.
export default function TrainingCs1MuralPage() {
  return <FamMuralPage params={Promise.resolve({ course: 'cs1' })} />;
}
