// src/lib/compass.ts
//
// Bússola / Compass (Charles, 30/nov/2026) — camada de guias ilustrados
// por assunto, organizada por agência → licença → assunto. Cada guia
// segue o formato: O que é / Pra que serve / Como funciona / O que mais
// importa / Leia o original.
//
// PRINCÍPIO (do dono, inegociável): a Bússola NÃO substitui a leitura do
// material original — ela é mapa e porta de entrada, e termina sempre
// mandando pra fonte oficial, que é a leitura obrigatória (a prova cai
// do material oficial). Texto 100% nosso, com nossas palavras; imagens
// só domínio público ou próprias.
//
// MODELO DE ACESSO (Charles, 30/nov/2026): a Bússola está INCLUÍDA no
// passe da licença — sem cobrança separada.
//   - a proposta e a lista de assuntos: visíveis a qualquer logado;
//   - o piloto (Standard Practices da Licença M): ABERTO a qualquer
//     logado, como amostra grátis (subject.sample = true);
//   - o conteúdo dos demais assuntos: liberado só pra quem tem o passe
//     daquela licença (ou grant do admin), checado pela MESMA lógica dos
//     módulos de estudo (canAccessModuleFromState com o gateKey do
//     assunto). Assunto travado mostra o gate — nunca o conteúdo.
//   - assunto sem conteúdo ainda: estado honesto "em produção" pra
//     todos (não há conteúdo pra travar).
//
// Mundos de hoje: as 5 licenças do AME One. FAA/ANAC/EASA entram depois
// como novas linhas deste registro — sem retrabalho nas páginas.

import type { DictKey, Lang } from '@/lib/i18n';

export type CompassSubjectContent = {
  whatIs: string;
  whatFor: string;
  /** Parágrafos de "Como funciona". */
  howWorks: string[];
  /** Bloco "O que mais importa" — os pontos-chave do assunto. */
  keyPoints: string[];
  /** Parágrafo de "Leia o original" — nomeia a fonte oficial exata. */
  readOriginal: string;
  /** Ilustração original/domínio público desenhada por componente. */
  illustration?: 'safety-wire';
  /** Legenda da ilustração (com o crédito/proveniência). */
  illustrationCaption?: string;
};

export type CompassSubject = {
  /** Segmento de URL do assunto (igual ao módulo de estudo irmão). */
  key: string;
  /** Chave i18n do nome de exibição do assunto. */
  nameKey: DictKey;
  /**
   * Chave de módulo usada no gate de acesso — a mesma dos módulos de
   * estudo (ex.: 'm.airframe'). Quem tem o passe da licença (ou grant)
   * destrava; é a régua do canAccessModuleFromState.
   */
  gateKey: string;
  /** Amostra aberta a qualquer logado (hoje: só o piloto). */
  sample?: boolean;
  /** Conteúdo do guia; ausente = "em produção" (estado honesto). */
  content?: Record<Lang, CompassSubjectContent>;
};

export type CompassWorld = {
  /** Chave do mundo = licenseId (mesma dos MERIT_WORLDS). */
  key: string;
  /** Família reguladora. */
  one: 'ame' | 'faa' | 'anac' | 'easa';
  /** Medalhão nacional do mundo. */
  emblem: string;
  subjects: CompassSubject[];
};

// ---------------------------------------------------------------------
// Piloto — Standard Practices, Licença M (amostra aberta)
// Texto original nosso, inglês simples (padrão do site) + PT/ES.
// Fontes nomeadas no bloco "Leia o original": TP 14038E (TC) e o
// handbook FAA-H-8083-30B (domínio público, já na Biblioteca).
// ---------------------------------------------------------------------

const PILOT_STANDARD_PRACTICES_M: Record<Lang, CompassSubjectContent> = {
  en: {
    whatIs:
      'Standard Practices is the foundation subject of aircraft maintenance. It covers the methods you use on almost every job: hand tools and measuring tools, aircraft hardware such as bolts, nuts and rivets, torque, safety wire, common materials, cleaning and corrosion control, and safe workshop habits. It is not about one single system of the aircraft. It is about how correct work is done on any system.',
    whatFor:
      'Almost every maintenance task starts with standard practices. You select the right fastener, you torque it to the value in the manual, you lock it so vibration cannot undo it, and you measure parts against their limits. When these basics are done right, the aircraft stays airworthy. When they are done wrong — a wrong bolt, a missed torque, a badly installed safety wire — a system that was perfect can fail. This subject exists so the basics become automatic and safe.',
    howWorks: [
      'Work always starts with approved data. The aircraft maintenance manual for the task comes first. Standard practices fill the gaps: when the manual does not give a torque value, you use the standard torque table for that bolt size and material; when the manual calls for a locking device, standard practice tells you how to install it correctly.',
      'Hardware is identified, never guessed. Bolt head markings tell you the material and the strength of the bolt. A bolt with no markings is not the same as a bolt with markings, and you never replace one with the other without authority from approved data.',
      'Then the work is locked and recorded. Threaded fasteners that can vibrate loose receive a locking method — safety wire, a cotter pin, or a lock nut. The safety wire in the illustration is installed so it pulls each bolt toward tightening, never toward loosening. At the end, you measure against the limits, record what you found, and account for every tool.',
    ],
    keyPoints: [
      'Approved data first: the maintenance manual leads; standard practices support it and never override it.',
      'Identify hardware by its markings before you install it. No substitution without authority.',
      'Torque is a measurement, not a feeling: calibrated wrench, correct value, correct sequence.',
      'Every fastener that can vibrate loose needs a locking method, installed so it tightens, not loosens.',
      'Measure against the limits and write down the result. A part outside limits does not go back on the aircraft.',
      'Control your tools and your offcuts. Anything left behind can destroy an engine.',
    ],
    readOriginal:
      "This Compass is a guide, not the source. The required reading for this subject is the official material: Transport Canada's Study and Reference Guide for the Aircraft Maintenance Engineer licence (TP 14038E), Standard Practices topic list, and the FAA Aviation Maintenance Technician Handbook — General (FAA-H-8083-30B), which covers tools, hardware, torque and safetying in full detail. The FAA handbook is free in the Hangar 101 Library.",
    illustration: 'safety-wire',
    illustrationCaption:
      'Safety wire between two bolts: the wire pulls each bolt toward tightening. Original illustration by Hangar 101.',
  },
  pt: {
    whatIs:
      'Práticas Padrão (Standard Practices) é a matéria-base da manutenção de aeronaves. Ela cobre os métodos que você usa em quase todo serviço: ferramentas manuais e de medição, ferragens aeronáuticas como parafusos, porcas e rebites, torque, arame de frenagem (safety wire), materiais comuns, limpeza e controle de corrosão, e hábitos seguros de oficina. Não trata de um sistema só da aeronave. Trata de como o trabalho correto é feito em qualquer sistema.',
    whatFor:
      'Quase toda tarefa de manutenção começa pelas práticas padrão. Você escolhe o fixador certo, aplica o torque do manual, trava o conjunto para a vibração não soltar, e mede as peças contra os limites delas. Quando esse básico é bem feito, a aeronave continua aeronavegável. Quando é mal feito — um parafuso errado, um torque esquecido, um arame de frenagem mal instalado — um sistema que estava perfeito pode falhar. Esta matéria existe para o básico virar automático e seguro.',
    howWorks: [
      'O trabalho sempre começa pelos dados aprovados. O manual de manutenção da aeronave, para aquela tarefa, vem primeiro. As práticas padrão preenchem as lacunas: quando o manual não dá o valor de torque, você usa a tabela padrão de torque para aquele tamanho e material de parafuso; quando o manual pede um dispositivo de travamento, a prática padrão diz como instalá-lo corretamente.',
      'Ferragem se identifica, nunca se adivinha. As marcações na cabeça do parafuso dizem o material e a resistência dele. Um parafuso sem marcação não é igual a um parafuso com marcação, e você nunca troca um pelo outro sem autoridade de dados aprovados.',
      'Depois o trabalho é travado e registrado. Fixadores rosqueados que podem soltar com a vibração recebem um método de travamento — arame de frenagem, contrapino ou porca autofrenante. O arame de frenagem da ilustração é instalado de forma a puxar cada parafuso no sentido do aperto, nunca do afrouxamento. No fim, você mede contra os limites, registra o que encontrou e confere cada ferramenta.',
    ],
    keyPoints: [
      'Dados aprovados primeiro: o manual de manutenção lidera; as práticas padrão apoiam e nunca passam por cima dele.',
      'Identifique a ferragem pelas marcações antes de instalar. Nada de substituição sem autoridade.',
      'Torque é medição, não sensação: chave calibrada, valor correto, sequência correta.',
      'Todo fixador que pode soltar com vibração precisa de travamento, instalado para apertar, não para soltar.',
      'Meça contra os limites e anote o resultado. Peça fora do limite não volta para a aeronave.',
      'Controle suas ferramentas e seus restos de material. Qualquer coisa esquecida pode destruir um motor.',
    ],
    readOriginal:
      'Esta Bússola é um guia, não a fonte. A leitura obrigatória desta matéria é o material oficial: o Study and Reference Guide da Transport Canada para a licença de Aircraft Maintenance Engineer (TP 14038E), lista de tópicos de Standard Practices, e o FAA Aviation Maintenance Technician Handbook — General (FAA-H-8083-30B), que cobre ferramentas, ferragens, torque e frenagem em detalhes. O handbook da FAA está grátis na Biblioteca do Hangar 101.',
    illustration: 'safety-wire',
    illustrationCaption:
      'Arame de frenagem entre dois parafusos: o arame puxa cada parafuso no sentido do aperto. Ilustração original do Hangar 101.',
  },
  es: {
    whatIs:
      'Prácticas Estándar (Standard Practices) es la materia base del mantenimiento de aeronaves. Cubre los métodos que usas en casi todo trabajo: herramientas manuales y de medición, herrajes aeronáuticos como pernos, tuercas y remaches, torque, alambre de frenado (safety wire), materiales comunes, limpieza y control de corrosión, y hábitos seguros de taller. No trata de un solo sistema de la aeronave. Trata de cómo se hace el trabajo correcto en cualquier sistema.',
    whatFor:
      'Casi toda tarea de mantenimiento empieza con las prácticas estándar. Eliges el sujetador correcto, aplicas el torque del manual, bloqueas el conjunto para que la vibración no lo afloje, y mides las piezas contra sus límites. Cuando esta base se hace bien, la aeronave sigue aeronavegable. Cuando se hace mal — un perno equivocado, un torque olvidado, un alambre de frenado mal instalado — un sistema que estaba perfecto puede fallar. Esta materia existe para que la base se vuelva automática y segura.',
    howWorks: [
      'El trabajo siempre empieza con los datos aprobados. El manual de mantenimiento de la aeronave, para esa tarea, va primero. Las prácticas estándar llenan los vacíos: cuando el manual no da el valor de torque, usas la tabla estándar de torque para ese tamaño y material de perno; cuando el manual pide un dispositivo de bloqueo, la práctica estándar dice cómo instalarlo correctamente.',
      'El herraje se identifica, nunca se adivina. Las marcas en la cabeza del perno indican el material y la resistencia del perno. Un perno sin marcas no es igual a un perno con marcas, y nunca cambias uno por otro sin autoridad de datos aprobados.',
      'Después el trabajo se bloquea y se registra. Los sujetadores roscados que pueden aflojarse con la vibración reciben un método de bloqueo — alambre de frenado, pasador de chaveta o tuerca autofrenante. El alambre de frenado de la ilustración se instala de modo que tire de cada perno hacia el apriete, nunca hacia el aflojamiento. Al final, mides contra los límites, registras lo que encontraste y das cuenta de cada herramienta.',
    ],
    keyPoints: [
      'Datos aprobados primero: el manual de mantenimiento manda; las prácticas estándar lo apoyan y nunca lo anulan.',
      'Identifica el herraje por sus marcas antes de instalarlo. Nada de sustituciones sin autoridad.',
      'El torque es una medición, no una sensación: llave calibrada, valor correcto, secuencia correcta.',
      'Todo sujetador que puede aflojarse con la vibración necesita un método de bloqueo, instalado para apretar, no para aflojar.',
      'Mide contra los límites y anota el resultado. Una pieza fuera de límites no vuelve a la aeronave.',
      'Controla tus herramientas y tus recortes. Cualquier cosa olvidada puede destruir un motor.',
    ],
    readOriginal:
      'Esta Brújula es una guía, no la fuente. La lectura obligatoria de esta materia es el material oficial: el Study and Reference Guide de Transport Canada para la licencia de Aircraft Maintenance Engineer (TP 14038E), lista de temas de Standard Practices, y el FAA Aviation Maintenance Technician Handbook — General (FAA-H-8083-30B), que cubre herramientas, herrajes, torque y frenado en detalle. El manual de la FAA está gratis en la Biblioteca de Hangar 101.',
    illustration: 'safety-wire',
    illustrationCaption:
      'Alambre de frenado entre dos pernos: el alambre tira de cada perno hacia el apriete. Ilustración original de Hangar 101.',
  },
};

// ---------------------------------------------------------------------
// Registro de mundos e assuntos (agência → licença → assunto)
// ---------------------------------------------------------------------

export const COMPASS_WORLDS: CompassWorld[] = [
  {
    key: 'm',
    one: 'ame',
    emblem: '/emblems/ame.png',
    subjects: [
      {
        key: 'standard-practices',
        nameKey: 'cpSubjStandardPractices',
        gateKey: 'm.standard-practices',
        sample: true,
        content: PILOT_STANDARD_PRACTICES_M,
      },
      { key: 'airframe', nameKey: 'cpSubjAirframe', gateKey: 'm.airframe' },
      { key: 'powerplant', nameKey: 'cpSubjPowerplant', gateKey: 'm.powerplant' },
    ],
  },
  {
    key: 'e',
    one: 'ame',
    emblem: '/emblems/ame.png',
    subjects: [
      {
        key: 'standard-practices',
        nameKey: 'cpSubjStandardPractices',
        gateKey: 'e.standard-practices',
      },
      { key: 'rating-avionics', nameKey: 'cpSubjAvionics', gateKey: 'e.rating-avionics' },
    ],
  },
  {
    key: 's',
    one: 'ame',
    emblem: '/emblems/ame.png',
    subjects: [
      {
        key: 'standard-practices',
        nameKey: 'cpSubjStandardPractices',
        gateKey: 's.standard-practices',
      },
      {
        key: 'rating-structures',
        nameKey: 'cpSubjStructures',
        gateKey: 's.rating-structures',
      },
    ],
  },
  {
    key: 'balloons',
    one: 'ame',
    emblem: '/emblems/ame.png',
    subjects: [{ key: 'bregs', nameKey: 'cpSubjBregs', gateKey: 'balloons.bregs' }],
  },
  {
    key: 'regs',
    one: 'ame',
    emblem: '/emblems/ame.png',
    subjects: [
      { key: 'cars', nameKey: 'cpSubjCars', gateKey: 'regs.core' },
      { key: 'standards', nameKey: 'cpSubjStandards', gateKey: 'regs.core' },
    ],
  },
  // Futuro (quando os irmãos lançarem, entram como novas linhas):
  // { key: 'faa-general', one: 'faa', emblem: '/emblems/faa.png', subjects: [...] },
  // { key: 'anac-basico', one: 'anac', emblem: '/emblems/anac.png', subjects: [...] },
  // { key: 'easa-...', one: 'easa', emblem: '/emblems/easa.png', subjects: [...] },
];

export const COMPASS_WORLD_KEYS = COMPASS_WORLDS.map((w) => w.key);

export function compassWorld(key: string | null | undefined): CompassWorld | null {
  if (!key) return null;
  return COMPASS_WORLDS.find((w) => w.key === key) ?? null;
}

export function compassSubject(
  worldKey: string | null | undefined,
  subjectKey: string | null | undefined,
): CompassSubject | null {
  const w = compassWorld(worldKey);
  if (!w || !subjectKey) return null;
  return w.subjects.find((s) => s.key === subjectKey) ?? null;
}
