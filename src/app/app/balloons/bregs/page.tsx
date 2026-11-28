import { redirect } from 'next/navigation';

// A página de estudo BREGS ainda não foi escrita.
// (A versão anterior importava a si mesma e travava a construção do site.)
// Por enquanto, volta ao menu de Balões.
export default function BalloonsBregsPage() {
  redirect('/app/balloons');
}
