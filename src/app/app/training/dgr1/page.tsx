import FamCoursePage from '@/app/app/fam/[course]/page';

// Casa canónica do Dangerous Goods One (K-18): /app/training/dgr1.
// Par-piloto na branch `dgr-one-pilot-preview` (6/dez/2026) — a
// implementação é a mesma da rota /app/fam/[course], como no hf1;
// a Prova Final e o Mural (K-17) chegam na produção integral,
// depois do veredicto do proprietário sobre o par-piloto.
export default function TrainingDgr1Page() {
  return <FamCoursePage params={Promise.resolve({ course: 'dgr1' })} />;
}
