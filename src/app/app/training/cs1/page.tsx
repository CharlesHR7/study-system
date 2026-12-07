import FamCoursePage from '@/app/app/fam/[course]/page';

// Casa canónica do Chemical Safety One (K-19): /app/training/cs1.
// Par-piloto na branch `cs-one-pilot-preview` (6/dez/2026) — a
// implementação é a mesma da rota /app/fam/[course], como no hf1;
// a Prova Final e o Mural (K-17) chegam na produção integral,
// depois do veredicto do proprietário sobre o par-piloto.
export default function TrainingCs1Page() {
  return <FamCoursePage params={Promise.resolve({ course: 'cs1' })} />;
}
