'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

import AdvancedEngine, {
  type DeckSection,
} from '@/components/study/AdvancedEngine';
import FamGate from '@/components/fam/FamGate';

import { getFamModule, parseFamModuleParam } from '@/lib/fam/a220';
import { ROUTES } from '@/lib/routes';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function FamTestPage() {
  const params = useParams<{ module: string }>();
  const num = parseFamModuleParam(String(params?.module ?? ''));
  const mod = num === null ? undefined : getFamModule(num);

  const sections: DeckSection[] = useMemo(() => {
    if (!mod) return [];
    return [
      {
        id: `fam-a220-m${mod.id}`,
        title: `Module ${mod.id} — ${mod.title}`,
        shortTitle: mod.id,
        subtitle: 'FAM One · Airbus A220 Familiarization',
        topics: mod.lessons
          .filter((l) => l.toLowerCase().startsWith('lesson'))
          .map((l) => l.replace(/^Lesson\s+[\d.]+\s+—\s+/, '')),
        weight: 1,
        questions: mod.questions,
      },
    ];
  }, [mod]);

  if (!mod) {
    return (
      <div className="p-4 md:p-8">
        <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-[#0d213f]">Module not found</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-[#334155]">
            <p>This FAM One module does not exist.</p>
            <Button
              asChild
              className="border border-[#0b1e3a] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
            >
              <Link href={ROUTES.famA220}>Back to the course</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const title = `Module ${mod.num} — ${mod.title}`;

  return (
    <FamGate moduleNum={mod.num} title={title}>
      <AdvancedEngine
        moduleId={`fam-a220-m${mod.id}`}
        moduleTitle={title}
        moduleDescription={`FAM One · A220 Familiarization — test for Module ${mod.id}. Flashcards, practice and test modes on the same engine as the licences.`}
        sections={sections}
        backHref={ROUTES.famA220}
        enableCredits={false}
        examCost={0}
        defaultTestQuestionCount={mod.questions.length}
      />
    </FamGate>
  );
}
