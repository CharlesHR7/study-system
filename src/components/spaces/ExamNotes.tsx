import React from 'react';
import { FileText } from 'lucide-react';

// src/components/spaces/ExamNotes.tsx
//
// As notas legais das homes de exame antigas, VERBATIM, partilhadas
// pelas páginas servidoras dos espaços de exame (ExamSpaceHome):
// a nota FAA (só muda o nº de questões do exame real: General 60,
// Airframe/Powerplant 100) e a nota ANAC (idêntica nos quatro
// módulos). Texto fixo das páginas — como nas homes antigas, a área
// FAA é em inglês e a ANAC em PT-BR.
//
// MODELO NOVO (dono, 21/dez/2026): a anatomia do cartão é a dos
// espaços (branco, rounded-[26px], sombra suave, título display) —
// os textos continuam VERBATIM.

function NoteShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
      <h3 className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-[#0d213f]">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl border border-[#d7dee8] bg-[#f7f8fa]">
          <FileText className="h-4 w-4 text-[#0d213f]" />
        </span>
        {title}
      </h3>
      <p className="mt-1 text-xs text-[#64748b]">{description}</p>
      <div className="mt-3 space-y-2 text-xs leading-relaxed text-[#334155]">{children}</div>
    </section>
  );
}

export function FaaExamNote({ realQuestions }: { realQuestions: 60 | 100 }) {
  return (
    <NoteShell
      title="Study note"
      description="This app prepares you for the written exam — nothing more, nothing less."
    >
      <p>
        The real FAA written exam has {realQuestions} questions and a 70% pass
        mark, with 2 hours to complete it. The mock exams here use
        the house training format: 100 questions, 70% to pass,
        1 minute per question.
      </p>
      <p>
        Eligibility, the experience requirements of 14 CFR Part 65 and
        the oral &amp; practical test with a Designated Mechanic
        Examiner are handled by the FAA. Passing these mock exams does
        not grant any certificate.
      </p>
    </NoteShell>
  );
}

export function AnacExamNote() {
  return (
    <NoteShell
      title="Nota de estudo"
      description="Este app prepara você para o exame teórico — nada mais, nada menos."
    >
      <p>
        O exame teórico da ANAC é por módulo, em cadernos de 20
        questões por matéria, com aprovação a partir de nota 7
        (70%). Os simulados aqui espelham o caderno: 20 questões,
        70% para passar, 1 minuto por questão.
      </p>
      <p>
        O CCT, a experiência prática e o exame prático da CHT são
        conduzidos pela ANAC. Passar nos simulados daqui não
        concede certificado nenhum.
      </p>
    </NoteShell>
  );
}
