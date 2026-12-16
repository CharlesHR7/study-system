import FamMuralPage from '@/app/app/fam/[course]/mural/page';

// Mural do Winter Operations One na rota canónica
// /app/training/wops1/mural (K-17): a implementação é a mesma da
// rota /app/fam/[course]/mural.
export default function TrainingWops1MuralPage() {
  return <FamMuralPage params={Promise.resolve({ course: 'wops1' })} />;
}
