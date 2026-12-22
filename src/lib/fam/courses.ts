// src/lib/fam/courses.ts
//
// FAM One — course registry (client-safe). Every course's metadata
// (titles, lesson lists, counts) lives in data/fam/<slug>/metadata.json
// and is safe to ship to the client.
//
// The question banks are NOT here: they are served by
// /api/fam/<slug>/questions, which checks session + entitlement on the
// server. Lesson texts for paid modules are likewise gated server-side
// by the lessons page.

import a220Meta from '../../../data/fam/a220/metadata.json';
import b767Meta from '../../../data/fam/b767/metadata.json';
import a320Meta from '../../../data/fam/a320/metadata.json';
import a330Meta from '../../../data/fam/a330/metadata.json';
import b727Meta from '../../../data/fam/b727/metadata.json';
import a350Meta from '../../../data/fam/a350/metadata.json';
import atr72Meta from '../../../data/fam/atr72/metadata.json';
import b737Meta from '../../../data/fam/b737/metadata.json';
import { isDemoFamProduct } from './foundingAccess';
import hf1Meta from '../../../data/fam/hf1/metadata.json';
import dgr1Meta from '../../../data/fam/dgr1/metadata.json';
import cs1Meta from '../../../data/fam/cs1/metadata.json';
import insp1Meta from '../../../data/fam/insp1/metadata.json';
import wops1Meta from '../../../data/fam/wops1/metadata.json';
import ewis1Meta from '../../../data/fam/ewis1/metadata.json';
import fts1Meta from '../../../data/fam/fts1/metadata.json';
import bal1Meta from '../../../data/fam/bal1/metadata.json';
import reg1Meta from '../../../data/fam/reg1/metadata.json';
import str1Meta from '../../../data/fam/str1/metadata.json';
import tcm1Meta from '../../../data/fam/tcm1/metadata.json';
import faag1Meta from '../../../data/fam/faag1/metadata.json';
import faaa1Meta from '../../../data/fam/faaa1/metadata.json';
import faap1Meta from '../../../data/fam/faap1/metadata.json';
import ancbas1Meta from '../../../data/fam/ancbas1/metadata.json';
import anccel1Meta from '../../../data/fam/anccel1/metadata.json';
import ancgmp1Meta from '../../../data/fam/ancgmp1/metadata.json';
import ancavi1Meta from '../../../data/fam/ancavi1/metadata.json';
import tce1Meta from '../../../data/fam/tce1/metadata.json';
import easaM10Meta from '../../../data/fam/easa-m10/metadata.json';
import easaM9Meta from '../../../data/fam/easa-m9/metadata.json';
import easaM7Meta from '../../../data/fam/easa-m7/metadata.json';
import easaM6Meta from '../../../data/fam/easa-m6/metadata.json';
import easaM11Meta from '../../../data/fam/easa-m11/metadata.json';
import easaM12Meta from '../../../data/fam/easa-m12/metadata.json';
import easaM13Meta from '../../../data/fam/easa-m13/metadata.json';
import easaM14Meta from '../../../data/fam/easa-m14/metadata.json';
import easaM15Meta from '../../../data/fam/easa-m15/metadata.json';
import easaM16Meta from '../../../data/fam/easa-m16/metadata.json';
import easaM17Meta from '../../../data/fam/easa-m17/metadata.json';
import easaM1Meta from '../../../data/fam/easa-m1/metadata.json';
import easaM2Meta from '../../../data/fam/easa-m2/metadata.json';
import easaM3Meta from '../../../data/fam/easa-m3/metadata.json';
import easaM4Meta from '../../../data/fam/easa-m4/metadata.json';
import easaM5Meta from '../../../data/fam/easa-m5/metadata.json';
import easaM8Meta from '../../../data/fam/easa-m8/metadata.json';

export type FamModuleMeta = {
  num: number;
  id: string; // "00"..
  slug: string; // "module-00"..
  title: string;
  /** Título do módulo por idioma, quando o metadata o traz (curso
   *  demo HF1 primeiro — Adenda 4 do QA, 21/dez/2026). Sem tradução,
   *  cai no título de origem (conteúdo do curso). */
  titleByLang?: Partial<Record<'pt' | 'es' | 'fr', string>>;
  lessons: string[];
  lessonCount: number;
  questionCount: number;
  free: boolean;
};

export type FamModule = FamModuleMeta;

export type FamCourse = {
  /** URL segment under /app/fam/ — "a220", "b767", ... */
  slug: string;
  /** Entitlement / checkout product key — "fam-a220", ... */
  product: string;
  /**
   * Multi-pass access (21/dez/2026, curso EASA M10): quando o metadata
   * traz `accessProducts`, o curso NÃO se vende pelo `product` (que é
   * uma chave lógica, sem preço nem checkout) — abre com o premium de
   * QUALQUER um dos produtos listados. É o caso do Módulo 10 EASA:
   * o mesmo módulo existe nas 4 trilhas e qualquer passe de trilha
   * (easa-a/b1/b2/b3, ou o bundle que os expande) inclui o curso.
   * Ausente = a régua de sempre (o próprio `product`).
   */
  accessProducts?: string[];
  line: string;
  aircraft: string;
  title: string;
  subtitle: string;
  price: string;
  foundingPrice: string;
  moduleCount: number;
  lessonCount: number;
  questionCount: number;
  /** Modules open to any logged-in account (public sample). */
  freeModules: number[];
  /**
   * Access model override from metadata ("founding-free" for Human
   * Factors One under Alternative F, owner decision 6 Dec 2026): the
   * course is free for registered accounts during the founding period
   * and is not purchasable. Absent for the regular paid courses.
   */
  accessModel?: string;
  /**
   * Presentation category (owner ruling, 6 Dec 2026): 'training'
   * courses are NOT aircraft familiarization — Human Factors One is a
   * training course in its own right and is presented under its own
   * "Training" label, distinct from the FAM One familiarization line.
   * The engine underneath is shared; only the presentation differs.
   * Absent in metadata = 'fam'.
   *
   * 'licence' (21/dez/2026, curso de Balões): um curso de LICENÇA
   * construído sobre o mesmo motor — vive DENTRO do espaço da sua
   * licença (AME — Balloons), o produto é a própria licença
   * ('balloons') e o passe da licença é quem abre o curso. Não é
   * listrado nem na casa FAM One nem na Continuing Training.
   */
  category: 'fam' | 'training' | 'licence';
  modules: FamModuleMeta[];
};

function toCourse(slug: string, meta: any): FamCourse {
  return {
    slug,
    product: meta.product as string,
    accessProducts: Array.isArray(meta.accessProducts)
      ? (meta.accessProducts as string[])
      : undefined,
    line: meta.line as string,
    aircraft: meta.aircraft as string,
    title: meta.title as string,
    subtitle: meta.subtitle as string,
    price: meta.price as string,
    foundingPrice: meta.foundingPrice as string,
    moduleCount: meta.moduleCount as number,
    lessonCount: meta.lessonCount as number,
    questionCount: meta.questionCount as number,
    freeModules: (meta.freeModules ?? [0, 1]) as number[],
    // Modelo de acesso (21/dez/2026): o curso demo deriva do produto
    // (DEMO_FAM_PRODUCTS); o antigo 'founding-free' dos metadata está
    // DESATIVADO — os 6 Training restantes fecharam e comportam-se
    // como cursos pagos (premium do próprio produto). Ver
    // src/lib/fam/foundingAccess.ts.
    accessModel: isDemoFamProduct(meta.product as string)
      ? 'demo'
      : (meta.accessModel as string | undefined) === 'founding-free'
        ? 'paid'
        : (meta.accessModel as string | undefined) ?? undefined,
    category:
      meta.category === 'training'
        ? 'training'
        : meta.category === 'licence'
          ? 'licence'
          : 'fam',
    // Selo "free" dos módulos (21/dez/2026, decisão do dono): os
    // módulos 0–1 grátis dos cursos pagos FECHARAM — o selo passa a
    // ser verdade só no curso demo (HF1), onde o curso inteiro é a
    // demo da casa. Os flags nos metadata.json ficam por histórico;
    // quem manda é esta derivação + isFamModuleFree no servidor.
    modules: (meta.modules as FamModuleMeta[]).map((m) => ({
      ...m,
      free: isDemoFamProduct(meta.product as string),
    })),
  };
}

export const FAM_COURSES: FamCourse[] = [
  toCourse('a220', a220Meta),
  toCourse('b767', b767Meta),
  toCourse('a320', a320Meta),
  toCourse('a330', a330Meta),
  toCourse('b727', b727Meta),
  toCourse('a350', a350Meta),
  // ATR 72 Familiarization — FULL production (12 Dec 2026, owner
  // approval of scope B): 14 modules, 75 lessons, 242 questions,
  // anchor variant ATR 72-202, Module 12 = 72-500 differences.
  // Source material shared by Douglas Oliveira; original writing with
  // mandatory public-source confrontation (see auditoria/
  // relatorio-fam-atr72-lote1.md and relatorio-fam-atr72-lote2.md).
  // Integrated on branch fam-atr72-production BEHIND the unpublished
  // state — the merge to main (publication) is the owner's final word.
  // Regular paid course: C$38.40 / founding C$28.20, modules 0–1 free.
  // K-17 Phase 2 fleet medals deferred by owner decision (12 Dec 2026):
  // NOT in COURSE_MEDAL_COURSES; the course closes with its capstone.
  toCourse('atr72', atr72Meta),
  // B737 Familiarization — FULL production (12 Dec 2026, owner
  // approval of scope B; queue moved ahead of EASA lot 2 by owner
  // decision 12 Dec 2026 ~19:05): 17 modules, 95 lessons, 293
  // questions, anchor variant 737NG (MAX out of v1), Module 16 =
  // Ramp & Transit capstone. Source material is an EAD course shared
  // by Rafael Rocha Rafofo; regime = topic reference + original
  // writing with mandatory public-source confrontation (see
  // auditoria/ relatorio-fam-b737-lote1.md and lote2.md).
  // Integrated on branch fam-b737-production BEHIND the unpublished
  // state — the merge to main (publication) is the owner's final word.
  // Regular paid course: C$38.40 / founding C$28.20, modules 0–1 free.
  // K-17 Phase 2 fleet medals deferred by owner decision (12 Dec 2026):
  // NOT in COURSE_MEDAL_COURSES; the course closes with its capstone.
  toCourse('b737', b737Meta),
  // Human Factors One — full production (6 Dec 2026, owner approval).
  // Alternative F access model: free for registered accounts during the
  // founding period (until 31 May 2027; joined accounts keep access).
  // NOT purchasable — no Stripe price mapping exists for 'fam-hf1'.
  // See src/lib/fam/foundingAccess.ts.
  toCourse('hf1', hf1Meta),
  // Dangerous Goods One — PILOT PAIR on the preview branch
  // `dgr-one-pilot-preview` (6 Dec 2026, owner approval of the K-18
  // design + commercial Alternative F). Modules 0 and 2 at full course
  // standard; Modules 1, 3–7 as honest skeletons. Same Alternative F
  // access model as hf1: free for registered accounts during the
  // founding period. NOT purchasable — no Stripe price mapping exists
  // for 'fam-dgr1'. See src/lib/fam/foundingAccess.ts. Production
  // merge waits for the owner's verdict on this pilot pair.
  toCourse('dgr1', dgr1Meta),
  // Chemical Safety One — FULL production (6 Dec 2026, K-19; owner
  // approval of the pilot pair + Alternative F). Third course of the
  // Training triad (HF1 · DGR · CS1). Same Alternative F access model
  // as hf1: free for registered accounts during the founding period.
  // NOT purchasable — no Stripe price mapping exists for 'fam-cs1'.
  // See src/lib/fam/foundingAccess.ts.
  toCourse('cs1', cs1Meta),
  // Aircraft Inspection One — FULL production (13 Dec 2026, owner
  // approval of Option B of the evaluation): the fourth Training
  // course, on the triad pattern (8 modules, 39 lessons, 117
  // questions + house Final Test of 40). Same Alternative F access
  // model as hf1: free for registered accounts during the founding
  // period. NOT purchasable — no Stripe price mapping exists for
  // 'fam-insp1'. See src/lib/fam/foundingAccess.ts. Production lives
  // on branch training-insp1-production; publication (merge) is the
  // owner's final word.
  toCourse('insp1', insp1Meta),
  // Fuel Tank Safety One — FULL production (16 Dec 2026, attack plan item 2,
  // owner approval): the next Training course, on the same pattern
  // (8 modules, 39 lessons, 117 questions + house Final Test of 40).
  // Same Alternative F access model: free for registered accounts
  // during the founding period. NOT purchasable — no Stripe price
  // mapping exists for 'fam-fts1'. See src/lib/fam/foundingAccess.ts.
  toCourse('fts1', fts1Meta),
  // EWIS One — FULL production (16 Dec 2026, attack plan item 2,
  // owner approval): the next Training course, on the same pattern
  // (8 modules, 39 lessons, 117 questions + house Final Test of 40).
  // Same Alternative F access model: free for registered accounts
  // during the founding period. NOT purchasable — no Stripe price
  // mapping exists for 'fam-ewis1'. See src/lib/fam/foundingAccess.ts.
  toCourse('ewis1', ewis1Meta),
  // Winter Operations One — FULL production (16 Dec 2026, attack plan item 2,
  // owner approval): the next Training course, on the same pattern
  // (8 modules, 39 lessons, 117 questions + house Final Test of 40).
  // Same Alternative F access model: free for registered accounts
  // during the founding period. NOT purchasable — no Stripe price
  // mapping exists for 'fam-wops1'. See src/lib/fam/foundingAccess.ts.
  toCourse('wops1', wops1Meta),
  // Balloons — The Balloon Course (21/dez/2026, ordem do dono "depois
  // disso façamos o curso do Balloons", no molde do Human Factors One):
  // o primeiro curso de LICENÇA sobre este motor (category 'licence').
  // Balloons (C$48.40 / C$11.20 mensal) tem o curso (accessProducts
  // ['balloons'], paridade tcm1/tce1/str1/reg1 — auditoria
  // 22/dez/2026). 15 módulos, 62 lições, 186 perguntas, espinha
  // FAA-H-8083-11B (Balloon Flying Handbook, 2024) lida na íntegra:
  // o curso cobre TODO o handbook e fecha com o módulo 14 do
  // enquadramento canadiano (CARs/TP 14038); o exame BREGS continua
  // a cobrar só o programa da TC (banco de 40 questões intocado).
  // Páginas desenhadas como o HF1 (bal1Designed).
  toCourse('bal1', bal1Meta),
  // Structures — The S Licence Course (21/dez/2026, ordem do dono
  // "Constrói o curso da licença S no mesmo molde"): o terceiro curso
  // de LICENÇA sobre este motor (category 'licence'). Produto = a
  // própria licença 's': quem tem o passe S (C$128.20 / C$11.20
  // mensal) tem o curso (accessProducts ['s'], paridade tcm1/tce1 —
  // auditoria 22/dez/2026). 14 módulos, 56 lições, 168 perguntas,
  // espinha no guia TC da habilitação S (TP 14038), no FAA Airframe
  // Handbook (FAA-H-8083-31B) e no AC 43.13: o Standard Practices da S
  // (SPS §§1–12) entra com o MESMO peso do Rating Structures (ST
  // §§13–20) — nenhum dos dois módulos fica órfão. O módulo 13
  // (22/dez/2026, auditoria de cobertura) fecha os subtópicos SPS
  // §4.5/§1.11/§1.8/§4.7/§12.5. O banco S (313
  // questões) NÃO é tocado — as perguntas do curso têm examCode
  // próprio (FAM-STR1). Páginas desenhadas como o HF1/Balões/REGS.
  // Licence M — The M Licence Course (tcm1, 22/dez/2026): o quarto
  // curso de LICENÇA sobre este motor (category 'licence'). Produto =
  // a própria licença 'm': quem tem o passe M tem o curso
  // (accessProducts ['m']) — não se vende avulso. 14 módulos,
  // 56 lições, 168 perguntas, espinha no guia TC da licença M
  // (TP 14038): SPM, AF — com a aerodinâmica básica em Airframe
  // (TP 14038 §11.0), NÃO em SPM — e PP. O banco M (exame TC) NÃO é
  // tocado — as perguntas do curso têm examCode próprio (FAM-TCM1).
  // Páginas desenhadas como o HF1/Balões/REGS/Structures.
  // Licence E — The E Licence Course (tce1, 22/dez/2026): curso
  // de LICENÇA sobre este motor (category 'licence'). Produto = a
  // própria licença 'e': quem tem o passe E tem o curso
  // (accessProducts ['e']) — não se vende avulso. 12 módulos,
  // 48 lições, 144 perguntas, espinha no guia TC da licença E
  // (TP 14038): SPE — com a aerodinâmica básica em Standard
  // Practices (§2.0), como na S, NÃO no mapeamento da M — e AV.
  // O banco E (exame TC) NÃO é tocado — examCode próprio (FAM-TCE1).
  toCourse('tce1', tce1Meta),
  // FAA General — The AMG Course (faag1, 22/dez/2026): curso de
  // LICENÇA sobre este motor (category 'licence'). Produto = o passe
  // da prova 'faa-general': quem tem o passe AMG tem o curso
  // (accessProducts ['faa-general']) — não se vende avulso. 11
  // módulos, 44 lições, 132 perguntas, espinha no ACS do AMT
  // (FAA-S-ACS-1) e no handbook oficial FAA-H-8083-30B. O banco FAA
  // General (data/faa-general) NÃO é tocado — examCode próprio
  // (FAM-FAAG1). Páginas desenhadas como o HF1/tcm1.
  toCourse('faag1', faag1Meta),
  // FAA Airframe — The AMA Course (faaa1, 22/dez/2026): curso de
  // LICENÇA sobre este motor (category 'licence'). Produto = o passe
  // da prova 'faa-airframe': quem tem o passe AMA tem o curso
  // (accessProducts ['faa-airframe']) — não se vende avulso. 16
  // módulos, 64 lições, 192 perguntas, espinha no ACS do AMT
  // (FAA-S-ACS-1, áreas AMA.I–AMA.XV) e no handbook oficial
  // FAA-H-8083-31B. O banco FAA Airframe (data/faa-airframe) NÃO é
  // tocado — examCode próprio (FAM-FAAA1). Páginas desenhadas como
  // o HF1/faag1.
  toCourse('faaa1', faaa1Meta),
  // FAA Powerplant — The AMP Course (faap1, 22/dez/2026): curso de
  // LICENÇA sobre este motor (category 'licence'). Produto = o passe
  // da prova 'faa-powerplant': quem tem o passe AMP tem o curso
  // (accessProducts ['faa-powerplant']) — não se vende avulso. 13
  // módulos, 52 lições, 156 perguntas, espinha no ACS do AMT
  // (FAA-S-ACS-1, áreas AMP.I–AMP.XII) e no handbook oficial
  // FAA-H-8083-32B. O banco FAA Powerplant (data/faa-powerplant) NÃO
  // é tocado — examCode próprio (FAM-FAAP1). Páginas desenhadas como
  // o HF1/faaa1.
  toCourse('faap1', faap1Meta),
  // ANAC Básico — O Curso do Módulo Básico (MMA) (ancbas1,
  // 22/dez/2026): curso de LICENÇA sobre este motor (category
  // 'licence'). Produto = o passe 'anac-basico': o Básico é o módulo
  // COMUM — quem compra CEL, GMP ou AVI recebe a linha 'anac-basico'
  // no webhook (purchaseRules), e accessProducts lista os quatro
  // passes ANAC para que qualquer passe ANAC abra o curso como abre
  // o banco. Não se vende avulso. 17 módulos, 68 lições, 204
  // perguntas, espinha na ementa oficial do Básico (RBAC 65 /
  // IS 00-003 / IS 65-001). O banco ANAC Básico (data/anac-basico)
  // NÃO é tocado — examCode próprio (FAM-ANCBAS). Páginas desenhadas
  // como o HF1/faag1; marcadores do molde em inglês (chaves do
  // parser), corpo em PT-BR.
  toCourse('ancbas1', ancbas1Meta),
  // ANAC Célula — O Curso da Habilitação Célula (MMA) (anccel1,
  // 22/dez/2026): curso de LICENÇA sobre este motor (category
  // 'licence'). Produto = o passe 'anac-cel': accessProducts lista
  // só 'anac-cel' — o pacote MMA ('anac-bundle') concede a linha
  // 'anac-cel' em purchaseRules e abre o curso por ela; passes
  // avulsos de GMP/AVI NÃO abrem a Célula. 15 módulos, 60 lições,
  // 180 perguntas, espinha na ementa oficial da Célula (RBAC 65 /
  // IS 00-003 / IS 65-001; exame CEL = BAS + CEL1 + CEL2, 20
  // questões/30 min por prova, 70%). O banco ANAC Célula
  // (data/anac-cel) NÃO é tocado — examCode próprio (FAM-ANCCEL).
  // Páginas desenhadas como o ancbas1; marcadores do molde em
  // inglês (chaves do parser), corpo em PT-BR.
  toCourse('anccel1', anccel1Meta),
  // ANAC Grupo Motopropulsor — O Curso da Habilitação GMP (MMA)
  // (ancgmp1, 22/dez/2026): curso de LICENÇA sobre este motor
  // (category 'licence'). Produto = o passe 'anac-gmp':
  // accessProducts lista só 'anac-gmp' — o pacote MMA
  // ('anac-bundle') concede a linha 'anac-gmp' em purchaseRules e
  // abre o curso por ela; passes avulsos de CEL/AVI NÃO abrem o
  // GMP. 11 módulos, 44 lições, 132 perguntas, espinha na ementa
  // oficial do GMP (RBAC 65 / IS 00-003 / IS 65-001; exame GMP =
  // BAS + GMP1 + GMP2, 20 questões/30 min por prova, 70%). O
  // banco ANAC GMP (data/anac-gmp) NÃO é tocado — examCode
  // próprio (FAM-ANCGMP). Primeiro curso já nascido com o bloco
  // Exam traps em todos os módulos (padrão da casa, 22/dez/2026).
  // Páginas desenhadas como o anccel1; marcadores do molde em
  // inglês (chaves do parser), corpo em PT-BR.
  toCourse('ancgmp1', ancgmp1Meta),
  // ANAC Aviônicos — O Curso da Habilitação AVI (MMA)
  // (ancavi1, 22/dez/2026): curso de LICENÇA sobre este motor
  // (category 'licence'). Produto = o passe 'anac-avi':
  // accessProducts lista só 'anac-avi' — o pacote MMA
  // ('anac-bundle') concede a linha 'anac-avi' em purchaseRules e
  // abre o curso por ela; passes avulsos de CEL/GMP NÃO abrem o
  // AVI. 9 módulos, 36 lições, 108 perguntas, espinha na ementa
  // oficial do AVI (RBAC 65 / IS 00-003 / IS 65-001; exame AVI =
  // BAS + AVI1 + AVI2, 20 questões/30 min por prova, 70%). O
  // banco ANAC Aviônicos (data/anac-avi) NÃO é tocado — examCode
  // próprio (FAM-ANCAVI). Nascido com o bloco Exam traps em todos
  // os módulos (padrão da casa, 22/dez/2026). Páginas desenhadas
  // como o ancgmp1; marcadores do molde em inglês (chaves do
  // parser), corpo em PT-BR.
  toCourse('ancavi1', ancavi1Meta),
  toCourse('tcm1', tcm1Meta),
  toCourse('str1', str1Meta),
  // REGS — The Canadian Regulations Course (21/dez/2026, pedido do
  // dono "Fazer um curso regs para ame transporte Canada"): o segundo
  // curso de LICENÇA sobre este motor (category 'licence'). Produto =
  // a própria licença 'regs': quem tem o passe REGS (C$48.40 /
  // C$11.20 mensal) tem o curso — famTiers deriva do entitlement da
  // licença sem código novo de acesso. 12 módulos, 48 lições, 144
  // perguntas, espinha nos textos oficiais (CARs, Standards 566/571/
  // 573/625, TP 12881) e nos temas do próprio baralho REGS: o curso
  // cobre a matéria de regulamentos do AME; o banco REGS (538
  // questões) NÃO é tocado — as perguntas do curso têm examCode
  // próprio (FAM-REG1). Páginas desenhadas como o HF1/Balões.
  toCourse('reg1', reg1Meta),
  // EASA Module 10 — Aviation Legislation (21/dez/2026, ordem do dono:
  // módulo de prova EASA — "seríamos capazes de escrever o nosso
  // próprio material EASA?", começando pelo M10 por ser o mais
  // específico da EASA): o PRIMEIRO curso escrito pela casa para a
  // EASA One, sobre este motor (category 'licence'). 11 módulos,
  // 44 lições, 132 perguntas, espinha no syllabus ACTUAL do Appendix I
  // ao Part-66 — sub-módulos 10.1–10.10 na redacção do Regulamento
  // (UE) 2023/989 — escrito das fontes oficiais (EUR-Lex, Easy Access
  // Rules) e confrontado em cobertura com o mapa do notebook EASA
  // (auditoria/cobertura-easa-m10-2026-12-21.md). O banco EASA-M10
  // (exame) NÃO é tocado — as perguntas do curso têm examCode próprio
  // (FAM-EASA-M10). Acesso: incluído em QUALQUER passe de trilha EASA
  // (accessProducts: easa-a/b1/b2/b3 — o bundle expande-se nas 4
  // trilhas na compra); não se vende avulso. Páginas desenhadas como
  // o HF1/Balões/REGS.
  toCourse('easa-m10', easaM10Meta),
  // EASA Module 9 — Human Factors (21/dez/2026, ordem do dono:
  // "Escreve o M9 a seguir", logo após a prova do M10): o SEGUNDO
  // curso escrito pela casa para a EASA One, sobre este motor
  // (category 'licence'). 11 módulos, 44 lições, 132 perguntas,
  // espinha no syllabus ACTUAL do Appendix I ao Part-66 — sub-módulos
  // 9.1–9.10 na redacção do Regulamento (UE) 2023/989, com UMA coluna
  // de nível "ALL" (o Módulo 9 é idêntico para todas as categorias) —
  // escrito das fontes oficiais (EUR-Lex, Easy Access Rules/AMC1,
  // ICAO Doc 9824) e confrontado em cobertura com o mapa do notebook
  // EASA (auditoria/cobertura-easa-m9-2026-12-21.md). O banco
  // EASA-M9 (exame) NÃO é tocado — as perguntas do curso têm examCode
  // próprio (FAM-EASA-M9). Acesso: incluído em QUALQUER passe de
  // trilha EASA (accessProducts: easa-a/b1/b2/b3); não se vende
  // avulso. Páginas desenhadas como o HF1/Balões/REGS/M10.
  toCourse('easa-m9', easaM9Meta),
  // EASA Module 7 — Maintenance Practices (21/dez/2026, ordem do
  // dono: "Pode fazer", depois do M10 e do M9): o TERCEIRO curso
  // escrito pela casa para a EASA One, sobre este motor (category
  // 'licence'). 23 módulos, 92 lições, 276 perguntas, espinha no
  // syllabus ACTUAL do Appendix I ao Part-66 — sub-módulos
  // 7.1–7.21 na redacção do Regulamento (UE) 2023/989, com o 7.4
  // (perigos eléctricos e equipamento de protecção) na redacção do
  // Regulamento (UE) 2025/111, aplicável desde 13/Fev/2026 —
  // escrito das fontes oficiais (EUR-Lex, Easy Access Rules/AMC1)
  // e do conhecimento de domínio público (FAA-H-8083-30B,
  // AC 43.13-1B), e confrontado em cobertura com o mapa do
  // notebook EASA (auditoria/cobertura-easa-m7-2026-12-21.md).
  // O banco EASA-M7 (exame) NÃO é tocado — as perguntas do curso
  // têm examCode próprio (FAM-EASA-M7). Acesso: incluído em
  // QUALQUER passe de trilha EASA (accessProducts:
  // easa-a/b1/b2/b3); não se vende avulso. Páginas desenhadas
  // como o HF1/Balões/REGS/M10/M9.
  toCourse('easa-m7', easaM7Meta),
  // EASA Module 6 — Materials and Hardware (21/dez/2026, ordem do
  // dono: "Escreve o M6 a seguir", depois do M10, do M9 e do M7):
  // o QUARTO curso escrito pela casa para a EASA One, sobre este
  // motor (category 'licence'). 17 módulos, 68 lições, 204
  // perguntas, espinha no syllabus ACTUAL do Appendix I ao
  // Part-66 — sub-módulos 6.1–6.11 na redacção do Regulamento
  // (UE) 2023/989 (o Regulamento (UE) 2025/111 não tocou no
  // Módulo 6) — escrito das fontes oficiais (EUR-Lex, Easy
  // Access Rules/AMC1) e do conhecimento de domínio público
  // (FAA-H-8083-30B/31, AC 43.13-1B), e confrontado em cobertura
  // com o mapa do notebook EASA
  // (auditoria/cobertura-easa-m6-2026-12-21.md). O banco EASA-M6
  // (exame) NÃO é tocado — as perguntas do curso têm examCode
  // próprio (FAM-EASA-M6). Acesso: incluído em QUALQUER passe de
  // trilha EASA (accessProducts: easa-a/b1/b2/b3); não se vende
  // avulso. Páginas desenhadas como o HF1/Balões/REGS/M10/M9/M7.
  toCourse('easa-m6', easaM6Meta),
  // EASA Module 11 — Aeroplane Aerodynamics, Structures and
  // Systems (21/dez/2026, ordem do dono: "Pode fazer até finalizar
  // todos" — o M11 é a primeira frente da cadeia de fecho EASA):
  // o QUINTO curso escrito pela casa para a EASA One, sobre este
  // motor (category 'licence'). 23 módulos, 92 lições, 276
  // perguntas, espinha no syllabus ACTUAL do Appendix I ao Part-66
  // — sub-módulos 11.1–11.21 na redacção do Regulamento (UE)
  // 2023/989 COM as alterações do Regulamento (UE) 2025/111
  // (título do módulo e linhas 11.8/11.10 substituídas; 11.8(a) ao
  // nível 3 para B1.1/B1.2; 11.10 em cinco partes, ATA 28+47) —
  // escrito das fontes oficiais (EUR-Lex, Easy Access Rules/AMC1,
  // corrigendum EASA ao ED Decision 2023/019/R) e do conhecimento
  // de domínio público (FAA-H-8083-31/32, AC 43.13-1B), e
  // confrontado em cobertura com o mapa do notebook EASA
  // (auditoria/cobertura-easa-m11-2026-12-21.md). O banco EASA-M11
  // (exame) NÃO é tocado — as perguntas do curso têm examCode
  // próprio (FAM-EASA-M11). Acesso: incluído nos passes das trilhas
  // que TÊM M11 (accessProducts: easa-a/b1/b3 — a trilha B2 não tem
  // Módulo 11); não se vende avulso. Páginas desenhadas como o
  // HF1/Balões/REGS/M10/M9/M7/M6.
  toCourse('easa-m11', easaM11Meta),
  // EASA Module 12 — Helicopter Aerodynamics, Structures and
  // Systems (21/dez/2026, ordem do dono: "Pode fazer até finalizar
  // todos" — cadeia de fecho EASA): curso escrito pela casa sobre
  // este motor (category 'licence'). 19 módulos, 76 lições, 228
  // perguntas, espinha no syllabus ACTUAL do Appendix I ao Part-66
  // — sub-módulos 12.1–12.19 na redacção do Regulamento (UE)
  // 2023/989 (o Regulamento (UE) 2025/111 NÃO tocou no Módulo 12;
  // 12.16 é (Reserved) e o curso regista-o como tal) — escrito das
  // fontes oficiais (EUR-Lex, Easy Access Rules/AMC1) e do
  // conhecimento de domínio público (FAA-H-8083-21/32), e
  // confrontado em cobertura com o mapa do notebook EASA
  // (auditoria/cobertura-easa-m12-2026-12-21.md). O banco EASA-M12
  // (exame) NÃO é tocado — as perguntas do curso têm examCode
  // próprio (FAM-EASA-M12). Acesso: incluído nos passes das trilhas
  // que TÊM M12 (accessProducts: easa-a/b1 — NÃO existe em B2 nem
  // B3); não se vende avulso. Páginas desenhadas como o
  // HF1/Balões/REGS/M10/M9/M7/M6/M11.
  toCourse('easa-m12', easaM12Meta),
  // EASA Module 13 — Aircraft Aerodynamics, Structures and
  // Systems (21/dez/2026, ordem do dono: "Pode fazer até finalizar
  // todos" — cadeia de fecho EASA): curso escrito pela casa sobre
  // este motor (category 'licence'). 24 módulos, 96 lições, 288
  // perguntas, espinha no syllabus ACTUAL do Appendix I ao Part-66
  // — sub-módulos 13.1–13.22 na redacção do Regulamento (UE)
  // 2023/989 (o Regulamento (UE) 2025/111 NÃO tocou no Módulo 13;
  // verificado por busca integral do texto) — escrito das fontes
  // oficiais (EUR-Lex, Easy Access Rules/AMC1) e do conhecimento
  // de domínio público (FAA-H-8083-31/32), e confrontado em
  // cobertura com o mapa do notebook EASA
  // (auditoria/cobertura-easa-m13-2026-12-21.md). O banco EASA-M13
  // (exame) NÃO é tocado — as perguntas do curso têm examCode
  // próprio (FAM-EASA-M13). Acesso: incluído no passe da ÚNICA
  // trilha que TEM M13 (accessProducts: easa-b2 — o M13 NÃO existe
  // nas trilhas A, B1 nem B3); não se vende avulso. Páginas
  // desenhadas como o HF1/Balões/REGS/M10/M9/M7/M6/M11/M12.
  toCourse('easa-m13', easaM13Meta),
  // EASA Module 14 — Propulsion (21/dez/2026, ordem do dono:
  // "Pode fazer até finalizar todos" — cadeia de fecho EASA): curso
  // escrito pela casa sobre este motor (category 'licence').
  // 9 módulos, 36 lições, 108 perguntas, espinha no syllabus ACTUAL
  // do Appendix I ao Part-66 — sub-módulos 14.1–14.4 na redacção do
  // Regulamento (UE) 2023/989, com o 14.1 na redacção do
  // Regulamento (UE) 2025/111 (14.1(d) renomeado: electric and
  // hybrid power plants and auxiliary systems) — escrito das fontes
  // oficiais (EUR-Lex, Easy Access Rules/AMC1) e do conhecimento
  // de domínio público (FAA-H-8083-32), e confrontado em cobertura
  // com o mapa do notebook EASA
  // (auditoria/cobertura-easa-m14-2026-12-21.md). O banco EASA-M14
  // (exame) NÃO é tocado — as perguntas do curso têm examCode
  // próprio (FAM-EASA-M14). Acesso: incluído no passe da ÚNICA
  // trilha que TEM M14 (accessProducts: easa-b2 — o M14 NÃO existe
  // nas trilhas A, B1 nem B3); não se vende avulso. Páginas
  // desenhadas como o HF1/Balões/REGS/M10/M9/M7/M6/M11/M12/M13.
  toCourse('easa-m14', easaM14Meta),
  // EASA Module 15 — Gas Turbine Engine (21/dez/2026, ordem do
  // dono: "Pode fazer até finalizar todos" — cadeia de fecho EASA):
  // curso escrito pela casa sobre este motor (category 'licence').
  // 23 módulos, 92 lições, 276 perguntas, espinha no syllabus ACTUAL
  // do Appendix I ao Part-66 — sub-módulos 15.1–15.22 na redacção do
  // Regulamento (UE) 2023/989 (o Regulamento (UE) 2025/111 NÃO
  // substituiu nenhuma linha do Módulo 15; verificado no EUR-Lex —
  // auditoria/syllabus-easa-m15-oficial-2026-12-21.md) — escrito das
  // fontes oficiais (EUR-Lex, Easy Access Rules/AMC1) e do
  // conhecimento de domínio público (FAA-H-8083-32), e confrontado
  // em cobertura com o mapa do notebook EASA
  // (auditoria/cobertura-easa-m15-2026-12-21.md). O banco EASA-M15
  // (exame) NÃO é tocado — as perguntas do curso têm examCode
  // próprio (FAM-EASA-M15). Acesso: incluído nos passes das trilhas
  // que TÊM M15 (accessProducts: easa-a/b1 — NÃO existe em B2 nem
  // B3); não se vende avulso. Páginas desenhadas como o
  // HF1/Balões/REGS/M10/M9/M7/M6/M11/M12/M13/M14.
  toCourse('easa-m15', easaM15Meta),
  // EASA Module 16 — Piston Engine (21/dez/2026, ordem do
  // dono: "Pode fazer até finalizar todos" — cadeia de fecho EASA):
  // curso escrito pela casa sobre este motor (category 'licence').
  // 17 módulos, 68 lições, 204 perguntas, espinha no syllabus ACTUAL
  // do Appendix I ao Part-66 — sub-módulos 16.1–16.14 na redacção do
  // Regulamento (UE) 2023/989, incluindo o NOVO 16.14 (alternative
  // piston engine constructions), que a lista pré-2023/989 não tinha
  // (o Regulamento (UE) 2025/111 NÃO substituiu nenhuma linha do
  // Módulo 16; verificado no EUR-Lex —
  // auditoria/syllabus-easa-m16-oficial-2026-12-21.md) — escrito das
  // fontes oficiais (EUR-Lex, Easy Access Rules/AMC1) e do
  // conhecimento de domínio público (FAA-H-8083-32), e confrontado
  // em cobertura com o mapa do notebook EASA
  // (auditoria/cobertura-easa-m16-2026-12-21.md). O banco EASA-M16
  // (exame) NÃO é tocado — as perguntas do curso têm examCode
  // próprio (FAM-EASA-M16). Acesso: incluído nos passes das trilhas
  // que TÊM M16 (accessProducts: easa-a/b1/b3 — NÃO existe em B2);
  // não se vende avulso. Páginas desenhadas como o
  // HF1/Balões/REGS/M10/M9/M7/M6/M11/M12/M13/M14/M15.
  toCourse('easa-m16', easaM16Meta),
  // EASA Module 17 — Propeller (21/dez/2026, ordem do dono:
  // "Pode fazer até finalizar todos" — FRENTE FINAL da cadeia
  // EASA): curso escrito pela casa sobre este motor (category
  // 'licence'). 8 módulos, 32 lições, 96 perguntas, espinha no
  // syllabus ACTUAL do Appendix I ao Part-66 — sub-módulos
  // 17.1–17.7 na redacção do Regulamento (UE) 2023/989, que fundiu
  // os antigos 17A/17B num módulo único (o B3 partilha os níveis
  // B1, incluindo o nível 3 no 17.6); o Regulamento (UE) 2025/111
  // substituiu APENAS a linha de título da tabela do M17,
  // acrescentando a coluna B1.E — verificado directamente no
  // EUR-Lex (auditoria/syllabus-easa-m17-oficial-2026-12-21.md) —
  // escrito das fontes oficiais (EUR-Lex, Easy Access Rules/AMC1)
  // e do conhecimento de domínio público (FAA-H-8083-32), e
  // confrontado em cobertura com o mapa do notebook EASA — que NÃO
  // tem fonte do M17 (auditoria/cobertura-easa-m17-2026-12-21.md).
  // NÃO há banco EASA-M17 no site (decks com sets vazios): as
  // pontes declaram o formato oficial do exame sem prometer
  // banco; as perguntas do curso têm examCode próprio
  // (FAM-EASA-M17). Acesso: incluído nos passes das trilhas que
  // TÊM M17 (accessProducts: easa-a/b1/b3 — NÃO existe em B2);
  // não se vende avulso. Páginas desenhadas como o
  // HF1/Balões/REGS/M10/M9/M7/M6/M11/M12/M13/M14/M15/M16.
  toCourse('easa-m17', easaM17Meta),

  // EASA Module 1 — Mathematics (21/dez/2026, ordem do dono:
  // "Pode fazer até finalizar todos" — cadeia de fecho EASA): o
  // SEXTO curso escrito pela casa para a EASA One, sobre este motor
  // (category 'licence'). 8 módulos, 32 lições, 96 perguntas,
  // espinha no syllabus ACTUAL do Appendix I ao Part-66 —
  // sub-módulos 1.1–1.3 na redacção do Regulamento (UE) 2023/989
  // (o Regulamento (UE) 2025/111 não tocou no Módulo 1) — escrito
  // das fontes oficiais (EUR-Lex, Easy Access Rules/AMC1) e do
  // conhecimento de domínio público (FAA-H-8083-30B/31; o curso de
  // Matemática da casa como referência de domínio, nunca de texto),
  // e confrontado em cobertura com o mapa do notebook EASA
  // (auditoria/cobertura-easa-m1-2026-12-21.md). O banco EASA-M1
  // (exame) NÃO é tocado — as perguntas do curso têm examCode
  // próprio (FAM-EASA-M1). Acesso: incluído em QUALQUER passe de
  // trilha EASA (accessProducts: easa-a/b1/b2/b3); não se vende
  // avulso. Páginas desenhadas como o HF1/Balões/REGS/M10/M9/M7/M6/M11.
  toCourse('easa-m1', easaM1Meta),
  // EASA Module 2 — Physics (21/dez/2026, ordem do dono:
  // "Pode fazer até finalizar todos" — cadeia de fecho EASA): o
  // SÉTIMO curso escrito pela casa para a EASA One, sobre este
  // motor (category 'licence'). 11 módulos, 44 lições, 132
  // perguntas, espinha no syllabus ACTUAL do Appendix I ao Part-66
  // — sub-módulos 2.1–2.5 na redacção do Regulamento (UE) 2023/989
  // (o Regulamento (UE) 2025/111 não tocou no Módulo 2) — escrito
  // das fontes oficiais (EUR-Lex, Easy Access Rules/AMC1) e do
  // conhecimento de domínio público (FAA-H-8083-30B), e confrontado
  // em cobertura com o mapa do notebook EASA
  // (auditoria/cobertura-easa-m2-2026-12-21.md). O banco EASA-M2
  // (exame) NÃO é tocado — as perguntas do curso têm examCode
  // próprio (FAM-EASA-M2). Acesso: incluído em QUALQUER passe de
  // trilha EASA (accessProducts: easa-a/b1/b2/b3); não se vende
  // avulso. Páginas desenhadas como o HF1/Balões/REGS/M10/M9/M7/M6/M11/M1.
  toCourse('easa-m2', easaM2Meta),
  // EASA Module 3 — Electrical Fundamentals (21/dez/2026, ordem do
  // dono: "Pode fazer até finalizar todos" — cadeia de fecho EASA):
  // o OITAVO curso escrito pela casa para a EASA One, sobre este
  // motor (category 'licence'). 19 módulos, 76 lições, 228
  // perguntas, espinha no syllabus ACTUAL do Appendix I ao Part-66
  // — sub-módulos 3.1–3.18 na redacção do Regulamento (UE) 2023/989
  // (o Regulamento (UE) 2025/111 não tocou no Módulo 3) — escrito
  // das fontes oficiais (EUR-Lex, Easy Access Rules/AMC1) e do
  // conhecimento de domínio público (FAA-H-8083-30B), e confrontado
  // em cobertura com o mapa do notebook EASA
  // (auditoria/cobertura-easa-m3-2026-12-21.md). O banco EASA-M3
  // (exame) NÃO é tocado — as perguntas do curso têm examCode
  // próprio (FAM-EASA-M3). Acesso: incluído em QUALQUER passe de
  // trilha EASA (accessProducts: easa-a/b1/b2/b3); não se vende
  // avulso. Páginas desenhadas como o HF1/Balões/REGS/M10/M9/M7/M6/M11/M1/M2.
  toCourse('easa-m3', easaM3Meta),
  // EASA Module 4 — Electronic Fundamentals (21/dez/2026, ordem do
  // dono: "Pode fazer até finalizar todos" — cadeia de fecho EASA):
  // o NONO curso escrito pela casa para a EASA One, sobre este
  // motor (category 'licence'). 10 módulos, 40 lições, 120
  // perguntas, espinha no syllabus ACTUAL do Appendix I ao Part-66
  // — sub-módulos 4.1–4.3 (com os desdobramentos (a)/(b) de 4.1.1,
  // 4.1.2, 4.1.3 e 4.3) na redacção do Regulamento (UE) 2023/989
  // (o Regulamento (UE) 2025/111 não tocou no Módulo 4) — escrito
  // das fontes oficiais (EUR-Lex, Easy Access Rules/AMC1) e do
  // conhecimento de domínio público (FAA-H-8083-30B), e confrontado
  // em cobertura com o mapa do notebook EASA
  // (auditoria/cobertura-easa-m4-2026-12-21.md). O banco EASA-M4
  // (exame) NÃO é tocado — as perguntas do curso têm examCode
  // próprio (FAM-EASA-M4). Acesso: incluído nos passes das trilhas
  // B1/B2/B3 (accessProducts: easa-b1/b2/b3) — o Módulo 4 NÃO
  // existe na trilha A; não se vende avulso. Páginas desenhadas
  // como o HF1/Balões/REGS/M10/M9/M7/M6/M11/M1/M2/M3.
  toCourse('easa-m4', easaM4Meta),
  // EASA Module 5 — Digital Techniques / Electronic Instrument
  // Systems (21/dez/2026, ordem do dono: "Pode fazer até finalizar
  // todos" — cadeia de fecho EASA): o DÉCIMO curso escrito pela
  // casa para a EASA One, sobre este motor (category 'licence').
  // 18 módulos, 72 lições, 216 perguntas, espinha no syllabus
  // ACTUAL do Appendix I ao Part-66 — sub-módulos 5.1–5.15 (com os
  // desdobramentos (a)/(b) de 5.5 e 5.6) na redacção do
  // Regulamento (UE) 2023/989 (o Regulamento (UE) 2025/111 não
  // tocou no Módulo 5) — escrito das fontes oficiais (EUR-Lex,
  // Easy Access Rules/AMC1) e do conhecimento de domínio público
  // (FAA-H-8083-30B/31), e confrontado em cobertura com o mapa do
  // notebook EASA (auditoria/cobertura-easa-m5-2026-12-21.md). O
  // banco EASA-M5 (exame) NÃO é tocado — as perguntas do curso têm
  // examCode próprio (FAM-EASA-M5). Acesso: incluído nos passes
  // das QUATRO trilhas (accessProducts: easa-a/b1/b2/b3) — o
  // Módulo 5 existe nas quatro trilhas; não se vende avulso.
  // Páginas desenhadas como o HF1/Balões/REGS/M10/M9/M7/M6/M11/
  // M1/M2/M3/M4.
  toCourse('easa-m5', easaM5Meta),
  // EASA Module 8 — Basic Aerodynamics (21/dez/2026, ordem do
  // dono: "Pode fazer até finalizar todos" — cadeia de fecho
  // EASA): o UNDÉCIMO curso escrito pela casa para a EASA One,
  // sobre este motor (category 'licence'). 6 módulos, 24 lições,
  // 72 perguntas, espinha no syllabus ACTUAL do Appendix I ao
  // Part-66 — sub-módulos 8.1–8.5 na redacção do Regulamento
  // (UE) 2023/989 (o Regulamento (UE) 2025/111 não tocou no
  // Módulo 8) — escrito das fontes oficiais (EUR-Lex, Easy
  // Access Rules/AMC1) e do conhecimento de domínio público
  // (FAA-H-8083-25/31), e confrontado em cobertura com o mapa
  // do notebook EASA (auditoria/cobertura-easa-m8-2026-12-21.md).
  // O banco EASA-M8 (exame) NÃO é tocado — as perguntas do
  // curso têm examCode próprio (FAM-EASA-M8). Acesso: incluído
  // nos passes das QUATRO trilhas (accessProducts:
  // easa-a/b1/b2/b3) — o Módulo 8 existe nas quatro trilhas;
  // não se vende avulso. Páginas desenhadas como o HF1/Balões/
  // REGS/M10/M9/M7/M6/M11/M1/M2/M3/M4/M5.
  toCourse('easa-m8', easaM8Meta),
];

/**
 * Os produtos cujo premium abre este curso: `accessProducts` quando o
 * metadata o declara (cursos incluídos em vários passes, ex.: EASA
 * M10), senão o próprio `product`. Fonte única — servidor
 * (serverAuth), /api/me/student e o cliente lêem daqui.
 */
export function courseAccessProducts(course: FamCourse): string[] {
  return course.accessProducts && course.accessProducts.length > 0
    ? course.accessProducts
    : [course.product];
}

export function getFamCourse(slug: string): FamCourse | undefined {
  return FAM_COURSES.find((c) => c.slug === slug);
}

export function getFamModule(course: FamCourse, num: number): FamModule | undefined {
  return course.modules.find((m) => m.num === num);
}

/** Parse a route segment ("00".."12") into a module number, or null. */
export function parseFamModuleParam(course: FamCourse, raw: string): number | null {
  if (!/^\d{1,2}$/.test(raw)) return null;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 0 || n >= course.modules.length) return null;
  return n;
}

export function isFamModuleFree(course: FamCourse, num: number): boolean {
  // Fechado a 21/dez/2026 (decisão do dono: "nada de graça mais") —
  // os módulos 0–1 dos cursos pagos já não abrem sem o passe do
  // curso. O curso demo (Human Factors One) não passa por aqui:
  // abre pela régua DEMO_FAM_PRODUCTS (foundingAccess.ts), anónimo
  // incluído. O campo freeModules fica nos dados por histórico.
  void course;
  void num;
  return false;
}

/** True when the course runs on the founding-free access model
 *  (Alternative F) — DESATIVADO a 21/dez/2026: nenhum curso o usa. */
export function isFoundingFreeCourse(course: FamCourse): boolean {
  return course.accessModel === 'founding-free';
}

/** True when the course is the house demo course (Human Factors One). */
export function isDemoCourse(course: FamCourse): boolean {
  return course.accessModel === 'demo';
}

/**
 * True when the course is presented as a TRAINING course (owner ruling,
 * 6 Dec 2026) — its own standing, distinct from the FAM One aircraft
 * familiarization line, even though it runs on the same engine.
 */
export function isTrainingCourse(course: FamCourse): boolean {
  return course.category === 'training';
}

/**
 * True when the course is a LICENCE course (21/dez/2026, Balloons): runs
 * on this engine but belongs to a licence house — the licence pass is
 * the product, and the course is listed inside the licence's space,
 * never in the FAM One fleet or the Continuing Training house.
 */
export function isLicenceCourse(course: FamCourse): boolean {
  return course.category === 'licence';
}

/**
 * True when the course uses the per-lesson flow (lesson chain + quick
 * test per lesson, triad rule of 6 Dec 2026): the Training courses and
 * the licence courses. Plain FAM courses render the classic open list.
 */
export function usesLessonFlow(course: FamCourse): boolean {
  return course.category === 'training' || course.category === 'licence';
}
