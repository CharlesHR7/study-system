import FamMuralPage from '@/app/app/fam/[course]/mural/page';

// Mural do EWIS One na rota canónica
// /app/training/ewis1/mural (K-17): a implementação é a mesma da
// rota /app/fam/[course]/mural.
export default function TrainingEwis1MuralPage() {
  return <FamMuralPage params={Promise.resolve({ course: 'ewis1' })} />;
}
