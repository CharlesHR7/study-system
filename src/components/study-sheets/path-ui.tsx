'use client';

// Peças partilhadas do caminho das casas (20/dez/2026): tipos dos
// itens serializados pelo servidor e os rótulos do caminho nas 4
// línguas da casa (EN americano · PT-BR · ES neutro · FR da França).

import type { SheetLicence, StudySheetBankLink } from '@/lib/studySheets/data';

export type PathItem = {
  id: string;
  slug: string;
  title: string;
  en: string;
  world: string;
  licences: SheetLicence[];
  free: boolean;
  artFile: string;
  bankTotal: number;
  bankLinks: StudySheetBankLink[];
  /** Rota já resolvida pelo servidor (leitor, ou a porta de compra
   *  quando a folha está fora do acesso de quem vê). */
  href: string;
  locked: boolean;
};

export type PathVolume = {
  id: string;
  programme: string;
  title: { en: string; pt: string };
  blurb: { en: string; pt: string };
  sections: { id: string; title: { en: string; pt: string }; items: PathItem[] }[];
  items: PathItem[];
  bankTotal: number;
};

export const PATH_LABELS = {
  en: {
    chooseHouse: 'Choose your house',
    chooseHouseSub: 'Each house is a complete licence system: the course by volumes, the practice linked to the sheets and the mock exam in the official format.',
    volumes: 'volumes',
    sheets: 'sheets',
    linkedQuestions: 'linked questions',
    yourHouse: 'YOUR HOUSE',
    open: 'Open',
    continueBtn: 'Continue',
    continueWhere: 'Pick up where you left off',
    sheetsRead: 'Sheets read',
    questionsDone: 'Questions done',
    accuracy: 'Accuracy',
    mastered: 'Mastered',
    dueToday: 'cards due today',
    reviewDue: 'Review them in the practice hub',
    shelfTitle: 'The shelf — one volume per handbook',
    houseShelf: 'The shelf of the house',
    apart: 'Standalone',
    inBundle: 'In the bundle',
    packText: 'This house’s Study Sheets on their own: every sheet of the volumes below, no full question bank.',
    includedInPass: 'Included in the licence pass — or standalone:',
    course: 'Course',
    practice: 'Practice',
    exam: 'Exam',
    pagesRead: 'pages read',
    examFormat: 'Exam format',
    section: 'Section',
    free: 'FREE',
    locked: 'In the pass / pack',
    noBank: 'no direct bank link yet',
    practiceHub: 'Practice hub',
    smartPractice: 'Smart practice',
    smartPracticeSub: 'The fixation questions of the sheets, one at a time, with the split feedback: why it is right and the trap behind it.',
    myErrors: 'My errors',
    myErrorsSub: 'The sheets where this device recorded mistakes — go back to them before anything else.',
    noErrors: 'No mistakes recorded on this device yet. Answer fixation questions and the errors will show up here.',
    mockExam: 'Mock exam',
    mockExamSub: 'The fixation questions under exam rules: clock running, no feedback until the end, blanks count as wrong.',
    start: 'Start',
    startPractice: 'Start practice',
    startExam: 'Start the mock exam',
    byVolume: 'Progress by volume',
    seen: 'read',
    ofSheets: 'of',
    resumeNext: 'Next sheet',
    hubTitle: 'Practice — the bank trains',
    hubSub: 'The sheet teaches → the bank trains → the mock exam proves it. Everything below runs on the fixation questions of this house’s sheets and on the bank questions linked to them.',
    bankDoors: 'Straight to the bank',
    bankDoorsSub: 'The real bank practice for this volume’s topics opens in the house practice engine, with the full split feedback.',
    practiseTopic: 'Practice',
    topicTest: 'Mini-test',
    examIntro: 'The mock exam of this volume',
    examRules: 'questions from the sheets of this volume · 1 minute per question · no feedback until you submit · blanks count as wrong · pass mark',
    officialCut: 'official pass mark of the written exam',
    houseTarget: 'house training target (not an official rule)',
    realExamNote: 'The real written exam of this house, for reference:',
    backToHouse: 'Back to the house',
    backToVolume: 'Back to the volume',
    allSheetsHouse: 'Every sheet of the house',
  },
  pt: {
    chooseHouse: 'Escolha a sua casa',
    chooseHouseSub: 'Cada casa é um sistema de licença completo: o curso por volumes, a prática ligada às folhas e o simulado no formato oficial.',
    volumes: 'volumes',
    sheets: 'folhas',
    linkedQuestions: 'questões ligadas',
    yourHouse: 'A SUA CASA',
    open: 'Abrir',
    continueBtn: 'Continuar',
    continueWhere: 'Continue de onde você parou',
    sheetsRead: 'Folhas lidas',
    questionsDone: 'Questões feitas',
    accuracy: 'Precisão',
    mastered: 'Dominadas',
    dueToday: 'cartões vencendo hoje',
    reviewDue: 'Revise no hub de prática',
    shelfTitle: 'A prateleira — um volume por handbook',
    houseShelf: 'A prateleira da casa',
    apart: 'Avulso',
    inBundle: 'No bundle',
    packText: 'As Study Sheets desta casa sozinhas: todas as folhas dos volumes abaixo, sem o banco completo de questões.',
    includedInPass: 'Incluído no passe da licença — ou avulso:',
    course: 'Curso',
    practice: 'Prática',
    exam: 'Exame',
    pagesRead: 'páginas lidas',
    examFormat: 'Formato do exame',
    section: 'Seção',
    free: 'GRÁTIS',
    locked: 'No passe / pack',
    noBank: 'ainda sem ligação direta ao banco',
    practiceHub: 'Hub de prática',
    smartPractice: 'Prática inteligente',
    smartPracticeSub: 'As questões de fixação das folhas, uma de cada vez, com o feedback dividido: por que está certa e a armadilha por trás.',
    myErrors: 'Os meus erros',
    myErrorsSub: 'As folhas em que este aparelho registrou erros — volte a elas antes de qualquer outra coisa.',
    noErrors: 'Nenhum erro registrado neste aparelho ainda. Responda às questões de fixação e os erros aparecem aqui.',
    mockExam: 'Simulado',
    mockExamSub: 'As questões de fixação sob as regras do exame: relógio rodando, sem feedback até o fim, em branco conta como erro.',
    start: 'Começar',
    startPractice: 'Começar a prática',
    startExam: 'Começar o simulado',
    byVolume: 'Progresso por volume',
    seen: 'lidas',
    ofSheets: 'de',
    resumeNext: 'Próxima folha',
    hubTitle: 'Prática — o banco treina',
    hubSub: 'A folha ensina → o banco treina → o simulado prova. Tudo aqui roda com as questões de fixação das folhas desta casa e com as questões do banco ligadas a elas.',
    bankDoors: 'Direto ao banco',
    bankDoorsSub: 'A prática real do banco para os tópicos deste volume abre no motor de prática da casa, com o feedback dividido completo.',
    practiseTopic: 'Praticar',
    topicTest: 'Mini-simulado',
    examIntro: 'O simulado deste volume',
    examRules: 'questões das folhas deste volume · 1 minuto por questão · sem feedback até você enviar · em branco conta como erro · corte',
    officialCut: 'corte oficial do exame escrito',
    houseTarget: 'meta de treino da casa (não é regra oficial)',
    realExamNote: 'O exame escrito real desta casa, como referência:',
    backToHouse: 'Voltar à casa',
    backToVolume: 'Voltar ao volume',
    allSheetsHouse: 'Todas as folhas da casa',
  },
  es: {
    chooseHouse: 'Elige tu casa',
    chooseHouseSub: 'Cada casa es un sistema de licencia completo: el curso por volúmenes, la práctica vinculada a las fichas y el simulacro en el formato oficial.',
    volumes: 'volúmenes',
    sheets: 'fichas',
    linkedQuestions: 'preguntas vinculadas',
    yourHouse: 'TU CASA',
    open: 'Abrir',
    continueBtn: 'Continuar',
    continueWhere: 'Sigue donde lo dejaste',
    sheetsRead: 'Fichas leídas',
    questionsDone: 'Preguntas hechas',
    accuracy: 'Precisión',
    mastered: 'Dominadas',
    dueToday: 'tarjetas que vencen hoy',
    reviewDue: 'Repásalas en el centro de práctica',
    shelfTitle: 'La estantería — un volumen por manual',
    houseShelf: 'La estantería de la casa',
    apart: 'Por separado',
    inBundle: 'En el paquete',
    packText: 'Las Study Sheets de esta casa por separado: todas las fichas de los volúmenes de abajo, sin el banco completo de preguntas.',
    includedInPass: 'Incluido en el pase de la licencia — o por separado:',
    course: 'Curso',
    practice: 'Práctica',
    exam: 'Examen',
    pagesRead: 'páginas leídas',
    examFormat: 'Formato del examen',
    section: 'Sección',
    free: 'GRATIS',
    locked: 'En el pase / paquete',
    noBank: 'todavía sin vínculo directo al banco',
    practiceHub: 'Centro de práctica',
    smartPractice: 'Práctica inteligente',
    smartPracticeSub: 'Las preguntas de fijación de las fichas, una por vez, con la retroalimentación dividida: por qué es correcta y la trampa detrás.',
    myErrors: 'Mis errores',
    myErrorsSub: 'Las fichas en las que este dispositivo registró errores — vuelve a ellas antes que a cualquier otra cosa.',
    noErrors: 'Todavía no hay errores registrados en este dispositivo. Responde preguntas de fijación y los errores aparecerán aquí.',
    mockExam: 'Simulacro',
    mockExamSub: 'Las preguntas de fijación bajo las reglas del examen: reloj corriendo, sin retroalimentación hasta el final, en blanco cuenta como error.',
    start: 'Empezar',
    startPractice: 'Empezar la práctica',
    startExam: 'Empezar el simulacro',
    byVolume: 'Progreso por volumen',
    seen: 'leídas',
    ofSheets: 'de',
    resumeNext: 'Ficha siguiente',
    hubTitle: 'Práctica — el banco entrena',
    hubSub: 'La ficha enseña → el banco entrena → el simulacro lo prueba. Todo aquí funciona con las preguntas de fijación de las fichas de esta casa y con las preguntas del banco vinculadas a ellas.',
    bankDoors: 'Directo al banco',
    bankDoorsSub: 'La práctica real del banco para los temas de este volumen se abre en el motor de práctica de la casa, con la retroalimentación dividida completa.',
    practiseTopic: 'Practicar',
    topicTest: 'Mini-simulacro',
    examIntro: 'El simulacro de este volumen',
    examRules: 'preguntas de las fichas de este volumen · 1 minuto por pregunta · sin retroalimentación hasta enviar · en blanco cuenta como error · nota de corte',
    officialCut: 'nota de corte oficial del examen escrito',
    houseTarget: 'meta de entrenamiento de la casa (no es una regla oficial)',
    realExamNote: 'El examen escrito real de esta casa, como referencia:',
    backToHouse: 'Volver a la casa',
    backToVolume: 'Volver al volumen',
    allSheetsHouse: 'Todas las fichas de la casa',
  },
  fr: {
    chooseHouse: 'Choisis ta maison',
    chooseHouseSub: 'Chaque maison est un système de licence complet : le cours par volumes, la pratique liée aux fiches et l’examen blanc au format officiel.',
    volumes: 'volumes',
    sheets: 'fiches',
    linkedQuestions: 'questions liées',
    yourHouse: 'TA MAISON',
    open: 'Ouvrir',
    continueBtn: 'Continuer',
    continueWhere: 'Reprends où tu t’étais arrêté',
    sheetsRead: 'Fiches lues',
    questionsDone: 'Questions faites',
    accuracy: 'Précision',
    mastered: 'Maîtrisées',
    dueToday: 'cartes à réviser aujourd’hui',
    reviewDue: 'Révise-les dans le centre de pratique',
    shelfTitle: 'L’étagère — un volume par manuel',
    houseShelf: 'L’étagère de la maison',
    apart: 'À part',
    inBundle: 'Dans le pack',
    packText: 'Les Study Sheets de cette maison à part : toutes les fiches des volumes ci-dessous, sans la banque complète de questions.',
    includedInPass: 'Inclus dans le pass de la licence — ou à part :',
    course: 'Cours',
    practice: 'Pratique',
    exam: 'Examen',
    pagesRead: 'pages lues',
    examFormat: 'Format de l’examen',
    section: 'Section',
    free: 'GRATUIT',
    locked: 'Dans le pass / pack',
    noBank: 'pas encore de lien direct à la banque',
    practiceHub: 'Centre de pratique',
    smartPractice: 'Pratique intelligente',
    smartPracticeSub: 'Les questions de fixation des fiches, une à la fois, avec le retour divisé : pourquoi c’est juste et le piège derrière.',
    myErrors: 'Mes erreurs',
    myErrorsSub: 'Les fiches où cet appareil a enregistré des erreurs — reviens-y avant tout le reste.',
    noErrors: 'Aucune erreur enregistrée sur cet appareil pour le moment. Réponds aux questions de fixation et les erreurs apparaîtront ici.',
    mockExam: 'Examen blanc',
    mockExamSub: 'Les questions de fixation sous les règles de l’examen : chrono en cours, aucun retour avant la fin, les blancs comptent comme faux.',
    start: 'Commencer',
    startPractice: 'Commencer la pratique',
    startExam: 'Commencer l’examen blanc',
    byVolume: 'Progression par volume',
    seen: 'lues',
    ofSheets: 'sur',
    resumeNext: 'Fiche suivante',
    hubTitle: 'Pratique — la banque entraîne',
    hubSub: 'La fiche enseigne → la banque entraîne → l’examen blanc le prouve. Tout ici tourne avec les questions de fixation des fiches de cette maison et les questions de la banque qui leur sont liées.',
    bankDoors: 'Direct à la banque',
    bankDoorsSub: 'La vraie pratique de la banque pour les sujets de ce volume s’ouvre dans le moteur de pratique de la maison, avec le retour divisé complet.',
    practiseTopic: 'Pratiquer',
    topicTest: 'Mini-test',
    examIntro: 'L’examen blanc de ce volume',
    examRules: 'questions des fiches de ce volume · 1 minute par question · aucun retour avant l’envoi · les blancs comptent comme faux · seuil',
    officialCut: 'seuil officiel de l’examen écrit',
    houseTarget: 'objectif d’entraînement de la maison (pas une règle officielle)',
    realExamNote: 'Le vrai examen écrit de cette maison, pour référence :',
    backToHouse: 'Retour à la maison',
    backToVolume: 'Retour au volume',
    allSheetsHouse: 'Toutes les fiches de la maison',
  },
};

export type PathLabels = (typeof PATH_LABELS)['en'];

export function pathLabels(lang: string): PathLabels {
  return (PATH_LABELS as Record<string, PathLabels>)[lang] ?? PATH_LABELS.en;
}

/** Anel de progresso (SVG) — usado no hub e nas prateleiras. */
export function ProgressRing({ pct, size = 54 }: { pct: number; size?: number }) {
  const r = (size - 8) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, pct));
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="shrink-0 -rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e7e2d4" strokeWidth="6" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#f59e0b"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c - (c * clamped) / 100}
      />
    </svg>
  );
}
