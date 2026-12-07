import FamMuralPage from '@/app/app/fam/[course]/mural/page';

// Mural do Human Factors One na rota canónica
// /app/training/hf1/mural (K-17): a implementação é a mesma da rota
// /app/fam/[course]/mural.
export default function TrainingHf1MuralPage() {
  return <FamMuralPage params={Promise.resolve({ course: 'hf1' })} />;
}
