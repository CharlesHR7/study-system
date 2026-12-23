'use client';

/**
 * HomePage — a LANDING NOVA (dono, 21/dez/2026): construída DO ZERO
 * na ordem do mock aprovado (ficheiro mock-hero-limpa-hangar-101,
 * molde de secções da Lockwire, conteúdo e identidade da casa):
 * hero de ação única (a demo) → seletor de casas → faixa de números
 * UMA vez → vitrine de prints das páginas → tabela Sem/Com o Hangar 101 → "Não é
 * um PDF. É um curso." → demo jogável → preços → factos → garantias
 * → criador/armadilha → inclusões → "Isto é para ti?" → handbook →
 * FAQ → CTA final. A home-distribuidora anterior (zonas/prateleiras/
 * revista) saiu: cada prateleira vive na sua página e no chrome.
 *
 * PREÇOS: a secção de preços mostra a TABELA FINAL de 21/dez/2026
 * (preço único para tudo; mensal em tudo) — constantes PR abaixo,
 * próprias desta landing. Os botões de compra apontam para os
 * painéis/checkout que já existem (/pricing#casa e páginas de
 * produto); o registo lib/families e a Stripe alinham-se no passo
 * seguinte, por ordem do dono — até lá o checkout cobra os valores
 * antigos (divergência conhecida e registada, não escondida).
 *
 * Textos: dicionário local ×4 (precedente do HeroDemo), padrões da
 * casa — PT português do Brasil · EN inglês americano · FR francês
 * de França · ES espanhol neutro/latino-americano.
 */
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang, type Lang } from '@/lib/i18n';
import {
  FAMILIES,
  familyUniqueQuestions,
  famFamiliarizationQuestions,
  fmtPrice,
} from '@/lib/families';
import { FAM_COURSES } from '@/lib/fam/courses';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import HeroDemo from '@/components/home/HeroDemo';
import PagePrints from '@/components/home/PagePrints';

/* ------------------------------------------------------------------ */
/* Tabela final de preços (21/dez/2026) — valores em CAD.              */
/* Compra única = passe de 12 meses (FAM: 6 meses); mensal corre       */
/* enquanto a assinatura estiver ativa.                                */
/* ------------------------------------------------------------------ */
const PR = {
  ameLicence: { one: 128.2, mo: 11.2 },
  ameSmall: { one: 48.4, mo: 11.2 },
  ameBundle: { one: 248.2, mo: 21.2 },
  logbook: { one: 48.2, mo: 5.4 },
  faaExam: { one: 47.2, mo: 7.2 },
  faaBundle: { one: 122.4, mo: 17.2 },
  anacModule: { one: 17.2, mo: 4.9 },
  anacBundle: { one: 47.2, mo: 7.2 },
  easaTrack: { one: 47.2, mo: 9.9 },
  easaBundle: { one: 122.4, mo: 22.4 },
  fam: { one: 38.4, mo: 8.4 },
  skill: { one: 39.9, mo: 5.9 },
  training: { one: 29.9, mo: 5.9 },
  trainingInsp: { one: 39.9, mo: 5.9 },
  trainingBundle: { one: 119, mo: 21.2 },
};
const COMBOS = { mEnglish: 14.9, mMath: 14.9, mBoth: 16.9 };
const MIN_ONE_TIME = Math.min(
  PR.ameLicence.one, PR.ameSmall.one, PR.logbook.one, PR.faaExam.one,
  PR.anacModule.one, PR.easaTrack.one, PR.fam.one, PR.skill.one, PR.training.one,
);

/** Texto com **negrito** inline (convenção dos dicionários da casa). */
function rich(s: string): React.ReactNode {
  return s.split('**').map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-bold text-inherit">{part}</strong>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

type HouseId = 'faa' | 'easa' | 'anac' | 'ame';
type HouseDetail = { title: string; body: string; honest: string };

type Dict = {
  heroPara: string;
  micro: [string, string, string];
  housesLabel: string;
  housesLabelSub: string;
  houseSub: Record<HouseId, string>;
  houses: Record<HouseId, HouseDetail>;
  openHouse: string;
  ctaDemo: string;
  ctaNote: string;
  numCaps: [string, string, string, string, string, string];
  fanTitle: string;
  fanLead: string;
  probTitle: string;
  probLead: string;
  vsWithout: string;
  vsWith: string;
  vsRows: { without: string; with: string }[];
  pdfTitle: string;
  pdfLead: string;
  benefits: { title: string; body: string }[];
  demoTitle: string;
  demoLead: string;
  hfTitle: string;
  hfText: string;
  hfBtn: string;
  priceTitle: string;
  priceLead: string;
  pricePeriod: string;
  bestValue: string;
  orMonth: string;
  cardSub: Record<HouseId, string>;
  track: string;
  balloons: string;
  ameBundleName: string;
  faaBundleName: string;
  anacBundleName: string;
  easaBundleName: string;
  anacNote: string;
  easaNote: string;
  openCard: Record<HouseId, string>;
  allTitle: string;
  allBody: string;
  allPriceNote: string;
  restTitle: string;
  skillsTitle: string;
  skillsCombos: string;
  trainingTitle: string;
  trainingBundleName: string;
  trainingNote: string;
  trainingCta: string;
  famTitle: string;
  famBody: string;
  famCta: string;
  logTitle: string;
  logBody: string;
  logCta: string;
  factsTitle: string;
  factsLine: string;
  factsNote: string;
  garTitle: string;
  guarantees: { title: string; body: string }[];
  creatorTitle: string;
  creatorCardTitle: string;
  creatorP1: string;
  creatorP2: string;
  trapTag: string;
  trapTitle: string;
  trapBody: string;
  trapFix: string;
  inclTitle: string;
  inclusions: { title: string; sub: string }[];
  forYouTitle: string;
  pains: { title: string; body: string }[];
  notYetTitle: string;
  notYetLead: string;
  hbTitle: string;
  hbBody: string;
  hbBtn: string;
  faaFree: string;
  faaFreeLink: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  langQ: string;
  langA: string;
  finalTitle: string;
  finalSub: string;
  finalBtn: string;
};

const PT: Dict = {
  heroPara:
    'Os handbooks oficiais têm **milhares de páginas** — e há **quatro sistemas de licença** diferentes para dominar. A Hangar 101 parte isso em **folhas desenhadas em passos pequenos**, com um **banco de questões ligado a cada folha** e **exames no formato oficial** da tua agência. Lês a folha, treinas as questões dela e chegas à prova a saber onde estás fraco.',
  micro: ['Acesso imediato', 'Pagamento seguro', 'Telemóvel e computador'],
  housesLabel: 'Escolhe a tua casa',
  housesLabelSub: '— cada passe abre só a sua área',
  houseSub: {
    faa: 'Estados Unidos',
    easa: 'Europa · Part-66 · a abrir por fases',
    anac: 'Brasil',
    ame: 'Transport Canada',
  },
  houses: {
    faa: {
      title: 'Casa FAA — Estados Unidos',
      body: 'Trilhas **General, Airframe e Powerplant**, construídas sobre os handbooks públicos da FAA e verificadas linha a linha antes de chegarem ao aluno.',
      honest: '',
    },
    easa: {
      title: 'Casa EASA — Europa · Part-66',
      body: 'Quatro trilhas Part-66, com os **módulos 1, 2, 3, 8, 9 e 10 abertos** e o 11 a caminho nas trilhas A, B1 e B3.',
      honest: 'Nota honesta: a casa EASA ainda está a abrir por fases — os restantes módulos não estão à venda como se existissem.',
    },
    anac: {
      title: 'Casa ANAC — Brasil',
      body: 'Licenças de **Célula, Motopropulsor e Aviônicos**, em português do Brasil, com o mesmo desenho das outras casas: folha, banco e simulado ligados.',
      honest: '',
    },
    ame: {
      title: 'Casa AME — Transport Canada',
      body: 'Licenças **M, E, S e Balões**. Curso em folhas dentro de cada matéria, banco ligado folha a folha e simulados com a nota de corte da Transport Canada. É a casa mais completa hoje.',
      honest: '',
    },
  },
  openHouse: 'Abrir a casa',
  ctaDemo: 'Experimentar a demo',
  ctaNote: 'A demo do **Human Factors One** — aberta, sem conta, sem cartão e sem troca: é a porta de entrada da casa.',
  numCaps: [
    'questões únicas no banco',
    'Study Sheets desenhadas',
    'questões de fixação nas folhas',
    'sistemas de licença',
    'contas registadas',
    'clientes pagantes',
  ],
  fanTitle: 'Dentro do curso',
  fanLead:
    'Não são resumos soltos: são **páginas desenhadas**, uma por tema, cada uma com o caso real, a nota do manual, a armadilha marcada e as questões ligadas.',
  probTitle: 'O problema',
  probLead: 'Estudar para a licença com o material bruto é possível. É só a maneira mais lenta.',
  vsWithout: 'Sem o Hangar 101',
  vsWith: 'Com o Hangar 101',
  vsRows: [
    {
      without: 'Manuais enormes, em PDF corrido, sem saber por onde começar nem o que cai na prova.',
      with: '**Folhas mastigadas:** um tema por folha, em passos pequenos, na ordem em que o exame o pede.',
    },
    {
      without: 'Bancos de questões sem explicação: sabes que erraste, não sabes porquê.',
      with: '**Questões comentadas, com volta à folha:** cada resposta explica o porquê e aponta para a página do curso onde relês e comparas.',
    },
    {
      without: 'As armadilhas do exame só se descobrem… no exame.',
      with: '**Armadilhas marcadas** em vermelho e âmbar dentro das folhas, antes de custarem pontos.',
    },
    {
      without: 'Estudar só em casa, ao computador, quando há tempo.',
      with: '**Telemóvel e computador,** com o progresso guardado na tua conta: paras no hangar, continuas em casa.',
    },
    {
      without: 'Quatro sistemas de licença, quatro lógicas, tudo misturado.',
      with: '**Uma casa por sistema** — FAA, EASA, ANAC ou AME — cada uma no formato oficial da sua agência.',
    },
  ],
  pdfTitle: 'Não é um PDF. É um curso.',
  pdfLead: 'Um PDF lê-se. Um curso treina-se — e mede-se.',
  benefits: [
    {
      title: 'Folhas em passos pequenos',
      body: 'O **Método Hangar**: um tema por folha, dividido em passos que se dominam um a um, com a ajuda a desaparecer à medida que aprendes sozinho. Nada de capítulos de 80 páginas.',
    },
    {
      title: 'Questões que corrigem',
      body: 'Cada questão explica **porque é que a certa está certa — e porque é que as outras não**, com link direto para a folha daquele tópico. Errar aqui dentro ensina; errar na prova custa.',
    },
    {
      title: 'Simulados no formato oficial',
      body: 'Provas sorteadas e cronometradas, **com a nota de corte real** da tua agência e o detalhe por tópico no fim: sabes a tua nota antes de a agência a saber.',
    },
    {
      title: 'O teu progresso segue-te',
      body: 'Em cada matéria vês o que já dominas, onde estás **forte, a melhorar ou fraco**, e a evolução das tuas notas desde o zero até à última prova.',
    },
  ],
  demoTitle: 'Experimenta agora',
  demoLead:
    'A amostra jogável da casa: três questões do banco de amostra, com correção imediata e a fonte nomeada — como acontece dentro do curso. Sem conta, sem email.',
  hfTitle: 'A demo completa — Human Factors One',
  hfText: 'Um curso inteiro aberto, sem conta: folhas, questões comentadas e simulado. É a única coisa grátis da casa — o resto abre com o passe.',
  hfBtn: 'Abrir a demo completa',
  priceTitle: 'Escolhe a tua casa',
  priceLead:
    'Compras **só a licença que vais fazer** — por exemplo, só a Transport Canada, só a Licence E — e cada passe abre só a sua área: curso, banco e simulados dessa licença. Ao lado de cada lista fica o pacote completo da casa, como melhor valor.',
  pricePeriod:
    '**Compra única = 12 meses de acesso** (no FAM, 6 meses). Não é acesso vitalício: é um passe por período. **O mensal** corre enquanto estiver ativo; cancelas quando quiseres e o acesso fica até ao fim do período já pago.',
  bestValue: 'MELHOR VALOR',
  orMonth: 'ou {price}/mês',
  cardSub: {
    ame: 'Transport Canada · cada licença vende-se sozinha',
    faa: 'Estados Unidos · cada exame vende-se sozinho',
    anac: 'Brasil · cada módulo vende-se sozinho',
    easa: 'Europa · Part-66 · cada trilha vende-se sozinha',
  },
  track: 'Trilha',
  balloons: 'Balões',
  ameBundleName: 'As 5 licenças + logbook',
  faaBundleName: 'Pacote A&P — os 3 exames',
  anacBundleName: 'Pacote MMA — os 4 módulos',
  easaBundleName: 'Pacote — as 4 trilhas',
  anacNote: 'O Básico vem incluído em cada habilitação.',
  easaNote: 'Módulos 1, 2, 3, 8, 9 e 10 abertos; o 11 a caminho em A, B1 e B3 — os restantes abrem por fases.',
  openCard: {
    ame: 'Abrir a casa AME',
    faa: 'Abrir a casa FAA',
    anac: 'Abrir a casa ANAC',
    easa: 'Abrir a casa EASA',
  },
  allTitle: 'Todas as Licenças AME',
  allBody:
    'As cinco licenças da Transport Canada num só passe: M, E, S, REGS e Balões, com o logbook incluído. Para quem vai fazer mais do que uma licença canadense — comprar uma a uma sairia por {sum}.',
  allPriceNote: 'passe único · ou {price}/mês',
  restTitle: 'O resto da casa',
  skillsTitle: 'Skills — para mecânicos',
  skillsCombos: 'Combos mensais com a Licence M: + English {a}/mês · + Math {b}/mês · + English e Math {c}/mês',
  trainingTitle: 'Training — treino contínuo',
  trainingBundleName: 'Pacote — os 6 cursos',
  trainingNote:
    '**Human Factors One não se vende: é a demo da casa.** Os cursos de Training trazem o **certificado de conclusão da Hangar 101** — que não é certificação oficial de nenhuma agência.',
  trainingCta: 'Ver os cursos Training',
  famTitle: 'FAM — familiarização por aeronave',
  famBody: 'Oito aeronaves, um preço por aeronave: **{one}** ou **{mo}/mês**, com **6 meses** de acesso por curso.',
  famCta: 'Abrir o FAM',
  logTitle: 'Logbook digital',
  logBody: 'O diário de bordo profissional da casa: **{one} por ano** ou **{mo}/mês** avulso — e **incluído nos passes de licença AME e EASA**.',
  logCta: 'Ver o logbook',
  factsTitle: 'Os factos, sem enfeite',
  factsLine: '**3** clientes pagantes · **53** contas registadas · **4** sistemas de licença',
  factsNote:
    'Só factos contáveis. Depoimentos e avaliações com estrelas **só entram quando houver reais e autorizados** — enquanto não houver, não se inventam.',
  garTitle: 'Sem surpresas',
  guarantees: [
    { title: 'Reembolso total em 7 dias', body: 'Nos **passes únicos**, 7 dias de reembolso integral. Sem perguntas em letra pequena.' },
    { title: 'Construído sobre as fontes oficiais', body: 'O conteúdo nasce dos **handbooks oficiais e dos guias das agências** — escrito pela casa e verificado antes de chegar ao aluno.' },
    { title: 'Vê antes de comprar', body: 'A **demo está aberta**: jogas primeiro, decides depois.' },
    { title: 'Quem responde é uma pessoa', body: 'Suporte de gente de hangar, não de robô: quem construiu o curso lê as mensagens.' },
    { title: 'Pagamento seguro', body: 'Checkout protegido, **acesso imediato** depois do pagamento.' },
    { title: 'Correções incluídas', body: 'Correções e melhorias das folhas e das questões estão **incluídas enquanto o passe estiver ativo**.' },
  ],
  creatorTitle: 'Feito por quem passou por isto',
  creatorCardTitle: 'Um mecânico licenciado, não uma editora',
  creatorP1:
    'A Hangar 101 foi construída por um **mecânico de aeronaves licenciado (AME M2)** que estudou com **os mesmos handbooks** que hoje te estão à frente — e que sabe o que é abrir um manual de milhares de páginas depois de um turno no hangar.',
  creatorP2: 'Por isso o curso é assim: **folhas curtas, armadilhas marcadas e questões que explicam**. É o material que ele próprio queria ter tido.',
  trapTag: 'ARMADILHA DE EXAME — AO VIVO',
  trapTitle: '«O condensador do magneto é o que cria a faísca.»',
  trapBody:
    'Parece certo. Está **errado** — e cai em prova. Quem cria a alta tensão é o **colapso do campo magnético** na bobina quando os platinados abrem.',
  trapFix:
    '**O papel do condensador:** absorver a corrente no instante da abertura, para não haver arco nos platinados e o campo colapsar depressa. Nas folhas, cada armadilha destas vem marcada assim — antes de te custar pontos.',
  inclTitle: 'Em cada matéria, sempre o mesmo desenho',
  inclusions: [
    { title: 'Folha desenhada', sub: 'um tema por página, em passos pequenos' },
    { title: 'Caso real', sub: 'o tema ancorado num acontecimento verdadeiro' },
    { title: 'Armadilha marcada', sub: 'o erro clássico assinalado antes da prova' },
    { title: 'Questões de fixação', sub: 'para fechar a folha antes de avançar' },
    { title: 'Revisão que volta (SRS)', sub: 'o que falhaste reaparece até ficar dominado' },
    { title: 'Prática ligada à folha', sub: 'o banco treina exatamente o que a folha ensinou' },
    { title: 'Simulado no formato oficial', sub: 'cronometrado, com a nota de corte da agência' },
  ],
  forYouTitle: 'Isto é para ti?',
  pains: [
    {
      title: '«O manual é enorme e eu não sei por onde começar.»',
      body: 'Começas pela **primeira folha**. Cada tema vem partido em passos pequenos, na ordem do exame — nunca encaras o manual inteiro de uma vez.',
    },
    {
      title: '«Trabalho no hangar o dia todo e estudo à noite.»',
      body: 'Folhas curtas e prática no **telemóvel**, com o progresso guardado na conta: vinte minutos rendem, e amanhã continuas onde paraste.',
    },
    {
      title: '«Perco pontos em perguntas-armadilha.»',
      body: 'As armadilhas clássicas vêm **marcadas dentro das folhas** e as questões explicam porque é que a resposta tentadora está errada.',
    },
    {
      title: '«O exame não é na minha língua.»',
      body: 'Inglês, Francês, Português e Espanhol.',
    },
  ],
  notYetTitle: 'Ainda não é a hora?',
  notYetLead: 'Leva material útil na mesma — sem compromisso.',
  hbTitle: 'Handbook Part-66 — grátis',
  hbBody: 'O handbook de referência da EASA Part-66 em PDF, **grátis**, em troca do teu nome e email. Sem spam: é o livro, e a casa apresenta-se uma vez.',
  hbBtn: 'Pedir o handbook',
  faaFree: '**E os handbooks da FAA?** São de **domínio público**: ficam para download direto, sem formulário nem email — são de todos.',
  faaFreeLink: 'Ver os handbooks na FAA',
  faqTitle: 'Perguntas frequentes',
  faq: [
    {
      q: 'Que passe preciso?',
      a: 'O da **licença que vais fazer** — e podes comprar **só essa licença** (por exemplo, só a Licence E da Transport Canada). Cada passe abre só a área da sua licença, com curso, banco e simulados. Se vais fazer várias licenças da mesma casa, o **pacote da casa** sai melhor.',
    },
    {
      q: 'A demo é mesmo grátis?',
      a: 'É — e não pede conta nem cartão. A demo do **Human Factors One** está aberta para jogares antes de decidir; todo o curso abre com o passe.',
    },
    { q: 'Em que línguas?', a: 'Inglês, Francês, Português e Espanhol.' },
    {
      q: 'Como acedo depois de pagar?',
      a: 'O acesso é **imediato**: o pagamento confirma e a área da tua licença abre na tua conta, no telemóvel e no computador.',
    },
    {
      q: 'Mensal ou único?',
      a: 'Há os dois em tudo. O **único** paga-se uma vez por **12 meses de acesso** (6 meses no FAM) — não é vitalício. O **mensal** corre enquanto estiver ativo; cancelas quando quiseres e o acesso fica até ao fim do período já pago.',
    },
    {
      q: 'E se eu desistir?',
      a: 'Nos passes únicos, tens **7 dias de reembolso total**. Nos mensais, o reembolso vai até ao fim do período já pago. Sem letras pequenas.',
    },
  ],
  langQ: 'Porque é que os cursos e as questões são em inglês?',
  langA: 'Porque a **prova é em inglês**. Treinas com a **fraseologia real do exame** — no dia da prova, nenhuma pergunta te apanha de surpresa. A interface fala a tua língua: navegas em português, e o conteúdo prepara-te para a prova verdadeira. (No Canadá, a prova da Transport Canada é bilingue: inglês e francês.) E recomendamos: quando te sentires pronto, muda também a interface para a língua da prova — essa **imersão** diária no ambiente do exame reforça a preparação. (Os cursos ANAC são em português, porque a prova da ANAC é em português.)',
  finalTitle: 'Entra pronto.',
  finalSub: 'Passes desde **{price}** · acesso imediato',
  finalBtn: 'Escolher a minha casa',
};

const EN: Dict = {
  heroPara:
    "The official handbooks run to **thousands of pages** — and there are **four different licence systems** to master. Hangar 101 breaks that into **drawn sheets in small steps**, with a **question bank linked to every sheet** and **exams in your agency's official format**. You read the sheet, train its questions, and walk into the exam knowing where you're weak.",
  micro: ['Instant access', 'Secure payment', 'Phone and computer'],
  housesLabel: 'Choose your house',
  housesLabelSub: '— each pass opens only its own area',
  houseSub: {
    faa: 'United States',
    easa: 'Europe · Part-66 · opening in phases',
    anac: 'Brazil',
    ame: 'Transport Canada',
  },
  houses: {
    faa: {
      title: 'FAA House — United States',
      body: 'The **General, Airframe and Powerplant** tracks, built on the FAA’s public handbooks and verified line by line before they reach the student.',
      honest: '',
    },
    easa: {
      title: 'EASA House — Europe · Part-66',
      body: 'Four Part-66 tracks, with **modules 1, 2, 3, 8, 9 and 10 open** and module 11 on its way in tracks A, B1 and B3.',
      honest: 'Honest note: the EASA house is still opening in phases — the remaining modules are not sold as if they existed.',
    },
    anac: {
      title: 'ANAC House — Brazil',
      body: 'The **Célula, Motopropulsor and Aviônicos** licences, in Brazilian Portuguese, with the same design as the other houses: sheet, bank and mock exam, linked.',
      honest: '',
    },
    ame: {
      title: 'AME House — Transport Canada',
      body: 'The **M, E, S and Balloons** licences. A sheet-based course inside every subject, a bank linked sheet by sheet, and mock exams with Transport Canada’s pass mark. It is the most complete house today.',
      honest: '',
    },
  },
  openHouse: 'Open the house',
  ctaDemo: 'Try the demo',
  ctaNote: 'The **Human Factors One** demo — open, no account, no card and nothing in exchange: it is the front door of the house.',
  numCaps: [
    'unique questions in the bank',
    'drawn Study Sheets',
    'fixation questions in the sheets',
    'licence systems',
    'registered accounts',
    'paying customers',
  ],
  fanTitle: 'Inside the course',
  fanLead:
    'These are not loose summaries: they are **drawn pages**, one per topic, each with the real case, the manual note, the marked trap and the linked questions.',
  probTitle: 'The problem',
  probLead: 'Studying for the licence with the raw material is possible. It is just the slowest way.',
  vsWithout: 'Without Hangar 101',
  vsWith: 'With Hangar 101',
  vsRows: [
    {
      without: 'Huge manuals, in running PDFs, with no idea where to start or what the exam actually asks.',
      with: '**Chewed-down sheets:** one topic per sheet, in small steps, in the order the exam asks it.',
    },
    {
      without: 'Question banks with no explanation: you know you got it wrong, not why.',
      with: '**Explained questions, with a way back to the sheet:** every answer explains why, and points to the course page where you re-read and compare.',
    },
    {
      without: 'Exam traps are only discovered… in the exam.',
      with: '**Traps marked** in red and amber inside the sheets, before they cost you points.',
    },
    {
      without: 'Studying only at home, at the computer, when there is time.',
      with: '**Phone and computer,** with your progress saved in your account: stop at the hangar, continue at home.',
    },
    {
      without: 'Four licence systems, four logics, all mixed together.',
      with: '**One house per system** — FAA, EASA, ANAC or AME — each in its agency’s official format.',
    },
  ],
  pdfTitle: 'Not a PDF. A course.',
  pdfLead: 'A PDF is read. A course is trained — and measured.',
  benefits: [
    {
      title: 'Sheets in small steps',
      body: 'The **Hangar Method**: one topic per sheet, split into steps you master one at a time, with the help fading as you learn on your own. No 80-page chapters.',
    },
    {
      title: 'Questions that correct you',
      body: 'Every question explains **why the right answer is right — and why the others are not**, with a direct link to that topic’s sheet. Getting it wrong in here teaches; getting it wrong in the exam costs.',
    },
    {
      title: 'Mock exams in the official format',
      body: 'Drawn, timed tests, **with your agency’s real pass mark** and a per-topic breakdown at the end: you know your score before the agency does.',
    },
    {
      title: 'Your progress follows you',
      body: 'In every subject you see what you have mastered, where you are **strong, improving or weak**, and how your scores evolved from zero to your last test.',
    },
  ],
  demoTitle: 'Try it now',
  demoLead:
    'The house’s playable sample: three questions from the sample set, with instant correction and the source named — just like inside the course. No account, no email.',
  hfTitle: 'The full demo — Human Factors One',
  hfText: 'A whole course open, no account: sheets, explained questions and a mock exam. It is the only free thing in the house — everything else opens with a pass.',
  hfBtn: 'Open the full demo',
  priceTitle: 'Choose your house',
  priceLead:
    'You buy **only the licence you will take** — for example, only Transport Canada, only Licence E — and each pass opens only its own area: that licence’s course, bank and mock exams. Beside each list sits the house’s full package, as the best value.',
  pricePeriod:
    '**One-time = 12 months of access** (FAM: 6 months). It is not lifetime access: it is a pass for a period. **Monthly** runs while it is active; cancel whenever you like and access stays until the end of the period already paid.',
  bestValue: 'BEST VALUE',
  orMonth: 'or {price}/month',
  cardSub: {
    ame: 'Transport Canada · each licence sold on its own',
    faa: 'United States · each exam sold on its own',
    anac: 'Brazil · each module sold on its own',
    easa: 'Europe · Part-66 · each track sold on its own',
  },
  track: 'Track',
  balloons: 'Balloons',
  ameBundleName: 'All 5 licences + logbook',
  faaBundleName: 'A&P Package — all 3 exams',
  anacBundleName: 'MMA Package — all 4 modules',
  easaBundleName: 'Package — all 4 tracks',
  anacNote: 'Básico is included in every rating.',
  easaNote: 'Modules 1, 2, 3, 8, 9 and 10 open; module 11 on its way in A, B1 and B3 — the rest open in phases.',
  openCard: {
    ame: 'Open the AME house',
    faa: 'Open the FAA house',
    anac: 'Open the ANAC house',
    easa: 'Open the EASA house',
  },
  allTitle: 'All AME Licences',
  allBody:
    'All five Transport Canada licences in one pass: M, E, S, REGS and Balloons, with the logbook included. For anyone taking more than one Canadian licence — buying them one by one would come to {sum}.',
  allPriceNote: 'one-time pass · or {price}/month',
  restTitle: 'The rest of the house',
  skillsTitle: 'Skills — for mechanics',
  skillsCombos: 'Monthly combos with Licence M: + English {a}/month · + Math {b}/month · + English and Math {c}/month',
  trainingTitle: 'Training — continuing training',
  trainingBundleName: 'Package — all 6 courses',
  trainingNote:
    '**Human Factors One is not sold: it is the house demo.** The Training courses come with the **Hangar 101 certificate of completion** — which is not an official certification from any agency.',
  trainingCta: 'See the Training courses',
  famTitle: 'FAM — aircraft familiarization',
  famBody: 'Eight aircraft, one price per aircraft: **{one}** or **{mo}/month**, with **6 months** of access per course.',
  famCta: 'Open FAM',
  logTitle: 'Digital logbook',
  logBody: 'The house’s professional logbook: **{one} per year** or **{mo}/month** on its own — and **included in AME and EASA licence passes**.',
  logCta: 'See the logbook',
  factsTitle: 'The facts, unvarnished',
  factsLine: '**3** paying customers · **53** registered accounts · **4** licence systems',
  factsNote:
    'Countable facts only. Testimonials and star ratings **only go in when there are real, authorized ones** — until then, none are invented.',
  garTitle: 'No surprises',
  guarantees: [
    { title: 'Full refund in 7 days', body: 'On **one-time passes**, a full 7-day refund. No questions in fine print.' },
    { title: 'Built on the official sources', body: 'The content is born from the **official handbooks and agency guides** — written in-house and verified before it reaches the student.' },
    { title: 'See before you buy', body: 'The **demo is open**: play first, decide later.' },
    { title: 'A person answers you', body: 'Support from hangar people, not a robot: whoever built the course reads the messages.' },
    { title: 'Secure payment', body: 'Protected checkout, **instant access** after payment.' },
    { title: 'Corrections included', body: 'Fixes and improvements to the sheets and questions are **included while your pass is active**.' },
  ],
  creatorTitle: 'Made by someone who went through it',
  creatorCardTitle: 'A licensed mechanic, not a publisher',
  creatorP1:
    'Hangar 101 was built by a **licensed aircraft mechanic (AME M2)** who studied with **the same handbooks** now in front of you — and who knows what it is to open a thousand-page manual after a shift at the hangar.',
  creatorP2: 'That is why the course looks like this: **short sheets, marked traps and questions that explain**. It is the material he wished he had had.',
  trapTag: 'EXAM TRAP — LIVE',
  trapTitle: '“The magneto capacitor is what creates the spark.”',
  trapBody:
    'Sounds right. It is **wrong** — and it shows up on exams. What creates the high voltage is the **collapse of the magnetic field** in the coil when the breaker points open.',
  trapFix:
    '**The capacitor’s job:** absorb the current at the instant the points open, so there is no arc across them and the field collapses fast. In the sheets, every trap like this is marked — before it costs you points.',
  inclTitle: 'In every subject, always the same design',
  inclusions: [
    { title: 'Drawn sheet', sub: 'one topic per page, in small steps' },
    { title: 'Real case', sub: 'the topic anchored to something that really happened' },
    { title: 'Marked trap', sub: 'the classic mistake flagged before the exam' },
    { title: 'Fixation questions', sub: 'to close the sheet before moving on' },
    { title: 'Review that comes back (SRS)', sub: 'what you missed reappears until it is mastered' },
    { title: 'Practice linked to the sheet', sub: 'the bank trains exactly what the sheet taught' },
    { title: 'Mock in the official format', sub: 'timed, with the agency’s pass mark' },
  ],
  forYouTitle: 'Is this for you?',
  pains: [
    {
      title: '“The manual is huge and I don’t know where to start.”',
      body: 'You start with the **first sheet**. Every topic comes split into small steps, in exam order — you never face the whole manual at once.',
    },
    {
      title: '“I work at the hangar all day and study at night.”',
      body: 'Short sheets and practice on your **phone**, with progress saved in your account: twenty minutes count, and tomorrow you continue where you stopped.',
    },
    {
      title: '“I lose points on trap questions.”',
      body: 'The classic traps come **marked inside the sheets**, and the questions explain why the tempting answer is wrong.',
    },
    {
      title: '“The exam is not in my language.”',
      body: 'English, French, Portuguese and Spanish.',
    },
  ],
  notYetTitle: 'Not the right time yet?',
  notYetLead: 'Take something useful anyway — no strings attached.',
  hbTitle: 'Part-66 Handbook — free',
  hbBody: 'The EASA Part-66 reference handbook as a PDF, **free**, in exchange for your name and email. No spam: it is the book, and the house introduces itself once.',
  hbBtn: 'Send me the handbook',
  faaFree: '**And the FAA handbooks?** They are **public domain**: direct download, no form and no email — they belong to everyone.',
  faaFreeLink: 'See the handbooks at the FAA',
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      q: 'Which pass do I need?',
      a: 'The one for **the licence you will take** — and you can buy **just that licence** (for example, only Transport Canada’s Licence E). Each pass opens only its licence’s area, with course, bank and mock exams. If you are taking several licences in the same house, the **house package** works out better.',
    },
    {
      q: 'Is the demo really free?',
      a: 'It is — and it asks for no account and no card. The **Human Factors One** demo is open for you to play before deciding; the full course opens with a pass.',
    },
    { q: 'In which languages?', a: 'English, French, Portuguese and Spanish.' },
    {
      q: 'How do I get access after paying?',
      a: 'Access is **instant**: payment confirms and your licence’s area opens in your account, on phone and computer.',
    },
    {
      q: 'Monthly or one-time?',
      a: 'Both exist for everything. **One-time** is paid once for **12 months of access** (6 months for FAM) — it is not lifetime. **Monthly** runs while active; cancel whenever you like and access stays until the end of the period already paid.',
    },
    {
      q: 'What if I give up?',
      a: 'On one-time passes, you have a **full 7-day refund**. On monthly plans, the refund runs to the end of the period already paid. No fine print.',
    },
  ],
  langQ: 'Why are the courses and questions in English?',
  langA: 'Because the **exam is in English**. You train with the **real wording of the test**, so on exam day no question catches you off guard. The interface speaks your language — you browse in your own language while the content prepares you for the real exam. (In Canada, the Transport Canada exam is bilingual: English and French.) And our recommendation: when you feel ready, switch the interface to the exam’s language too — that daily **immersion** in the exam’s environment strengthens your preparation. (ANAC courses are in Portuguese, because the ANAC exam is in Portuguese.)',
  finalTitle: 'Walk in ready.',
  finalSub: 'Passes from **{price}** · instant access',
  finalBtn: 'Choose my house',
};

const ES: Dict = {
  heroPara:
    'Los manuales oficiales tienen **miles de páginas** — y hay **cuatro sistemas de licencia** distintos que dominar. Hangar 101 lo divide en **hojas dibujadas en pasos pequeños**, con un **banco de preguntas vinculado a cada hoja** y **exámenes en el formato oficial** de tu agencia. Lees la hoja, entrenas sus preguntas y llegas al examen sabiendo dónde estás débil.',
  micro: ['Acceso inmediato', 'Pago seguro', 'Celular y computadora'],
  housesLabel: 'Elige tu casa',
  housesLabelSub: '— cada pase abre solo su área',
  houseSub: {
    faa: 'Estados Unidos',
    easa: 'Europa · Part-66 · abriéndose por fases',
    anac: 'Brasil',
    ame: 'Transport Canada',
  },
  houses: {
    faa: {
      title: 'Casa FAA — Estados Unidos',
      body: 'Las rutas **General, Airframe y Powerplant**, construidas sobre los manuales públicos de la FAA y verificadas línea por línea antes de llegar al alumno.',
      honest: '',
    },
    easa: {
      title: 'Casa EASA — Europa · Part-66',
      body: 'Cuatro rutas Part-66, con los **módulos 1, 2, 3, 8, 9 y 10 abiertos** y el 11 en camino en las rutas A, B1 y B3.',
      honest: 'Nota honesta: la casa EASA todavía se está abriendo por fases — los demás módulos no se venden como si existieran.',
    },
    anac: {
      title: 'Casa ANAC — Brasil',
      body: 'Las licencias de **Célula, Motopropulsor y Aviônicos**, en portugués de Brasil, con el mismo diseño de las demás casas: hoja, banco y simulacro vinculados.',
      honest: '',
    },
    ame: {
      title: 'Casa AME — Transport Canada',
      body: 'Las licencias **M, E, S y Globos**. Curso en hojas dentro de cada materia, banco vinculado hoja por hoja y simulacros con la nota de corte de Transport Canada. Es la casa más completa hoy.',
      honest: '',
    },
  },
  openHouse: 'Abrir la casa',
  ctaDemo: 'Probar la demo',
  ctaNote: 'La demo de **Human Factors One** — abierta, sin cuenta, sin tarjeta y sin nada a cambio: es la puerta de entrada de la casa.',
  numCaps: [
    'preguntas únicas en el banco',
    'Study Sheets dibujadas',
    'preguntas de fijación en las hojas',
    'sistemas de licencia',
    'cuentas registradas',
    'clientes que pagan',
  ],
  fanTitle: 'Dentro del curso',
  fanLead:
    'No son resúmenes sueltos: son **páginas dibujadas**, una por tema, cada una con el caso real, la nota del manual, la trampa marcada y las preguntas vinculadas.',
  probTitle: 'El problema',
  probLead: 'Estudiar para la licencia con el material bruto es posible. Es solo la manera más lenta.',
  vsWithout: 'Sin Hangar 101',
  vsWith: 'Con Hangar 101',
  vsRows: [
    {
      without: 'Manuales enormes, en PDF corrido, sin saber por dónde empezar ni qué cae en el examen.',
      with: '**Hojas masticadas:** un tema por hoja, en pasos pequeños, en el orden en que el examen lo pide.',
    },
    {
      without: 'Bancos de preguntas sin explicación: sabes que erraste, no sabes por qué.',
      with: '**Preguntas comentadas, con vuelta a la hoja:** cada respuesta explica el porqué y apunta a la página del curso donde relees y comparas.',
    },
    {
      without: 'Las trampas del examen solo se descubren… en el examen.',
      with: '**Trampas marcadas** en rojo y ámbar dentro de las hojas, antes de que cuesten puntos.',
    },
    {
      without: 'Estudiar solo en casa, en la computadora, cuando hay tiempo.',
      with: '**Celular y computadora,** con el progreso guardado en tu cuenta: paras en el hangar, sigues en casa.',
    },
    {
      without: 'Cuatro sistemas de licencia, cuatro lógicas, todo mezclado.',
      with: '**Una casa por sistema** — FAA, EASA, ANAC o AME — cada una en el formato oficial de su agencia.',
    },
  ],
  pdfTitle: 'No es un PDF. Es un curso.',
  pdfLead: 'Un PDF se lee. Un curso se entrena — y se mide.',
  benefits: [
    {
      title: 'Hojas en pasos pequeños',
      body: 'El **Método Hangar**: un tema por hoja, dividido en pasos que se dominan uno a uno, con la ayuda desapareciendo a medida que aprendes solo. Nada de capítulos de 80 páginas.',
    },
    {
      title: 'Preguntas que corrigen',
      body: 'Cada pregunta explica **por qué la correcta es correcta — y por qué las demás no**, con enlace directo a la hoja de ese tema. Errar aquí dentro enseña; errar en el examen cuesta.',
    },
    {
      title: 'Simulacros en el formato oficial',
      body: 'Exámenes sorteados y cronometrados, **con la nota de corte real** de tu agencia y el detalle por tema al final: sabes tu nota antes que la agencia.',
    },
    {
      title: 'Tu progreso te sigue',
      body: 'En cada materia ves lo que ya dominas, dónde estás **fuerte, mejorando o débil**, y la evolución de tus notas desde cero hasta el último examen.',
    },
  ],
  demoTitle: 'Pruébalo ahora',
  demoLead:
    'La muestra jugable de la casa: tres preguntas del banco de muestra, con corrección inmediata y la fuente nombrada — como ocurre dentro del curso. Sin cuenta, sin correo.',
  hfTitle: 'La demo completa — Human Factors One',
  hfText: 'Un curso entero abierto, sin cuenta: hojas, preguntas comentadas y simulacro. Es lo único gratis de la casa — el resto se abre con el pase.',
  hfBtn: 'Abrir la demo completa',
  priceTitle: 'Elige tu casa',
  priceLead:
    'Compras **solo la licencia que vas a hacer** — por ejemplo, solo Transport Canada, solo la Licence E — y cada pase abre solo su área: curso, banco y simulacros de esa licencia. Al lado de cada lista queda el paquete completo de la casa, como mejor valor.',
  pricePeriod:
    '**Compra única = 12 meses de acceso** (en FAM, 6 meses). No es acceso de por vida: es un pase por período. **El mensual** corre mientras esté activo; cancelas cuando quieras y el acceso queda hasta el fin del período ya pagado.',
  bestValue: 'MEJOR VALOR',
  orMonth: 'o {price}/mes',
  cardSub: {
    ame: 'Transport Canada · cada licencia se vende sola',
    faa: 'Estados Unidos · cada examen se vende solo',
    anac: 'Brasil · cada módulo se vende solo',
    easa: 'Europa · Part-66 · cada ruta se vende sola',
  },
  track: 'Ruta',
  balloons: 'Globos',
  ameBundleName: 'Las 5 licencias + logbook',
  faaBundleName: 'Paquete A&P — los 3 exámenes',
  anacBundleName: 'Paquete MMA — los 4 módulos',
  easaBundleName: 'Paquete — las 4 rutas',
  anacNote: 'El Básico viene incluido en cada habilitación.',
  easaNote: 'Módulos 1, 2, 3, 8, 9 y 10 abiertos; el 11 en camino en A, B1 y B3 — los demás se abren por fases.',
  openCard: {
    ame: 'Abrir la casa AME',
    faa: 'Abrir la casa FAA',
    anac: 'Abrir la casa ANAC',
    easa: 'Abrir la casa EASA',
  },
  allTitle: 'Todas las Licencias AME',
  allBody:
    'Las cinco licencias de Transport Canada en un solo pase: M, E, S, REGS y Globos, con el logbook incluido. Para quien va a hacer más de una licencia canadiense — comprarlas una a una saldría por {sum}.',
  allPriceNote: 'pase único · o {price}/mes',
  restTitle: 'El resto de la casa',
  skillsTitle: 'Skills — para mecánicos',
  skillsCombos: 'Combos mensuales con la Licence M: + English {a}/mes · + Math {b}/mes · + English y Math {c}/mes',
  trainingTitle: 'Training — entrenamiento continuo',
  trainingBundleName: 'Paquete — los 6 cursos',
  trainingNote:
    '**Human Factors One no se vende: es la demo de la casa.** Los cursos de Training traen el **certificado de finalización de Hangar 101** — que no es una certificación oficial de ninguna agencia.',
  trainingCta: 'Ver los cursos Training',
  famTitle: 'FAM — familiarización por aeronave',
  famBody: 'Ocho aeronaves, un precio por aeronave: **{one}** o **{mo}/mes**, con **6 meses** de acceso por curso.',
  famCta: 'Abrir el FAM',
  logTitle: 'Logbook digital',
  logBody: 'El diario de vuelo profesional de la casa: **{one} por año** o **{mo}/mes** suelto — e **incluido en los pases de licencia AME y EASA**.',
  logCta: 'Ver el logbook',
  factsTitle: 'Los hechos, sin adornos',
  factsLine: '**3** clientes que pagan · **53** cuentas registradas · **4** sistemas de licencia',
  factsNote:
    'Solo hechos contables. Testimonios y evaluaciones con estrellas **solo entran cuando haya reales y autorizados** — mientras no haya, no se inventan.',
  garTitle: 'Sin sorpresas',
  guarantees: [
    { title: 'Reembolso total en 7 días', body: 'En los **pases únicos**, 7 días de reembolso integral. Sin preguntas en letra pequeña.' },
    { title: 'Construido sobre las fuentes oficiales', body: 'El contenido nace de los **manuales oficiales y las guías de las agencias** — escrito en la casa y verificado antes de llegar al alumno.' },
    { title: 'Mira antes de comprar', body: 'La **demo está abierta**: juegas primero, decides después.' },
    { title: 'Quien responde es una persona', body: 'Soporte de gente de hangar, no de robot: quien construyó el curso lee los mensajes.' },
    { title: 'Pago seguro', body: 'Pago protegido, **acceso inmediato** después del pago.' },
    { title: 'Correcciones incluidas', body: 'Correcciones y mejoras de las hojas y las preguntas están **incluidas mientras el pase esté activo**.' },
  ],
  creatorTitle: 'Hecho por quien pasó por esto',
  creatorCardTitle: 'Un mecánico con licencia, no una editorial',
  creatorP1:
    'Hangar 101 fue construida por un **mecánico de aeronaves con licencia (AME M2)** que estudió con **los mismos manuales** que hoy tienes enfrente — y que sabe lo que es abrir un manual de miles de páginas después de un turno en el hangar.',
  creatorP2: 'Por eso el curso es así: **hojas cortas, trampas marcadas y preguntas que explican**. Es el material que él mismo hubiera querido tener.',
  trapTag: 'TRAMPA DE EXAMEN — EN VIVO',
  trapTitle: '«El condensador del magneto es lo que crea la chispa.»',
  trapBody:
    'Parece correcto. Está **mal** — y cae en el examen. Lo que crea la alta tensión es el **colapso del campo magnético** en la bobina cuando se abren los platinos.',
  trapFix:
    '**El papel del condensador:** absorber la corriente en el instante de la apertura, para que no haya arco en los platinos y el campo colapse rápido. En las hojas, cada trampa de este tipo viene marcada — antes de que te cueste puntos.',
  inclTitle: 'En cada materia, siempre el mismo diseño',
  inclusions: [
    { title: 'Hoja dibujada', sub: 'un tema por página, en pasos pequeños' },
    { title: 'Caso real', sub: 'el tema anclado en un hecho verdadero' },
    { title: 'Trampa marcada', sub: 'el error clásico señalado antes del examen' },
    { title: 'Preguntas de fijación', sub: 'para cerrar la hoja antes de avanzar' },
    { title: 'Repaso que vuelve (SRS)', sub: 'lo que fallaste reaparece hasta quedar dominado' },
    { title: 'Práctica vinculada a la hoja', sub: 'el banco entrena exactamente lo que la hoja enseñó' },
    { title: 'Simulacro en el formato oficial', sub: 'cronometrado, con la nota de corte de la agencia' },
  ],
  forYouTitle: '¿Esto es para ti?',
  pains: [
    {
      title: '«El manual es enorme y no sé por dónde empezar.»',
      body: 'Empiezas por la **primera hoja**. Cada tema viene partido en pasos pequeños, en el orden del examen — nunca enfrentas el manual entero de una vez.',
    },
    {
      title: '«Trabajo en el hangar todo el día y estudio de noche.»',
      body: 'Hojas cortas y práctica en el **celular**, con el progreso guardado en la cuenta: veinte minutos rinden, y mañana sigues donde paraste.',
    },
    {
      title: '«Pierdo puntos en preguntas trampa.»',
      body: 'Las trampas clásicas vienen **marcadas dentro de las hojas** y las preguntas explican por qué la respuesta tentadora está mal.',
    },
    {
      title: '«El examen no es en mi idioma.»',
      body: 'Inglés, Francés, Portugués y Español.',
    },
  ],
  notYetTitle: '¿Todavía no es el momento?',
  notYetLead: 'Llévate material útil igual — sin compromiso.',
  hbTitle: 'Handbook Part-66 — gratis',
  hbBody: 'El manual de referencia de EASA Part-66 en PDF, **gratis**, a cambio de tu nombre y correo. Sin spam: es el libro, y la casa se presenta una vez.',
  hbBtn: 'Pedir el handbook',
  faaFree: '**¿Y los manuales de la FAA?** Son de **dominio público**: quedan para descarga directa, sin formulario ni correo — son de todos.',
  faaFreeLink: 'Ver los manuales en la FAA',
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      q: '¿Qué pase necesito?',
      a: 'El de **la licencia que vas a hacer** — y puedes comprar **solo esa licencia** (por ejemplo, solo la Licence E de Transport Canada). Cada pase abre solo el área de su licencia, con curso, banco y simulacros. Si vas a hacer varias licencias de la misma casa, el **paquete de la casa** sale mejor.',
    },
    {
      q: '¿La demo es gratis de verdad?',
      a: 'Sí — y no pide cuenta ni tarjeta. La demo de **Human Factors One** está abierta para que juegues antes de decidir; todo el curso se abre con el pase.',
    },
    { q: '¿En qué idiomas?', a: 'Inglés, Francés, Portugués y Español.' },
    {
      q: '¿Cómo accedo después de pagar?',
      a: 'El acceso es **inmediato**: el pago se confirma y el área de tu licencia se abre en tu cuenta, en el celular y en la computadora.',
    },
    {
      q: '¿Mensual o único?',
      a: 'Hay los dos en todo. El **único** se paga una vez por **12 meses de acceso** (6 meses en FAM) — no es de por vida. El **mensual** corre mientras esté activo; cancelas cuando quieras y el acceso queda hasta el fin del período ya pagado.',
    },
    {
      q: '¿Y si desisto?',
      a: 'En los pases únicos, tienes **7 días de reembolso total**. En los mensuales, el reembolso va hasta el fin del período ya pagado. Sin letra pequeña.',
    },
  ],
  langQ: '¿Por qué los cursos y las preguntas están en inglés?',
  langA: 'Porque el **examen es en inglés**. Practicas con la **redacción real de la prueba**, así el día del examen ninguna pregunta te toma por sorpresa. La interfaz habla tu idioma: navegas en español mientras el contenido te prepara para el examen verdadero. (En Canadá, el examen de Transport Canada es bilingüe: inglés y francés.) Y una recomendación: cuando te sientas listo, cambia también la interfaz al idioma del examen — esa **inmersión** diaria en el ambiente de la prueba refuerza tu preparación. (Los cursos de ANAC están en portugués, porque el examen de ANAC es en portugués.)',
  finalTitle: 'Entra listo.',
  finalSub: 'Pases desde **{price}** · acceso inmediato',
  finalBtn: 'Elegir mi casa',
};

const FR: Dict = {
  heroPara:
    'Les manuels officiels comptent **des milliers de pages** — et il y a **quatre systèmes de licence** différents à maîtriser. Hangar 101 découpe tout cela en **fiches dessinées en petits pas**, avec une **banque de questions reliée à chaque fiche** et des **examens au format officiel** de votre organisme. Vous lisez la fiche, vous entraînez ses questions et vous arrivez à l’épreuve en sachant où vous êtes faible.',
  micro: ['Accès immédiat', 'Paiement sécurisé', 'Téléphone et ordinateur'],
  housesLabel: 'Choisissez votre maison',
  housesLabelSub: '— chaque pass ouvre uniquement sa zone',
  houseSub: {
    faa: 'États-Unis',
    easa: 'Europe · Part-66 · ouverture par phases',
    anac: 'Brésil',
    ame: 'Transports Canada',
  },
  houses: {
    faa: {
      title: 'Maison FAA — États-Unis',
      body: 'Les parcours **General, Airframe et Powerplant**, construits sur les manuels publics de la FAA et vérifiés ligne par ligne avant d’arriver à l’élève.',
      honest: '',
    },
    easa: {
      title: 'Maison EASA — Europe · Part-66',
      body: 'Quatre parcours Part-66, avec les **modules 1, 2, 3, 8, 9 et 10 ouverts** et le 11 en route dans les parcours A, B1 et B3.',
      honest: 'Note honnête : la maison EASA ouvre encore par phases — les autres modules ne sont pas vendus comme s’ils existaient.',
    },
    anac: {
      title: 'Maison ANAC — Brésil',
      body: 'Les licences **Célula, Motopropulsor et Aviônicos**, en portugais du Brésil, avec le même dessin que les autres maisons : fiche, banque et examen blanc reliés.',
      honest: '',
    },
    ame: {
      title: 'Maison AME — Transports Canada',
      body: 'Les licences **M, E, S et Ballons**. Un cours en fiches dans chaque matière, une banque reliée fiche par fiche et des examens blancs avec la note de passage de Transports Canada. C’est la maison la plus complète aujourd’hui.',
      honest: '',
    },
  },
  openHouse: 'Ouvrir la maison',
  ctaDemo: 'Essayer la démo',
  ctaNote: 'La démo de **Human Factors One** — ouverte, sans compte, sans carte et sans rien en échange : c’est la porte d’entrée de la maison.',
  numCaps: [
    'questions uniques dans la banque',
    'Study Sheets dessinées',
    'questions de fixation dans les fiches',
    'systèmes de licence',
    'comptes inscrits',
    'clients payants',
  ],
  fanTitle: 'Dans le cours',
  fanLead:
    'Ce ne sont pas des résumés épars : ce sont des **pages dessinées**, une par sujet, chacune avec le cas réel, la note du manuel, le piège signalé et les questions reliées.',
  probTitle: 'Le problème',
  probLead: 'Étudier pour la licence avec le matériau brut, c’est possible. C’est juste la manière la plus lente.',
  vsWithout: 'Sans Hangar 101',
  vsWith: 'Avec Hangar 101',
  vsRows: [
    {
      without: 'Des manuels énormes, en PDF au kilomètre, sans savoir par où commencer ni ce qui tombe à l’examen.',
      with: '**Des fiches prédigérées :** un sujet par fiche, en petits pas, dans l’ordre où l’examen le demande.',
    },
    {
      without: 'Des banques de questions sans explication : vous savez que vous avez faux, pas pourquoi.',
      with: '**Des questions commentées, avec retour à la fiche :** chaque réponse explique pourquoi et renvoie à la page du cours où relire et comparer.',
    },
    {
      without: 'Les pièges de l’examen ne se découvrent… qu’à l’examen.',
      with: '**Des pièges signalés** en rouge et ambre dans les fiches, avant qu’ils ne coûtent des points.',
    },
    {
      without: 'Étudier seulement à la maison, à l’ordinateur, quand il y a le temps.',
      with: '**Téléphone et ordinateur,** avec la progression gardée dans votre compte : vous vous arrêtez au hangar, vous reprenez à la maison.',
    },
    {
      without: 'Quatre systèmes de licence, quatre logiques, tout mélangé.',
      with: '**Une maison par système** — FAA, EASA, ANAC ou AME — chacune au format officiel de son organisme.',
    },
  ],
  pdfTitle: 'Pas un PDF. Un cours.',
  pdfLead: 'Un PDF se lit. Un cours s’entraîne — et se mesure.',
  benefits: [
    {
      title: 'Des fiches en petits pas',
      body: 'La **Méthode Hangar** : un sujet par fiche, découpé en pas que l’on maîtrise un à un, avec l’aide qui s’efface à mesure que vous apprenez seul. Pas de chapitres de 80 pages.',
    },
    {
      title: 'Des questions qui corrigent',
      body: 'Chaque question explique **pourquoi la bonne réponse est juste — et pourquoi les autres ne le sont pas**, avec un lien direct vers la fiche du sujet. Se tromper ici apprend ; se tromper à l’examen coûte.',
    },
    {
      title: 'Des examens blancs au format officiel',
      body: 'Des épreuves tirées et chronométrées, **avec la vraie note de passage** de votre organisme et le détail par sujet à la fin : vous connaissez votre note avant l’organisme.',
    },
    {
      title: 'Votre progression vous suit',
      body: 'Dans chaque matière, vous voyez ce que vous maîtrisez déjà, où vous êtes **fort, en progrès ou faible**, et l’évolution de vos notes de zéro jusqu’au dernier examen.',
    },
  ],
  demoTitle: 'Essayez maintenant',
  demoLead:
    'L’échantillon jouable de la maison : trois questions de la banque d’échantillon, correction immédiate et source nommée — comme dans le cours. Sans compte, sans courriel.',
  hfTitle: 'La démo complète — Human Factors One',
  hfText: 'Un cours entier ouvert, sans compte : fiches, questions commentées et examen blanc. C’est la seule chose gratuite de la maison — le reste s’ouvre avec un pass.',
  hfBtn: 'Ouvrir la démo complète',
  priceTitle: 'Choisissez votre maison',
  priceLead:
    'Vous n’achetez **que la licence que vous allez passer** — par exemple, seulement Transports Canada, seulement la Licence E — et chaque pass ouvre uniquement sa zone : cours, banque et examens blancs de cette licence. À côté de chaque liste se trouve le pack complet de la maison, comme meilleur choix.',
  pricePeriod:
    '**Achat unique = 12 mois d’accès** (FAM : 6 mois). Ce n’est pas un accès à vie : c’est un pass pour une période. **Le mensuel** court tant qu’il est actif ; vous annulez quand vous voulez et l’accès reste jusqu’à la fin de la période déjà payée.',
  bestValue: 'MEILLEUR CHOIX',
  orMonth: 'ou {price}/mois',
  cardSub: {
    ame: 'Transports Canada · chaque licence se vend seule',
    faa: 'États-Unis · chaque examen se vend seul',
    anac: 'Brésil · chaque module se vend seul',
    easa: 'Europe · Part-66 · chaque parcours se vend seul',
  },
  track: 'Parcours',
  balloons: 'Ballons',
  ameBundleName: 'Les 5 licences + logbook',
  faaBundleName: 'Pack A&P — les 3 examens',
  anacBundleName: 'Pack MMA — les 4 modules',
  easaBundleName: 'Pack — les 4 parcours',
  anacNote: 'Le Básico est inclus dans chaque habilitation.',
  easaNote: 'Modules 1, 2, 3, 8, 9 et 10 ouverts ; le 11 en route en A, B1 et B3 — les autres ouvrent par phases.',
  openCard: {
    ame: 'Ouvrir la maison AME',
    faa: 'Ouvrir la maison FAA',
    anac: 'Ouvrir la maison ANAC',
    easa: 'Ouvrir la maison EASA',
  },
  allTitle: 'Toutes les Licences AME',
  allBody:
    'Les cinq licences de Transports Canada en un seul pass : M, E, S, REGS et Ballons, avec le logbook inclus. Pour qui va passer plus d’une licence canadienne — les acheter une à une reviendrait à {sum}.',
  allPriceNote: 'pass unique · ou {price}/mois',
  restTitle: 'Le reste de la maison',
  skillsTitle: 'Skills — pour mécaniciens',
  skillsCombos: 'Combos mensuels avec la Licence M : + English {a}/mois · + Math {b}/mois · + English et Math {c}/mois',
  trainingTitle: 'Training — formation continue',
  trainingBundleName: 'Pack — les 6 cours',
  trainingNote:
    '**Human Factors One ne se vend pas : c’est la démo de la maison.** Les cours Training viennent avec le **certificat de fin de formation de Hangar 101** — qui n’est une certification officielle d’aucun organisme.',
  trainingCta: 'Voir les cours Training',
  famTitle: 'FAM — familiarisation par avion',
  famBody: 'Huit avions, un prix par avion : **{one}** ou **{mo}/mois**, avec **6 mois** d’accès par cours.',
  famCta: 'Ouvrir le FAM',
  logTitle: 'Logbook numérique',
  logBody: 'Le carnet professionnel de la maison : **{one} par an** ou **{mo}/mois** seul — et **inclus dans les pass de licence AME et EASA**.',
  logCta: 'Voir le logbook',
  factsTitle: 'Les faits, sans fard',
  factsLine: '**3** clients payants · **53** comptes inscrits · **4** systèmes de licence',
  factsNote:
    'Des faits comptables seulement. Les témoignages et les notes en étoiles **n’entrent que lorsqu’il y en aura de vrais et d’autorisés** — en attendant, on n’en invente pas.',
  garTitle: 'Sans surprises',
  guarantees: [
    { title: 'Remboursement total sous 7 jours', body: 'Sur les **pass uniques**, 7 jours de remboursement intégral. Sans questions en petits caractères.' },
    { title: 'Construit sur les sources officielles', body: 'Le contenu naît des **manuels officiels et des guides des organismes** — écrit par la maison et vérifié avant d’arriver à l’élève.' },
    { title: 'Voyez avant d’acheter', body: 'La **démo est ouverte** : vous jouez d’abord, vous décidez après.' },
    { title: 'C’est une personne qui répond', body: 'Un soutien de gens de hangar, pas de robot : celui qui a construit le cours lit les messages.' },
    { title: 'Paiement sécurisé', body: 'Paiement protégé, **accès immédiat** après le paiement.' },
    { title: 'Corrections incluses', body: 'Les corrections et améliorations des fiches et des questions sont **incluses tant que votre pass est actif**.' },
  ],
  creatorTitle: 'Fait par quelqu’un qui est passé par là',
  creatorCardTitle: 'Un mécanicien licencié, pas une maison d’édition',
  creatorP1:
    'Hangar 101 a été construit par un **mécanicien d’aéronefs licencié (AME M2)** qui a étudié avec **les mêmes manuels** que ceux qui sont devant vous — et qui sait ce que c’est d’ouvrir un manuel de milliers de pages après un quart au hangar.',
  creatorP2: 'C’est pour cela que le cours est ainsi : **fiches courtes, pièges signalés et questions qui expliquent**. C’est le matériau qu’il aurait voulu avoir.',
  trapTag: 'PIÈGE D’EXAMEN — EN DIRECT',
  trapTitle: '« Le condensateur du magnéto est ce qui crée l’étincelle. »',
  trapBody:
    'Ça a l’air juste. C’est **faux** — et ça tombe à l’examen. Ce qui crée la haute tension, c’est l’**effondrement du champ magnétique** dans la bobine quand les vis platinées s’ouvrent.',
  trapFix:
    '**Le rôle du condensateur :** absorber le courant à l’instant de l’ouverture, pour éviter l’arc sur les vis platinées et faire s’effondrer le champ rapidement. Dans les fiches, chaque piège de ce genre est signalé — avant qu’il ne vous coûte des points.',
  inclTitle: 'Dans chaque matière, toujours le même dessin',
  inclusions: [
    { title: 'Fiche dessinée', sub: 'un sujet par page, en petits pas' },
    { title: 'Cas réel', sub: 'le sujet ancré dans un événement vrai' },
    { title: 'Piège signalé', sub: 'l’erreur classique marquée avant l’examen' },
    { title: 'Questions de fixation', sub: 'pour fermer la fiche avant d’avancer' },
    { title: 'Révision qui revient (SRS)', sub: 'ce que vous avez manqué réapparaît jusqu’à être maîtrisé' },
    { title: 'Pratique reliée à la fiche', sub: 'la banque entraîne exactement ce que la fiche a enseigné' },
    { title: 'Examen blanc au format officiel', sub: 'chronométré, avec la note de passage de l’organisme' },
  ],
  forYouTitle: 'C’est pour vous ?',
  pains: [
    {
      title: '« Le manuel est énorme et je ne sais pas par où commencer. »',
      body: 'Vous commencez par la **première fiche**. Chaque sujet vient découpé en petits pas, dans l’ordre de l’examen — vous n’affrontez jamais le manuel entier d’un coup.',
    },
    {
      title: '« Je travaille au hangar toute la journée et j’étudie le soir. »',
      body: 'Des fiches courtes et de la pratique sur le **téléphone**, avec la progression gardée dans le compte : vingt minutes comptent, et demain vous reprenez où vous vous étiez arrêté.',
    },
    {
      title: '« Je perds des points sur les questions pièges. »',
      body: 'Les pièges classiques viennent **signalés dans les fiches** et les questions expliquent pourquoi la réponse tentante est fausse.',
    },
    {
      title: '« L’examen n’est pas dans ma langue. »',
      body: 'Anglais, français, portugais et espagnol.',
    },
  ],
  notYetTitle: 'Pas encore le moment ?',
  notYetLead: 'Emportez quand même du matériau utile — sans engagement.',
  hbTitle: 'Handbook Part-66 — gratuit',
  hbBody: 'Le manuel de référence de l’EASA Part-66 en PDF, **gratuit**, en échange de votre nom et de votre courriel. Sans spam : c’est le livre, et la maison se présente une fois.',
  hbBtn: 'Recevoir le handbook',
  faaFree: '**Et les manuels de la FAA ?** Ils sont dans le **domaine public** : en téléchargement direct, sans formulaire ni courriel — ils appartiennent à tous.',
  faaFreeLink: 'Voir les manuels à la FAA',
  faqTitle: 'Questions fréquentes',
  faq: [
    {
      q: 'Quel pass me faut-il ?',
      a: 'Celui de **la licence que vous allez passer** — et vous pouvez acheter **cette licence seulement** (par exemple, seulement la Licence E de Transports Canada). Chaque pass ouvre uniquement la zone de sa licence, avec cours, banque et examens blancs. Si vous passez plusieurs licences de la même maison, le **pack de la maison** revient mieux.',
    },
    {
      q: 'La démo est-elle vraiment gratuite ?',
      a: 'Oui — et elle ne demande ni compte ni carte. La démo de **Human Factors One** est ouverte pour jouer avant de décider ; tout le cours s’ouvre avec un pass.',
    },
    { q: 'En quelles langues ?', a: 'Anglais, français, portugais et espagnol.' },
    {
      q: 'Comment j’accède après avoir payé ?',
      a: 'L’accès est **immédiat** : le paiement se confirme et la zone de votre licence s’ouvre dans votre compte, au téléphone et à l’ordinateur.',
    },
    {
      q: 'Mensuel ou unique ?',
      a: 'Les deux existent pour tout. L’**unique** se paie une fois pour **12 mois d’accès** (6 mois pour le FAM) — ce n’est pas à vie. Le **mensuel** court tant qu’il est actif ; vous annulez quand vous voulez et l’accès reste jusqu’à la fin de la période déjà payée.',
    },
    {
      q: 'Et si j’abandonne ?',
      a: 'Sur les pass uniques, vous avez **7 jours de remboursement total**. Sur les mensuels, le remboursement court jusqu’à la fin de la période déjà payée. Sans petits caractères.',
    },
  ],
  langQ: 'Pourquoi les cours et les questions sont-ils en anglais ?',
  langA: 'Parce que l’**examen est en anglais**. Vous vous entraînez avec la **formulation réelle de l’épreuve** : le jour de l’examen, aucune question ne vous prend au dépourvu. L’interface parle votre langue : vous naviguez en français, pendant que le contenu vous prépare au véritable examen. (Au Canada, l’examen de Transports Canada est bilingue : anglais et français.) Et notre recommandation : quand vous vous sentez prêt, basculez aussi l’interface dans la langue de l’examen — cette **immersion** quotidienne dans l’environnement de l’épreuve renforce votre préparation. (Les cours ANAC sont en portugais, parce que l’examen de l’ANAC est en portugais.)',
  finalTitle: 'Entrez prêt.',
  finalSub: 'Pass dès **{price}** · accès immédiat',
  finalBtn: 'Choisir ma maison',
};

const NL: Record<Lang, Dict> = { pt: PT, en: EN, es: ES, fr: FR };

/* ------------------------------------------------------------------ */

function PriceRow({
  name,
  one,
  mo,
  lang,
  orMonth,
  href,
}: {
  name: string;
  one: number;
  mo: number;
  lang: Lang;
  orMonth: string;
  href?: string;
}) {
  const inner = (
    <>
      <span className="font-bold text-[#122540]">{name}</span>
      <span className="text-right font-extrabold whitespace-nowrap text-[#122540]">
        {fmtPrice(one, lang)}
        <small className="block text-[12px] font-semibold text-[#51637c]">
          {fill(orMonth, { price: fmtPrice(mo, lang) })}
        </small>
      </span>
    </>
  );
  const cls = 'flex items-baseline justify-between gap-3 border-b border-dashed border-[#e3ddcb] py-2 text-[15px] last:border-b-0';
  return href ? (
    <Link href={href} className={`${cls} transition hover:text-[#b45309]`}>{inner}</Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

function BundleRow({
  tag,
  name,
  one,
  mo,
  lang,
  orMonth,
}: {
  tag: string;
  name: string;
  one: number;
  mo: number;
  lang: Lang;
  orMonth: string;
}) {
  return (
    <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[#f59e0b]/50 bg-[#f59e0b]/10 px-3.5 py-2.5 text-sm">
      <span>
        <span className="mb-0.5 inline-block rounded-full bg-[#f59e0b] px-2 py-0.5 text-[10.5px] font-black tracking-wide text-[#1a1200]">
          {tag}
        </span>
        <span className="block font-bold leading-snug text-[#122540]">{name}</span>
      </span>
      <span className="text-right font-black whitespace-nowrap text-[#122540]">
        {fmtPrice(one, lang)}
        <small className="block text-[12px] font-semibold text-[#51637c]">
          {fill(orMonth, { price: fmtPrice(mo, lang) })}
        </small>
      </span>
    </div>
  );
}

/**
 * O mascote da casa (o suricata mecânico) no cartão emoldurado da
 * hero original — restaurado a 22/dez/2026 por instrução do dono
 * ("Ou volta o mascote da casa ou usa o espaço todo da tela, ficou
 * recuado para a esquerda..."): a coluna de conteúdo da hero é
 * estreita (820px) e deixava um vazio navy à direita; o mascote
 * volta a ocupar esse espaço no desktop e entra no fluxo, sob a
 * ação, no mobile. Asset: /mascot-hero.webp (variante 880px do
 * /mascot.webp da marca).
 */
function MascotCard({ alt, priority = false }: { alt: string; priority?: boolean }) {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-[28px] border border-white/15 bg-white/5 shadow-2xl">
        <Image
          src="/mascot-hero.webp"
          alt={alt}
          width={880}
          height={880}
          className="h-auto w-full object-cover"
          priority={priority}
        />
      </div>
      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#f59e0b] px-4 py-1.5 text-xs font-bold text-[#111827] shadow-lg">
        HANGAR 101
      </div>
    </div>
  );
}

export default function HomePage({
  sheetStats,
}: {
  /** Contagens das Study Sheets computadas no servidor (app/page.tsx). */
  sheetStats?: { sheets: number; fixation: number };
}) {
  const { lang, t } = useLang();
  const d = NL[lang];
  const [house, setHouse] = useState<HouseId>('ame');

  // Números honestos COMPUTADOS dos registos (nunca digitados):
  // total único = exames (únicos por família) + FAM + Training.
  const licenceFamilies = FAMILIES.filter((f) => f.status === 'live' && f.id !== 'fam');
  const examQuestions = licenceFamilies.reduce((s, f) => s + familyUniqueQuestions(f), 0);
  const famQuestions = famFamiliarizationQuestions();
  const trainingCourses = FAM_COURSES.filter((c) => c.category === 'training');
  const trainingQuestions = trainingCourses.reduce((s, c) => s + c.questionCount, 0);
  const totalUniqueQuestions = examQuestions + famQuestions + trainingQuestions;
  const fmtNum = (n: number) =>
    new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA').format(n);
  const fp = (v: number) => fmtPrice(v, lang);

  const ameSum =
    PR.ameLicence.one * 3 + PR.ameSmall.one * 2;
  const hd = d.houses[house];

  const houseCards: {
    id: HouseId;
    name: string;
    rows: { name: string; one: number; mo: number }[];
    bundleName: string;
    bundle: { one: number; mo: number };
    note?: string;
  }[] = [
    {
      id: 'ame',
      name: 'AME',
      rows: [
        { name: 'Licence M', ...PR.ameLicence },
        { name: 'Licence E', ...PR.ameLicence },
        { name: 'Licence S', ...PR.ameLicence },
        { name: 'REGS', ...PR.ameSmall },
        { name: d.balloons, ...PR.ameSmall },
      ],
      bundleName: d.ameBundleName,
      bundle: PR.ameBundle,
    },
    {
      id: 'faa',
      name: 'FAA',
      rows: [
        { name: 'General', ...PR.faaExam },
        { name: 'Airframe', ...PR.faaExam },
        { name: 'Powerplant', ...PR.faaExam },
      ],
      bundleName: d.faaBundleName,
      bundle: PR.faaBundle,
    },
    {
      id: 'anac',
      name: 'ANAC',
      rows: [
        { name: 'Básico', ...PR.anacModule },
        { name: 'Célula', ...PR.anacModule },
        { name: 'Motopropulsor (GMP)', ...PR.anacModule },
        { name: 'Aviônicos', ...PR.anacModule },
      ],
      bundleName: d.anacBundleName,
      bundle: PR.anacBundle,
      note: d.anacNote,
    },
    {
      id: 'easa',
      name: 'EASA',
      rows: ['A', 'B1', 'B2', 'B3'].map((tr) => ({
        name: `${d.track} ${tr}`,
        ...PR.easaTrack,
      })),
      bundleName: d.easaBundleName,
      bundle: PR.easaBundle,
      note: d.easaNote,
    },
  ];

  return (
    <div className="min-h-screen bg-[#fffdf7]">
      <SiteHeader />

      {/* ============ 1. HERO — ação única: a demo ============ */}
      <header className="bg-[#0b1e3a] text-[#eaf1fb]">
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-10 md:pt-16 lg:grid lg:grid-cols-[minmax(0,820px)_minmax(0,1fr)] lg:items-center lg:gap-12">
          <div className="max-w-[820px]">
            <h1 className="font-display text-[40px] font-black leading-[1.05] tracking-tight text-white md:text-[64px]">
              A house for aircraft <span className="text-[#f59e0b]">mechanics.</span>
            </h1>
            <p className="mt-5 max-w-[58ch] text-[17px] leading-relaxed text-[#a9bedd] [&_strong]:text-[#eaf1fb]">
              {rich(d.heroPara)}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
              {d.micro.map((m) => (
                <span key={m} className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[#f59e0b]" strokeWidth={3.5} /> {m}
                </span>
              ))}
            </div>

            {/* Seletor de casas */}
            <div className="mt-9">
              <p className="text-[16px] font-bold text-white">
                {d.housesLabel}{' '}
                <span className="font-medium text-[#a9bedd]">{d.housesLabelSub}</span>
              </p>
              <div className="mt-3 grid max-w-[640px] grid-cols-2 gap-2.5 sm:grid-cols-4">
                {(Object.keys(d.houses) as HouseId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setHouse(id)}
                    aria-pressed={house === id}
                    className={`rounded-[14px] border-[1.5px] px-3 py-3 text-left transition ${
                      house === id
                        ? 'border-[#f59e0b] bg-[#f59e0b]/10'
                        : 'border-white/20 bg-white/5 hover:border-[#f59e0b]/60'
                    }`}
                  >
                    <span className={`font-display block text-[22px] font-bold leading-none tracking-wide ${house === id ? 'text-[#f59e0b]' : 'text-white'}`}>
                      {id.toUpperCase()}
                    </span>
                    <span className="mt-1.5 block text-[11.5px] leading-snug text-[#a9bedd]">
                      {d.houseSub[id]}
                    </span>
                  </button>
                ))}
              </div>
              <div className="mt-3 max-w-[640px] rounded-[14px] border border-white/15 bg-[#061228]/60 px-4 py-4 text-[15px] leading-relaxed text-[#a9bedd]">
                <strong className="text-white">{hd.title}</strong>
                <br />
                <span className="[&_strong]:text-[#eaf1fb]">{rich(hd.body)}</span>
                {hd.honest ? (
                  <span className="mt-1.5 block text-[14px] text-[#ffd88a]">{hd.honest}</span>
                ) : null}
                <br />
                <a
                  href="#precos"
                  className="mt-1 inline-flex min-h-[2.75rem] items-center gap-2 rounded-[11px] border-[1.5px] border-[#f59e0b] px-4 py-2 font-display text-[15px] font-extrabold text-[#f59e0b] transition hover:bg-[#f59e0b]/15"
                >
                  {d.openHouse} <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* A única ação da hero */}
            <div className="mt-9">
              <a
                href="#demo"
                data-funnel-shelf="hero"
                data-funnel-target="demo"
                className="inline-flex min-h-[3.6rem] items-center gap-2.5 rounded-[14px] bg-[#f59e0b] px-7 py-4 font-display text-[18px] font-black text-[#1a1200] shadow-[0_10px_28px_rgba(245,158,11,0.30)] transition hover:bg-[#ffb52e]"
              >
                <span aria-hidden className="inline-block h-0 w-0 border-y-[6px] border-l-[10px] border-y-transparent border-l-[#1a1200]" />
                {d.ctaDemo}
              </a>
              <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-[#a9bedd] [&_strong]:text-white">
                {rich(d.ctaNote)}
              </p>
            </div>

            {/* Mascote da casa — mobile/tablet: no fluxo, sob a ação */}
            <div className="mx-auto mt-12 w-full max-w-sm lg:hidden">
              <MascotCard alt={t('hmMascotAlt')} />
            </div>
          </div>

          {/* Mascote da casa — desktop: a coluna direita da hero */}
          <div className="hidden lg:block">
            <MascotCard alt={t('hmMascotAlt')} priority />
          </div>
        </div>
      </header>

      {/* ============ 2. FAIXA DE NÚMEROS — uma vez ============ */}
      <div className="bg-[#0b1e3a] text-[#eaf1fb]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-6 px-4 py-7 sm:grid-cols-3 lg:grid-cols-6">
          {[
            [fmtNum(totalUniqueQuestions), d.numCaps[0]],
            [fmtNum(sheetStats?.sheets ?? 79), d.numCaps[1]],
            [fmtNum(sheetStats?.fixation ?? 474), d.numCaps[2]],
            ['4', d.numCaps[3]],
            ['53', d.numCaps[4]],
            ['3', d.numCaps[5]],
          ].map(([num, cap]) => (
            <div key={cap}>
              <div className="font-display text-[30px] font-black leading-none text-white">{num}</div>
              <p className="mt-1.5 text-[13px] leading-snug text-[#a9bedd]">{cap}</p>
            </div>
          ))}
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4">
        {/* ============ 3. DENTRO DO CURSO — a vitrine de prints ============ */}
        <section id="curso" className="scroll-mt-24 pt-14" aria-labelledby="fanTitle">
          <h2 id="fanTitle" className="font-display text-[28px] font-extrabold tracking-tight text-[#0b1e3a] md:text-[34px]">
            {d.fanTitle}
          </h2>
          <p className="mt-2 max-w-[64ch] leading-relaxed text-[#51637c]">{rich(d.fanLead)}</p>
          <PagePrints />
        </section>

        {/* ============ 4. O PROBLEMA — Sem/Com ============ */}
        <section id="problema" className="scroll-mt-24 pt-14" aria-labelledby="probTitle">
          <h2 id="probTitle" className="font-display text-[28px] font-extrabold tracking-tight text-[#0b1e3a] md:text-[34px]">
            {d.probTitle}
          </h2>
          <p className="mt-2 max-w-[64ch] leading-relaxed text-[#51637c]">{d.probLead}</p>
          <div className="mt-6 overflow-hidden rounded-[18px] border border-[#e3ddcb] bg-white">
            <div className="hidden grid-cols-2 bg-[#0b1e3a] font-display text-[16px] font-extrabold text-white md:grid">
              <div className="px-5 py-3.5">{d.vsWithout}</div>
              <div className="px-5 py-3.5 text-[#f59e0b]">{d.vsWith}</div>
            </div>
            {d.vsRows.map((row, i) => (
              <div key={i} className={`grid md:grid-cols-2 ${i > 0 ? 'border-t border-[#e3ddcb]' : ''}`}>
                <div className="px-5 py-4 text-[15.5px] leading-relaxed text-[#51637c]">
                  <span className="mb-1 block font-display text-[12px] font-extrabold uppercase tracking-wider text-[#b3261e] md:hidden">
                    {d.vsWithout}
                  </span>
                  {row.without}
                </div>
                <div className="bg-[#f59e0b]/[0.07] px-5 py-4 text-[15.5px] leading-relaxed text-[#51637c] max-md:border-t max-md:border-dashed max-md:border-[#e3ddcb] md:border-l md:border-[#e3ddcb]">
                  <span className="mb-1 block font-display text-[12px] font-extrabold uppercase tracking-wider text-[#b45309] md:hidden">
                    {d.vsWith}
                  </span>
                  <span className="[&_strong]:text-[#122540]">{rich(row.with)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ============ 5. NÃO É UM PDF. É UM CURSO. ============ */}
        <section className="pt-14" aria-labelledby="pdfTitle">
          <h2 id="pdfTitle" className="font-display text-[28px] font-extrabold tracking-tight text-[#0b1e3a] md:text-[34px]">
            {d.pdfTitle}
          </h2>
          <p className="mt-2 max-w-[64ch] leading-relaxed text-[#51637c]">{d.pdfLead}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {d.benefits.map((b) => (
              <div key={b.title} className="rounded-[18px] border border-[#e3ddcb] bg-white p-6">
                <h3 className="font-display text-[19px] font-bold text-[#122540]">{b.title}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-[#51637c] [&_strong]:text-[#122540]">{rich(b.body)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ============ 6. DEMO JOGÁVEL ============ */}
        <section id="demo" className="scroll-mt-24 pt-14" aria-labelledby="demoTitle">
          <h2 id="demoTitle" className="font-display text-[28px] font-extrabold tracking-tight text-[#0b1e3a] md:text-[34px]">
            {d.demoTitle}
          </h2>
          <p className="mt-2 max-w-[64ch] leading-relaxed text-[#51637c]">{d.demoLead}</p>
          <div className="mt-6">
            <HeroDemo />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-4 rounded-[18px] bg-[#0b1e3a] px-6 py-5 text-[#eaf1fb]">
            <div className="min-w-0 flex-1">
              <div className="font-display text-[19px] font-extrabold text-white">{d.hfTitle}</div>
              <p className="mt-1 text-[15px] leading-relaxed text-[#a9bedd]">{d.hfText}</p>
            </div>
            <Link
              href="/demo/human-factors-one"
              data-funnel-shelf="demo"
              data-funnel-target="hf1-demo"
              className="inline-flex min-h-[3rem] items-center gap-2 rounded-[12px] bg-white px-5 py-3 font-display text-[15.5px] font-black text-[#0b1e3a] transition hover:bg-[#ffe9bd]"
            >
              {d.hfBtn} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* ============ 7. PREÇOS — tabela final ============ */}
        <section id="precos" className="scroll-mt-24 pt-14" aria-labelledby="precosTitle">
          <h2 id="precosTitle" className="font-display text-[28px] font-extrabold tracking-tight text-[#0b1e3a] md:text-[34px]">
            {d.priceTitle}
          </h2>
          <p className="mt-2 max-w-[70ch] leading-relaxed text-[#51637c] [&_strong]:text-[#122540]">{rich(d.priceLead)}</p>
          <p className="mt-2 max-w-[70ch] text-[15px] leading-relaxed text-[#51637c] [&_strong]:text-[#122540]">{rich(d.pricePeriod)}</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {houseCards.map((card) => (
              <article key={card.id} className="flex flex-col rounded-[18px] border-[1.5px] border-[#e3ddcb] bg-white p-5">
                <div className="font-display text-[26px] font-bold tracking-wide text-[#0b1e3a]">{card.name}</div>
                <p className="mt-0.5 text-[13.5px] text-[#51637c]">{d.cardSub[card.id]}</p>
                <div className="mt-2">
                  {card.rows.map((r) => (
                    <PriceRow key={r.name} name={r.name} one={r.one} mo={r.mo} lang={lang} orMonth={d.orMonth} />
                  ))}
                </div>
                {card.note ? <p className="mt-2.5 text-[13px] leading-relaxed text-[#51637c]">{card.note}</p> : null}
                <BundleRow tag={d.bestValue} name={card.bundleName} one={card.bundle.one} mo={card.bundle.mo} lang={lang} orMonth={d.orMonth} />
                <div className="flex-1" />
                <Link
                  href={`${ROUTES.pricing}#${card.id}`}
                  data-funnel-shelf="pricing"
                  data-funnel-target={card.id}
                  className="mt-4 flex min-h-[3rem] items-center justify-center rounded-[11px] border-[1.5px] border-[#0b1e3a] px-4 py-2.5 text-center font-display text-[15px] font-extrabold text-[#0b1e3a] transition hover:bg-[#f59e0b]/15"
                >
                  {d.openCard[card.id]}
                </Link>
              </article>
            ))}
          </div>

          {/* Destaque AME */}
          <div className="mt-4 flex flex-wrap items-center gap-5 rounded-[18px] border-2 border-[#f59e0b] bg-[#0b1e3a] px-6 py-6 text-[#eaf1fb]">
            <span className="rounded-full bg-[#f59e0b] px-3 py-1 font-display text-[12px] font-black tracking-wide text-[#1a1200]">
              {d.bestValue}
            </span>
            <div className="min-w-[240px] flex-1">
              <h3 className="font-display text-[22px] font-extrabold text-white">{d.allTitle}</h3>
              <p className="mt-1 max-w-[52ch] text-[15px] leading-relaxed text-[#a9bedd]">
                {fill(d.allBody, { sum: fp(ameSum) })}
              </p>
            </div>
            <div className="text-right">
              <div className="font-display text-[32px] font-black leading-none text-white">{fp(PR.ameBundle.one)}</div>
              <small className="mt-1 block text-[13px] text-[#a9bedd]">
                {fill(d.allPriceNote, { price: fp(PR.ameBundle.mo) })}
              </small>
            </div>
          </div>

          {/* O resto da casa: Skills · Training · FAM · Logbook */}
          <h3 className="mt-10 font-display text-[22px] font-extrabold tracking-tight text-[#0b1e3a]">{d.restTitle}</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <article className="rounded-[18px] border-[1.5px] border-[#e3ddcb] bg-white p-5">
              <div className="font-display text-[19px] font-bold text-[#122540]">{d.skillsTitle}</div>
              <div className="mt-2">
                <PriceRow name="English for Mechanics" {...PR.skill} lang={lang} orMonth={d.orMonth} href="/english-for-mechanics" />
                <PriceRow name="Math for Mechanics" {...PR.skill} lang={lang} orMonth={d.orMonth} href="/math-for-mechanics" />
                <PriceRow name="Metrology for Mechanics" {...PR.skill} lang={lang} orMonth={d.orMonth} href="/metrology-for-mechanics" />
              </div>
              <p className="mt-3 text-[13.5px] leading-relaxed text-[#51637c]">
                {fill(d.skillsCombos, { a: fp(COMBOS.mEnglish), b: fp(COMBOS.mMath), c: fp(COMBOS.mBoth) })}
              </p>
            </article>

            <article className="rounded-[18px] border-[1.5px] border-[#e3ddcb] bg-white p-5">
              <div className="font-display text-[19px] font-bold text-[#122540]">{d.trainingTitle}</div>
              <div className="mt-2">
                <PriceRow name="Dangerous Goods One" {...PR.training} lang={lang} orMonth={d.orMonth} />
                <PriceRow name="Chemical Safety One" {...PR.training} lang={lang} orMonth={d.orMonth} />
                <PriceRow name="Aircraft Inspection One" {...PR.trainingInsp} lang={lang} orMonth={d.orMonth} />
                <PriceRow name="Fuel Tank Safety One" {...PR.training} lang={lang} orMonth={d.orMonth} />
                <PriceRow name="EWIS One" {...PR.training} lang={lang} orMonth={d.orMonth} />
                <PriceRow name="Winter Operations One" {...PR.training} lang={lang} orMonth={d.orMonth} />
              </div>
              <BundleRow tag={d.bestValue} name={d.trainingBundleName} one={PR.trainingBundle.one} mo={PR.trainingBundle.mo} lang={lang} orMonth={d.orMonth} />
              <p className="mt-3 text-[13.5px] leading-relaxed text-[#51637c] [&_strong]:text-[#122540]">{rich(d.trainingNote)}</p>
              <Link href="/app/training" className="mt-3 inline-flex items-center gap-1.5 font-display text-[15px] font-extrabold text-[#b45309]">
                {d.trainingCta} <ArrowRight className="h-4 w-4" />
              </Link>
            </article>

            <article className="rounded-[18px] border-[1.5px] border-[#e3ddcb] bg-white p-5">
              <div className="font-display text-[19px] font-bold text-[#122540]">{d.famTitle}</div>
              <p className="mt-2 text-[15px] leading-relaxed text-[#51637c] [&_strong]:text-[#122540]">
                {rich(fill(d.famBody, { one: fp(PR.fam.one), mo: fp(PR.fam.mo) }))}
              </p>
              <p className="mt-3 font-mono text-[13.5px] font-semibold text-[#0b1e3a]">
                A220 · A320 · A330 · A350 · ATR 72 · B727 · B737 · B767
              </p>
              <Link
                href={`${ROUTES.pricing}#fam`}
                data-funnel-shelf="pricing"
                data-funnel-target="fam"
                className="mt-3 inline-flex items-center gap-1.5 font-display text-[15px] font-extrabold text-[#b45309]"
              >
                {d.famCta} <ArrowRight className="h-4 w-4" />
              </Link>
            </article>

            <article className="rounded-[18px] border-[1.5px] border-[#e3ddcb] bg-white p-5">
              <div className="font-display text-[19px] font-bold text-[#122540]">{d.logTitle}</div>
              <p className="mt-2 text-[15px] leading-relaxed text-[#51637c] [&_strong]:text-[#122540]">
                {rich(fill(d.logBody, { one: fp(PR.logbook.one), mo: fp(PR.logbook.mo) }))}
              </p>
              <Link
                href={ROUTES.pricing}
                data-funnel-shelf="pricing"
                data-funnel-target="logbook"
                className="mt-3 inline-flex items-center gap-1.5 font-display text-[15px] font-extrabold text-[#b45309]"
              >
                {d.logCta} <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          </div>
        </section>

        {/* ============ 8. FAIXA DE FACTOS ============ */}
        <section className="pt-14" aria-labelledby="factsTitle">
          <h2 id="factsTitle" className="font-display text-[28px] font-extrabold tracking-tight text-[#0b1e3a] md:text-[34px]">
            {d.factsTitle}
          </h2>
          <div className="mt-5 rounded-[18px] border border-[#e3ddcb] bg-[#f59e0b]/[0.08] px-6 py-6">
            <p className="font-display text-[22px] font-extrabold leading-snug text-[#122540] md:text-[26px] [&_strong]:text-[#b45309]">
              {rich(d.factsLine)}
            </p>
            <p className="mt-2.5 max-w-[68ch] text-[15px] leading-relaxed text-[#51637c]">{rich(d.factsNote)}</p>
          </div>
        </section>

        {/* ============ 9. SEM SURPRESAS ============ */}
        <section className="pt-14" aria-labelledby="garTitle">
          <h2 id="garTitle" className="font-display text-[28px] font-extrabold tracking-tight text-[#0b1e3a] md:text-[34px]">
            {d.garTitle}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {d.guarantees.map((g) => (
              <div key={g.title} className="rounded-[18px] border border-[#e3ddcb] bg-white p-5">
                <h3 className="font-display text-[17px] font-bold text-[#122540]">{g.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#51637c] [&_strong]:text-[#122540]">{rich(g.body)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ============ 10. CRIADOR + ARMADILHA ============ */}
        <section className="pt-14" aria-labelledby="creatorTitle">
          <h2 id="creatorTitle" className="font-display text-[28px] font-extrabold tracking-tight text-[#0b1e3a] md:text-[34px]">
            {d.creatorTitle}
          </h2>
          <div className="mt-6 grid items-stretch gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[18px] border border-[#e3ddcb] bg-white p-6">
              <h3 className="font-display text-[21px] font-bold text-[#122540]">{d.creatorCardTitle}</h3>
              <p className="mt-3 leading-relaxed text-[#51637c] [&_strong]:text-[#122540]">{rich(d.creatorP1)}</p>
              <p className="mt-3 leading-relaxed text-[#51637c] [&_strong]:text-[#122540]">{rich(d.creatorP2)}</p>
            </div>
            <div className="rounded-[18px] border-t-[6px] border-t-[#b3261e] bg-[#0b1e3a] p-6 text-[#eaf1fb]">
              <p className="font-display text-[13px] font-black tracking-wider text-[#ff9d94]">{d.trapTag}</p>
              <h3 className="mt-2 font-display text-[20px] font-bold leading-snug text-white">{d.trapTitle}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#a9bedd] [&_strong]:text-white">{rich(d.trapBody)}</p>
              <p className="mt-3.5 rounded-[10px] border border-[#f59e0b]/45 bg-[#f59e0b]/[0.13] px-3.5 py-3 text-[14.5px] leading-relaxed text-[#eaf1fb] [&_strong]:text-white">
                {rich(d.trapFix)}
              </p>
            </div>
          </div>
        </section>

        {/* ============ 11. INCLUSÕES ============ */}
        <section className="pt-14" aria-labelledby="inclTitle">
          <h2 id="inclTitle" className="font-display text-[28px] font-extrabold tracking-tight text-[#0b1e3a] md:text-[34px]">
            {d.inclTitle}
          </h2>
          <ul className="mt-6 grid gap-x-8 rounded-[18px] border border-[#e3ddcb] bg-white px-6 py-2 md:grid-cols-2">
            {d.inclusions.map((inc) => (
              <li key={inc.title} className="relative border-b border-dashed border-[#e3ddcb] py-3 pl-7 text-[16px] last:border-b-0 md:[&:nth-last-child(2)]:border-b-0">
                <Check className="absolute left-0 top-3.5 h-5 w-5 text-[#177245]" strokeWidth={3} />
                <strong className="block font-bold text-[#122540]">{inc.title}</strong>
                <span className="text-[14.5px] text-[#51637c]">{inc.sub}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ============ 12. ISTO É PARA TI? ============ */}
        <section className="pt-14" aria-labelledby="forYouTitle">
          <h2 id="forYouTitle" className="font-display text-[28px] font-extrabold tracking-tight text-[#0b1e3a] md:text-[34px]">
            {d.forYouTitle}
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {d.pains.map((p) => (
              <div key={p.title} className="rounded-[18px] border border-[#e3ddcb] bg-white p-6">
                <h3 className="font-display text-[18px] font-bold leading-snug text-[#122540]">{p.title}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-[#51637c] [&_strong]:text-[#122540]">{rich(p.body)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ============ 13. AINDA NÃO É A HORA? ============ */}
        <section className="pt-14" aria-labelledby="notYetTitle">
          <h2 id="notYetTitle" className="font-display text-[28px] font-extrabold tracking-tight text-[#0b1e3a] md:text-[34px]">
            {d.notYetTitle}
          </h2>
          <p className="mt-2 max-w-[64ch] leading-relaxed text-[#51637c]">{d.notYetLead}</p>
          <div className="mt-6 grid items-center gap-6 rounded-[22px] bg-[#0b1e3a] px-6 py-7 text-[#eaf1fb] md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h3 className="font-display text-[22px] font-extrabold text-white">{d.hbTitle}</h3>
              <p className="mt-2 leading-relaxed text-[#a9bedd] [&_strong]:text-white">{rich(d.hbBody)}</p>
            </div>
            <div className="md:text-right">
              <Link
                href={ROUTES.handbook}
                data-funnel-shelf="notyet"
                data-funnel-target="handbook"
                className="inline-flex min-h-[3.3rem] items-center gap-2 rounded-[11px] bg-[#f59e0b] px-6 py-3.5 font-display text-[16px] font-black text-[#1a1200] transition hover:bg-[#ffb52e]"
              >
                {d.hbBtn} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <p className="mt-4 rounded-[18px] border border-dashed border-[#c77400] bg-white px-5 py-4 text-[15.5px] leading-relaxed text-[#51637c] [&_strong]:text-[#122540]">
            {rich(d.faaFree)}{' '}
            <a
              href="https://www.faa.gov/regulations_policies/handbooks_manuals/aviation"
              target="_blank"
              rel="noreferrer"
              className="font-bold text-[#b45309] underline"
            >
              {d.faaFreeLink}
            </a>
          </p>
        </section>

        {/* ============ 14. FAQ ============ */}
        <section id="faq" className="scroll-mt-24 pt-14" aria-labelledby="faqTitle">
          <h2 id="faqTitle" className="font-display text-[28px] font-extrabold tracking-tight text-[#0b1e3a] md:text-[34px]">
            {d.faqTitle}
          </h2>
          <div className="mt-6 grid gap-3">
            {d.faq.map((f) => (
              <details key={f.q} className="group rounded-[14px] border border-[#e3ddcb] bg-white px-5">
                <summary className="flex min-h-[3rem] cursor-pointer list-none items-center py-4 font-display text-[16.5px] font-extrabold text-[#122540] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="ml-auto pl-4 text-[22px] font-black text-[#c77400] group-open:hidden">+</span>
                  <span className="ml-auto hidden pl-4 text-[22px] font-black text-[#c77400] group-open:block">–</span>
                </summary>
                <p className="max-w-[66ch] pb-5 text-[15.5px] leading-relaxed text-[#51637c] [&_strong]:text-[#122540]">{rich(f.a)}</p>
              </details>
            ))}
          </div>
          <div className="mt-3 rounded-[14px] border border-[#e3ddcb] bg-[#f59e0b]/[0.08] px-5 py-5">
            <h3 className="font-display text-[16.5px] font-extrabold text-[#122540]">{d.langQ}</h3>
            <p className="mt-1.5 max-w-[66ch] text-[15.5px] leading-relaxed text-[#51637c] [&_strong]:text-[#122540]">{rich(d.langA)}</p>
          </div>
        </section>

        {/* ============ 15. CTA FINAL ============ */}
        <section className="mb-14 mt-14 rounded-[22px] bg-[#0b1e3a] px-6 py-12 text-center text-[#eaf1fb]">
          <h2 className="font-display text-[34px] font-black tracking-tight text-white md:text-[46px]">{d.finalTitle}</h2>
          <p className="mt-2.5 text-[17px] text-[#a9bedd] [&_strong]:text-white">
            {rich(fill(d.finalSub, { price: fp(MIN_ONE_TIME) }))}
          </p>
          <a
            href="#precos"
            data-funnel-shelf="final"
            data-funnel-target="pricing"
            className="mt-6 inline-flex min-h-[3.6rem] items-center gap-2.5 rounded-[14px] bg-[#f59e0b] px-7 py-4 font-display text-[18px] font-black text-[#1a1200] shadow-[0_10px_28px_rgba(245,158,11,0.30)] transition hover:bg-[#ffb52e]"
          >
            {d.finalBtn}
          </a>
          <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[15px] font-semibold">
            {d.micro.map((m) => (
              <span key={m} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#f59e0b]" strokeWidth={3.5} /> {m}
              </span>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
