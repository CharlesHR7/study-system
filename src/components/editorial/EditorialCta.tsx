'use client';
// CTA contextual revista→estudo (19/dez/2026, alavanca ChatGPT):
// fim de cada artigo/entrada/caso público, uma só ação — criar conta
// grátis e cair na primeira sessão de estudo (next), com source.
import Link from 'next/link';
import { useLang } from '@/lib/i18n';
import { trackFunnelEvent } from '@/lib/funnelClient';

export type EditorialSection = 'aviation_news' | 'history' | 'investigation_cases';

const COPY: Record<EditorialSection, Record<string, { title: string; body: string; cta: string; sample: string }>> = {
  aviation_news: {
    en: { title: 'Go deeper than the headline', body: 'Understand the technical knowledge behind stories like this — commented questions and training courses, free to start, no card.', cta: 'Create a free account and study', sample: 'Try a sample quiz' },
    pt: { title: 'Vá além da manchete', body: 'Entenda o conhecimento técnico por trás de histórias como esta — questões comentadas e cursos de treino, grátis para começar, sem cartão.', cta: 'Criar conta grátis e estudar', sample: 'Experimentar um quiz' },
    es: { title: 'Ve más allá del titular', body: 'Entiende el conocimiento técnico detrás de historias como esta: preguntas comentadas y cursos de formación, gratis para empezar, sin tarjeta.', cta: 'Crear cuenta gratis y estudiar', sample: 'Probar un quiz' },
    fr: { title: 'Allez au-delà du titre', body: 'Comprenez les connaissances techniques derrière des histoires comme celle-ci — questions commentées et formations, gratuit pour commencer, sans carte.', cta: 'Créer un compte gratuit et étudier', sample: 'Essayer un quiz' },
  },
  history: {
    en: { title: 'Know the aircraft — pass the licence', body: 'You just read its story. Now prepare for the licence questions behind aircraft like this — commented banks, free to start, no card.', cta: 'Create a free account and study', sample: 'Try a sample quiz' },
    pt: { title: 'Conheça a aeronave — passe na licença', body: 'Acabou de ler a história dela. Agora prepare-se para as questões de licença por trás de aeronaves como esta — bancos comentados, grátis para começar, sem cartão.', cta: 'Criar conta grátis e estudar', sample: 'Experimentar um quiz' },
    es: { title: 'Conoce la aeronave, aprueba la licencia', body: 'Acabas de leer su historia. Ahora prepárate para las preguntas de licencia detrás de aeronaves como esta: bancos comentados, gratis para empezar, sin tarjeta.', cta: 'Crear cuenta gratis y estudiar', sample: 'Probar un quiz' },
    fr: { title: 'Connaissez l’avion — réussissez la licence', body: 'Vous venez de lire son histoire. Préparez-vous maintenant aux questions de licence derrière des avions comme celui-ci — banques commentées, gratuit pour commencer, sans carte.', cta: 'Créer un compte gratuit et étudier', sample: 'Essayer un quiz' },
  },
  investigation_cases: {
    en: { title: 'Learn from the investigation', body: 'Test your knowledge where this lesson lives — the related training course and commented questions, free to start, no card.', cta: 'Create a free account and study', sample: 'Try a sample quiz' },
    pt: { title: 'Aprenda com a investigação', body: 'Teste seus conhecimentos onde esta lição vive — o curso de treino relacionado e questões comentadas, grátis para começar, sem cartão.', cta: 'Criar conta grátis e estudar', sample: 'Experimentar um quiz' },
    es: { title: 'Aprende de la investigación', body: 'Pon a prueba tus conocimientos donde vive esta lección: el curso de formación relacionado y preguntas comentadas, gratis para empezar, sin tarjeta.', cta: 'Crear cuenta gratis y estudiar', sample: 'Probar un quiz' },
    fr: { title: 'Apprenez de l’enquête', body: 'Testez vos connaissances là où vit cette leçon — la formation liée et des questions commentées, gratuit pour commencer, sans carte.', cta: 'Créer un compte gratuit et étudier', sample: 'Essayer un quiz' },
  },
};

export function EditorialCta({ section, nextPath = '/app' }: { section: EditorialSection; nextPath?: string }) {
  const { lang } = useLang();
  const copy = COPY[section][lang] ?? COPY[section].en;
  const href = `/auth/register?source=${section}&next=${encodeURIComponent(nextPath)}`;
  return (
    <div className="rounded-[24px] bg-[#0b1e3a] shadow-[0_8px_28px_rgba(13,33,63,0.12)] p-6 text-white">
      <div className="font-display text-lg font-extrabold tracking-tight">{copy.title}</div>
      <p className="mt-1 text-sm text-slate-200">{copy.body}</p>
      <div className="mt-3 flex flex-wrap gap-3 text-sm font-bold">
        <Link
          href={href}
          onClick={() => trackFunnelEvent('editorial_cta_click', { target: section, meta: { section, next: nextPath } })}
          className="rounded-full bg-amber-500 px-4 py-2 text-[#0b1e3a] transition hover:bg-amber-400"
        >
          {copy.cta}
        </Link>
        <Link href="/sample-quiz" className="rounded-full border border-white/40 px-4 py-2">
          {copy.sample}
        </Link>
      </div>
    </div>
  );
}
