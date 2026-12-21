import React from 'react';
import { FileText } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

// src/components/spaces/ExamNotes.tsx
//
// As notas legais das homes de exame antigas, VERBATIM, partilhadas
// pelas páginas servidoras dos espaços de exame (ExamSpaceHome):
// a nota FAA (só muda o nº de questões do exame real: General 60,
// Airframe/Powerplant 100) e a nota ANAC (idêntica nos quatro
// módulos). Texto fixo das páginas — como nas homes antigas, a área
// FAA é em inglês e a ANAC em PT-BR.

export function FaaExamNote({ realQuestions }: { realQuestions: 60 | 100 }) {
  return (
    <section>
      <Card className="relative overflow-hidden rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md">
        <div className="relative">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2 text-[#0d213f]">
              <span className="h-8 w-8 rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] flex items-center justify-center">
                <FileText className="h-4 w-4 text-[#0d213f]" />
              </span>
              Study note
            </CardTitle>
            <CardDescription className="text-xs text-[#334155]">
              This app prepares you for the written exam — nothing more, nothing less.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-xs text-[#334155] space-y-2">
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
          </CardContent>
        </div>
      </Card>
    </section>
  );
}

export function AnacExamNote() {
  return (
    <section>
      <Card className="relative overflow-hidden rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md">
        <div className="relative">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2 text-[#0d213f]">
              <span className="h-8 w-8 rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] flex items-center justify-center">
                <FileText className="h-4 w-4 text-[#0d213f]" />
              </span>
              Nota de estudo
            </CardTitle>
            <CardDescription className="text-xs text-[#334155]">
              Este app prepara você para o exame teórico — nada mais, nada menos.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-xs text-[#334155] space-y-2">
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
          </CardContent>
        </div>
      </Card>
    </section>
  );
}
