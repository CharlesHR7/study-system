import ReadinessCheck from '@/components/study/ReadinessCheck';

// Exam Readiness Check (item 3 do plano de ataque, 16/dez/2026):
// diagnóstico cronometrado de 20 questões em 20 minutos sobre os
// módulos abertos da trilha EASA escolhida, pontuado no servidor
// contra o corte real Part-66 (75%). Casa: /app/easa/readiness,
// dentro da área da família EASA; a sessão é exigida pelo middleware
// e pela rota /api/study/readiness.
export default function EasaReadinessPage() {
  return <ReadinessCheck />;
}
