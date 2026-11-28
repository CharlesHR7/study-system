import { redirect } from 'next/navigation';

// O hub de Balões é o próprio menu de Balões (/app/balloons).
// (A versão anterior importava a si mesma e travava a construção do site.)
export default function BalloonsHubPage() {
  redirect('/app/balloons');
}
