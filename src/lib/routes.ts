// src/lib/routes.ts

// -----------------------------
// New TC-like IDs (modelo definitivo)
// -----------------------------
export type LicenseId =
  | 'm'
  | 'e'
  | 's'
  | 'balloons'
  | 'regs'
  // FAA One — LIVE (30/nov/2026): três produtos-prova, páginas e compra
  // no mesmo molde do AME One (ver ~/workspace/hangar101/faa-one/DESIGN.md).
  | 'faa-general'
  | 'faa-airframe'
  | 'faa-powerplant'
  // ANAC One — LIVE (30/nov/2026): quatro produtos-módulo, páginas e
  // compra no mesmo molde do FAA One (ver ~/workspace/hangar101/anac-one/DESIGN.md).
  | 'anac-basico'
  | 'anac-cel'
  | 'anac-gmp'
  | 'anac-avi'
  // EASA One — ESTRUTURA (12/dez/2026): quatro trilhas Part-66 (A, B1,
  // B2, B3), módulos 'active' desde a abertura total de 22/dez/2026
  // (M12–M17 ainda sem banco — ver moduleFlags); desenho em
  // ~/workspace/hangar101/auditoria/desenho-easa-one-2026-12-12.md.
  // A matriz de módulos vive em lib/easa.ts.
  | 'easa-a'
  | 'easa-b1'
  | 'easa-b2'
  | 'easa-b3';

// Submódulos por licença (modelo definitivo)
export type MModuleId =
  | 'hub'
  | 'standard-practices'
  | 'airframe'
  | 'powerplant'
  | 'logbook';

export type EModuleId =
  | 'hub'
  | 'standard-practices'
  | 'rating-avionics'
  | 'logbook';

export type SModuleId =
  | 'hub'
  | 'standard-practices'
  | 'rating-structures'
  | 'logbook';

export type BalloonsModuleId = 'hub' | 'bregs' | 'logbook';

// REGS (global) — modelo atual
export type RegsModuleId = 'core' | 'cars' | 'standards';

// FAA One — cada prova é um deck único (módulo = a própria prova, áreas
// do ACS viram sections dentro do deck via metadata).
export type FaaGeneralModuleId = 'general';
export type FaaAirframeModuleId = 'airframe';
export type FaaPowerplantModuleId = 'powerplant';

// ANAC One — cada trilha é um deck único (módulo = a própria trilha, as
// matérias do blueprint da ANAC viram sections dentro do deck via metadata).
// O Básico é o módulo comum, pré-requisito das habilitações CEL/GMP/AVI.
export type AnacBasicoModuleId = 'basico';
export type AnacCelModuleId = 'cel';
export type AnacGmpModuleId = 'gmp';
export type AnacAviModuleId = 'avi';

// EASA One — os módulos de cada trilha são os módulos Part-66 que a
// categoria examina (Appendix I, modularização). A fonte tipada da
// matriz (com a configuração de exame do Appendix II) é lib/easa.ts;
// estas uniões espelham-na para o sistema de rotas/guardas.
export type EasaAModuleId =
  | 'm1' | 'm2' | 'm3' | 'm5' | 'm6' | 'm7' | 'm8' | 'm9' | 'm10'
  | 'm11' | 'm12' | 'm15' | 'm16' | 'm17' | 'logbook';
export type EasaB1ModuleId =
  | 'm1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6' | 'm7' | 'm8' | 'm9' | 'm10'
  | 'm11' | 'm12' | 'm15' | 'm16' | 'm17' | 'logbook';
export type EasaB2ModuleId =
  | 'm1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6' | 'm7' | 'm8' | 'm9' | 'm10'
  | 'm13' | 'm14' | 'logbook';
export type EasaB3ModuleId =
  | 'm1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6' | 'm7' | 'm8' | 'm9' | 'm10'
  | 'm11' | 'm16' | 'm17' | 'logbook';

// União geral (helper tipado)
export type ModuleIdByLicense = {
  m: MModuleId;
  e: EModuleId;
  s: SModuleId;
  balloons: BalloonsModuleId;
  regs: RegsModuleId;
  'faa-general': FaaGeneralModuleId;
  'faa-airframe': FaaAirframeModuleId;
  'faa-powerplant': FaaPowerplantModuleId;
  'anac-basico': AnacBasicoModuleId;
  'anac-cel': AnacCelModuleId;
  'anac-gmp': AnacGmpModuleId;
  'anac-avi': AnacAviModuleId;
  'easa-a': EasaAModuleId;
  'easa-b1': EasaB1ModuleId;
  'easa-b2': EasaB2ModuleId;
  'easa-b3': EasaB3ModuleId;
};

type LicenseWithModules = Exclude<LicenseId, 'regs'>;

// Casa canónica de um curso FAM (6/dez/2026): os cursos de
// treinamento vivem em /app/training/<slug> (nunca /app/fam/<slug>);
// os de familiarização continuam em /app/fam/<slug>. Fonte de verdade
// para "é treinamento": isTrainingCourse() em lib/fam/courses.ts —
// manter as duas listas sincronizadas (a tríade hf1 · dgr1 · cs1 em
// produção, K-18/K-19).
const TRAINING_COURSE_SLUGS = new Set(['hf1', 'dgr1', 'cs1', 'insp1']);

function famCourseHome(slug: string): string {
  return TRAINING_COURSE_SLUGS.has(slug)
    ? `/app/training/${slug}`
    : `/app/fam/${slug}`;
}

export const ROUTES = {
  // -----------------------------
  // Public
  // -----------------------------
  landing: '/',
  pricing: '/pricing',
  // Catálogo por objetivo (20/dez/2026): vitrine pública que organiza
  // a casa por meta do visitante — NÃO vende nada por si: cada cartão
  // liga pras páginas de produto/pricing existentes, sem tocar em
  // preços, entitlements nem checkout.
  catalog: '/catalog',

  about: '/about',
  help: '/help',
  instructions: '/instructions',
  feedback: '/feedback',
  becomeAme: '/become-ame',
  becomeAp: '/become-ap',
  becomeMma: '/become-mma',
  // Guia da rota brasileira MMA → AME (16/dez/2026): a ponte que o
  // Post 19 do Instagram anuncia — caminho completo + como montar o
  // logbook de tarefas com o trabalho já feito no Brasil.
  becomeAmeBrazil: '/become-ame-brazil',
  // Guia da rota EASA Part-66 (16/dez/2026): o quarto guia da
  // família become-* — faltava na fileira de Recursos da Student
  // Home, ao lado de AME, A&P e MMA.
  becomeEasa: '/become-easa',
  // Quiz público de amostra AME (sem registo) — item 1 do plano de
  // ataque aprovado pelo dono em 16/dez/2026 ("Arranca nessa ordem").
  sampleQuiz: '/sample-quiz',
  handbook: '/handbook',

  terms: '/terms',
  privacy: '/privacy',

  // -----------------------------
  // Auth (public)
  // -----------------------------
  login: '/auth/login',
  register: '/auth/register',
  forgotPassword: '/auth/forgot-password',

  // -----------------------------
  // App core (logged)
  // -----------------------------
  appHome: '/app',
  // My Hangar — índice real de espaços de aprendizagem (Etapa 2 do
  // redesign, 16/dez/2026; antes era só o nome de uma zona da sidebar).
  myHangar: '/app/my-hangar',
  appHub: '/app/hub',
  student: '/app/student',
  account: '/app/account',
  // Ranking por licença (Top 10 de mérito por mundo) — o troféu da
  // barra superior do app leva pra cá.
  ranking: '/app/ranking',
  // Study Sheets (caminho atual das folhas, 20/dez/2026): entrada da
  // casa, casa por licença e folha individual. O caminho canónico é
  // /app/sheets (sem "compass"): a Bússola como conceito/marca foi
  // APOSENTADA por ordem do dono (21/dez/2026) — as folhas são o
  // curso. Os URLs antigos (/app/compass/sheets/* e a família legada
  // /app/compass/[world]/[subject]) redirecionam em 308 no middleware
  // para os destinos atuais equivalentes. (As chaves internas
  // compassSheets* mantêm o nome por estabilidade do código; o que
  // morreu foi o nome visível e o URL.)
  compassSheets: '/app/sheets',
  compassSheetsCasa: (licence: string) =>
    `/app/sheets/casa/${licence}` as const,
  compassSheet: (sheet: string) => `/app/sheets/${sheet}` as const,
  // "Meus Planos" mora DENTRO de Minha Conta (a seção PlansSection tem
  // id="plans" na página da conta). Links antigos pra /app/hub#plans são
  // redirecionados pela própria página do hub.
  plans: '/app/account#plans',

  // -----------------------------
  // TC-like — logged
  // -----------------------------
  regs: '/app/regs',

  m: '/app/m',
  e: '/app/e',
  s: '/app/s',
  balloons: '/app/balloons',

  // Hubs — os choosers /app/{m,e,s}/hub foram aposentados (21/dez/2026);
  // o middleware redireciona-os (308) para a home do espaço em #subjects.
  balloonsHub: '/app/balloons/hub',

  // Logbooks
  // Entrada transversal do logbook: a rota /app/logbook RESOLVE o
  // logbook do próprio usuário e o leva direto pra ele (os logbooks
  // moram dentro de cada licença AME, sem endereço novo); quem não
  // tem logbook cai em Meus Planos, onde o acesso é listado e gerido.
  // A porta do Logbook no saguão (Esqueleto da Vitrine, seção 4)
  // aponta pra cá.
  logbook: '/app/logbook',
  mLogbook: '/app/m/logbook',
  eLogbook: '/app/e/logbook',
  sLogbook: '/app/s/logbook',
  balloonsLogbook: '/app/balloons/logbook',

  // M modules
  mStandardPractices: '/app/m/standard-practices',
  mAirframe: '/app/m/airframe',
  mPowerplant: '/app/m/powerplant',

  // E modules
  eStandardPractices: '/app/e/standard-practices',
  eRatingAvionics: '/app/e/rating-avionics',

  // S modules
  sStandardPractices: '/app/s/standard-practices',
  sRatingStructures: '/app/s/rating-structures',

  // Balloons modules
  balloonsBregs: '/app/balloons/bregs',

  // (F14, Missão 4: as constantes regsCars/regsStandards saíram — não
  // tinham nenhum uso; as páginas /app/regs/cars e /app/regs/standards
  // são redirects para ROUTES.regs desde o lote 2.)

  // FAA One (área própria, irmã do AME One): a home da família FAA e as
  // três provas escritas (cada prova é uma "licença" de um módulo só).
  faa: '/app/faa',
  faaGeneral: '/app/faa-general',
  faaAirframe: '/app/faa-airframe',
  faaPowerplant: '/app/faa-powerplant',
  faaGeneralExam: '/app/faa-general/general',
  faaAirframeExam: '/app/faa-airframe/airframe',
  faaPowerplantExam: '/app/faa-powerplant/powerplant',

  // ANAC One (área própria, irmã do FAA One, TODA em PT-BR): a home da
  // família ANAC e os quatro módulos do MMA (cada módulo é uma
  // "licença" de um deck só; o Básico é o módulo comum, incluído em
  // cada habilitação).
  anac: '/app/anac',
  anacBasico: '/app/anac-basico',
  anacCel: '/app/anac-cel',
  anacGmp: '/app/anac-gmp',
  anacAvi: '/app/anac-avi',
  anacBasicoModule: '/app/anac-basico/basico',
  anacCelModule: '/app/anac-cel/cel',
  anacGmpModule: '/app/anac-gmp/gmp',
  anacAviModule: '/app/anac-avi/avi',

  // EASA One (estrutura, 12/dez/2026): a home da família e as quatro
  // trilhas Part-66. As rotas dos módulos derivam do helper genérico
  // ROUTES.module(licenceId, moduleId) — /app/easa-b1/m7 etc.
  easa: '/app/easa',
  easaA: '/app/easa-a',
  easaB1: '/app/easa-b1',
  easaB2: '/app/easa-b2',
  easaB3: '/app/easa-b3',

  // FAM One (linha separada das licenças)
  fam: '/app/fam',
  famA220: '/app/fam/a220',

  // Treinamento (cursos de treinamento, não familiarização — decisão
  // do proprietário, 6/dez/2026): a casa canónica do Human Factors
  // One é /app/training/hf1; /app/fam/hf1 redireciona para lá
  // (middleware, 308 permanente).
  training: '/app/training',
  trainingHf1: '/app/training/hf1',

  // Hub One (comunidade por aeronave)
  hubOne: '/app/hub-one',
  // Áreas do Hub One como páginas próprias (dono, 5/dez/2026 ~21:23):
  // a home mostra três cartões de entrada — um por área.
  hubCases: '/app/hub-one/cases',
  hubQuestions: '/app/hub-one/questions',

  // Fórum da comunidade — Dúvidas & Respostas (geral, ao lado do Hub)
  forum: '/app/forum',
  hubQueue: '/app/hub-one/queue',
  // Salas da Comunidade — terceira área do Hub One (Etapa B, Fase 1)
  hubRooms: '/app/hub-one/rooms',
  hubRoomsNew: '/app/hub-one/rooms/new',
  hubRoomsAdmin: '/app/admin/rooms',
  notifications: '/app/notifications',
  hubOneAdmin: '/app/admin/hub',

  // Vida editorial do Hangar 101 (nível do guarda-chuva, conteúdo em inglês)
  news: '/app/news',
  history: '/app/history',
  cases: '/app/cases',
  // Portal editorial público (19/dez/2026): as mesmas secções sem
  // login, indexáveis — a revista aberta ao Google.
  aviationHome: '/aviation',
  publicNews: '/aviation-news',
  publicHistory: '/aviation-history',
  publicCases: '/investigation-cases',

  // Biblioteca de Referências (nível do guarda-chuva): documentos
  // públicos hospedados pra download, sempre a edição atual.
  library: '/app/library',
  english: '/app/english',
  // Math for Mechanics (20/dez/2026): Shelf 08, espelho do inglês.
  math: '/app/math',
  // Metrology for Mechanics (20/dez/2026): Shelf 09, espelho do Math.
  metrology: '/app/metrology',

  // (deprecated – se ainda existir link antigo não quebra build)
  regsCertification: '/app/regs/certification',
  regsMaintenancePrm: '/app/regs/maintenance-prm',
  regsRca: '/app/regs/rca',

  // -----------------------------
  // Helpers (typed, modelo novo only)
  // -----------------------------
  license: (licenseId: LicenseId) => `/app/${licenseId}` as const,

  module: <L extends LicenseId>(
    licenseId: L,
    moduleId: ModuleIdByLicense[L],
  ) => `/app/${licenseId}/${moduleId}` as const,

  licenseHub: (licenseId: LicenseWithModules) =>
    `/app/${licenseId}/hub` as const,

  licenseLogbook: (licenseId: LicenseWithModules) =>
    `/app/${licenseId}/logbook` as const,

  famCourse: (slug: string) => famCourseHome(slug),

  famCourseSub: (slug: string, sub: string) =>
    `${famCourseHome(slug)}/${sub}`,
} as const;

/**
 * Esqueleto da Vitrine, estágio 2 (30/nov/2026, design seção 6): a
 * compra principal mora no CARTÃO DE DESBLOQUEIO no topo da página de
 * cada licença/prova (âncora #unlock). Todo cadeado e todo limite do
 * tier gratuito aponta pra ESSA âncora com um link de texto — nunca um
 * segundo botão de compra, nunca um modal de venda. Licença sem página
 * própria de desbloqueio cai pra Meus Planos (o caminho de gestão).
 */
const LICENCE_HOME: Partial<Record<string, string>> = {
  m: ROUTES.m,
  e: ROUTES.e,
  s: ROUTES.s,
  balloons: ROUTES.balloons,
  regs: ROUTES.regs,
  'faa-general': ROUTES.faaGeneral,
  'faa-airframe': ROUTES.faaAirframe,
  'faa-powerplant': ROUTES.faaPowerplant,
  'anac-basico': ROUTES.anacBasico,
  'anac-cel': ROUTES.anacCel,
  'anac-gmp': ROUTES.anacGmp,
  'anac-avi': ROUTES.anacAvi,
  'easa-a': ROUTES.easaA,
  'easa-b1': ROUTES.easaB1,
  'easa-b2': ROUTES.easaB2,
  'easa-b3': ROUTES.easaB3,
};

export function licenceUnlockHref(licenceId?: string | null): string {
  const home = licenceId ? LICENCE_HOME[licenceId] : undefined;
  return home ? `${home}#unlock` : ROUTES.plans;
}
