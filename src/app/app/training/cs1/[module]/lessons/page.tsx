import FamLessonsPage from '@/app/app/fam/[course]/[module]/lessons/page';

// Lições do Chemical Safety One na rota canónica
// /app/training/cs1/<módulo>/lessons: a implementação é a mesma da
// rota /app/fam/[course]/[module]/lessons (texto de lição servido por
// pedido, nunca estático — por isso o force-dynamic também aqui).
export const dynamic = 'force-dynamic';

export default async function TrainingCs1LessonsPage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module } = await params;
  return <FamLessonsPage params={Promise.resolve({ course: 'cs1', module })} />;
}
