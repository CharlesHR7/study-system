import FamCoursePage from '@/app/app/fam/[course]/page';

// Casa canónica do Human Factors One (decisão do proprietário,
// 6/dez/2026): /app/training/hf1. A implementação é a mesma da rota
// /app/fam/[course] — uma só implementação, duas rotas; a antiga
// redireciona para aqui (middleware, 308 permanente).
export default function TrainingHf1Page() {
  return <FamCoursePage params={Promise.resolve({ course: 'hf1' })} />;
}
