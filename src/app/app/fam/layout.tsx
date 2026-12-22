'use client';

import { usePathname } from 'next/navigation';

import AppShell from '@/components/AppShell';
import { FAM_COURSES, isLicenceCourse, isTrainingCourse } from '@/lib/fam/courses';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';

export default function FamLayout({ children }: { children: React.ReactNode }) {
  const { t } = useLang();
  const pathname = usePathname();
  // Cursos de treinamento (decisão do proprietário, 6/dez/2026) têm
  // casca própria dentro da área: título, subtítulo e aviso de
  // TREINAMENTO — nunca os de familiarização. A rota continua
  // /app/fam/<curso> (o motor é partilhado); muda só a apresentação.
  const training = FAM_COURSES.filter((c) => isTrainingCourse(c)).some((c) =>
    pathname?.startsWith(`/app/fam/${c.slug}`),
  );
  // Curso de LICENÇA sobre este motor (Balões, 21/dez/2026): a casca
  // é a da casa da licença — título AME One e o aviso próprio de curso
  // de licença, nunca os de familiarização nem os de treinamento.
  const licence = FAM_COURSES.filter((c) => isLicenceCourse(c)).some((c) =>
    pathname?.startsWith(`/app/fam/${c.slug}`),
  );
  // Curso REGS (21/dez/2026): aviso próprio — o de Balões nomeia o
  // handbook de balões e não pode servir a outro curso de licença.
  const regs = pathname?.startsWith('/app/fam/reg1') ?? false;
  // Curso Structures (21/dez/2026): aviso próprio — nomeia as fontes
  // de estruturas (TP 12881, FAA-H-8083-31B, AC 43.13).
  const strc = pathname?.startsWith('/app/fam/str1') ?? false;
  // Curso EASA M10 (21/dez/2026): casca da casa EASA — título EASA One
  // e aviso próprio (fontes EUR-Lex/EASA), nunca os da casa AME.
  const easaM10 = pathname?.startsWith('/app/fam/easa-m10') ?? false;
  // Curso EASA M9 (21/dez/2026): mesma casca EASA do M10, aviso
  // próprio de factores humanos.
  const easaM9 = pathname?.startsWith('/app/fam/easa-m9') ?? false;
  // Curso EASA M7 (21/dez/2026): mesma casca EASA, aviso próprio
  // de práticas de manutenção.
  const easaM7 = pathname?.startsWith('/app/fam/easa-m7') ?? false;
  // Curso EASA M6 (21/dez/2026): mesma casca EASA, aviso próprio
  // de materiais e hardware.
  const easaM6 = pathname?.startsWith('/app/fam/easa-m6') ?? false;
  // Curso EASA M11 (21/dez/2026): mesma casca EASA, aviso próprio
  // de aerodinâmica, estruturas e sistemas.
  const easaM11 = pathname?.startsWith('/app/fam/easa-m11') ?? false;
  const easaM1 = (pathname === '/app/fam/easa-m1' || (pathname?.startsWith('/app/fam/easa-m1/') ?? false));
  // Curso EASA M2 (21/dez/2026): mesma casca EASA, aviso próprio
  // de física. (Sem ramo próprio até aqui — entra com o M3.)
  const easaM2 = pathname?.startsWith('/app/fam/easa-m2') ?? false;
  // Curso EASA M3 (21/dez/2026): mesma casca EASA, aviso próprio
  // de fundamentos de electricidade. O prefixo '/app/fam/easa-m3'
  // não colide com nenhum outro slug (não existe easa-m30+), ao
  // contrário do easa-m1, que precisou da guarda exacta acima.
  const easaM3 = pathname?.startsWith('/app/fam/easa-m3') ?? false;
  // Curso EASA M4 (21/dez/2026): mesma casca EASA, aviso próprio
  // de fundamentos de electrónica. O prefixo '/app/fam/easa-m4'
  // não colide com nenhum outro slug (não existe easa-m40+).
  const easaM4 = pathname?.startsWith('/app/fam/easa-m4') ?? false;
  // Curso EASA M5 (21/dez/2026): mesma casca EASA, aviso próprio
  // de técnicas digitais. O prefixo '/app/fam/easa-m5'
  // não colide com nenhum outro slug (não existe easa-m50+).
  const easaM5 = pathname?.startsWith('/app/fam/easa-m5') ?? false;
  // Curso EASA M8 (21/dez/2026): mesma casca EASA, aviso próprio
  // de aerodinâmica básica. Guarda por IGUALDADE EXACTA de slug
  // (padrão actual dos avisos NotCert).
  const easaM8 = (pathname === '/app/fam/easa-m8' || (pathname?.startsWith('/app/fam/easa-m8/') ?? false));
  // Curso EASA M12 (21/dez/2026): mesma casca EASA, aviso próprio
  // de aerodinâmica, estruturas e sistemas de helicópteros. Guarda
  // por IGUALDADE EXACTA de slug (padrão actual dos avisos NotCert)
  // — o prefixo '/app/fam/easa-m12' colidiria com a leitura de
  // prefixo do easa-m1, por isso a igualdade é obrigatória aqui.
  const easaM12 = (pathname === '/app/fam/easa-m12' || (pathname?.startsWith('/app/fam/easa-m12/') ?? false));
  // Curso EASA M13 (21/dez/2026): mesma casca EASA, aviso próprio
  // de aerodinâmica, estruturas e sistemas (B2). Guarda por
  // IGUALDADE EXACTA de slug (padrão actual dos avisos NotCert)
  // — o prefixo '/app/fam/easa-m13' colidiria com a leitura de
  // prefixo do easa-m1, por isso a igualdade é obrigatória aqui.
  const easaM13 = (pathname === '/app/fam/easa-m13' || (pathname?.startsWith('/app/fam/easa-m13/') ?? false));
  const easaCourse = easaM10 || easaM9 || easaM7 || easaM6 || easaM11 || easaM1 || easaM2 || easaM3 || easaM4 || easaM5 || easaM8 || easaM12 || easaM13;
  return (
    <AppShell
      title={training ? t('trChip') : easaCourse ? 'EASA One' : licence ? 'AME One' : 'FAM One'}
      subtitle={training ? t('trShellSubtitle') : t('fmShellSubtitle')}
      backHref={ROUTES.appHome}
      backLabel={t('libBack')}
      maxWidthClass="max-w-6xl"
    >
      <p className="text-xs font-medium text-[#92400e]">
        {training
          ? t('trNotCertShort')
          : regs
            ? t('rgcNotCertShort')
            : strc
              ? t('strNotCertShort')
              : easaM10
                ? t('easaM10NotCertShort')
                : easaM9
                  ? t('easaM9NotCertShort')
                : easaM7
                  ? t('easaM7NotCertShort')
                : easaM6
                  ? t('easaM6NotCertShort')
                : easaM11
                  ? t('easaM11NotCertShort')
                : easaM1
                  ? t('easaM1NotCertShort')
                : easaM2
                  ? t('easaM2NotCertShort')
                : easaM3
                  ? t('easaM3NotCertShort')
                : easaM4
                  ? t('easaM4NotCertShort')
                : easaM5
                  ? t('easaM5NotCertShort')
                : easaM8
                  ? t('easaM8NotCertShort')
                : easaM12
                  ? t('easaM12NotCertShort')
                : easaM13
                  ? t('easaM13NotCertShort')
                : licence
                  ? t('lcNotCertShort')
                  : t('fmNotCertShort')}
      </p>
      {children}
    </AppShell>
  );
}
