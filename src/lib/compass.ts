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
  illustration?:
    | 'safety-wire'
    | 'flight-controls'
    | 'four-stroke'
    | 'cars-hierarchy'
    | 'five-stresses'
    | 'riveted-joint';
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
// Onda 1 (30/nov/2026) — Airframe e Powerplant da Licença M.
// Texto 100% original nosso, no mesmo padrão do piloto. Fontes nomeadas
// em "Leia o original": TP 14038E (TC) e os handbooks FAA-H-8083-31B
// (Airframe) e FAA-H-8083-32B (Powerplant), gratuitos na Biblioteca.
// Ilustrações: SVG originais do Hangar 101 (eixos/controles de voo e
// ciclo de quatro tempos) — nenhum material de manual foi copiado.
// ---------------------------------------------------------------------

const AIRFRAME_M: Record<Lang, CompassSubjectContent> = {
  en: {
    whatIs:
      'Airframe is the subject of the aircraft itself: the structure that carries the loads, and the systems built into it. It covers the fuselage, wings and tail; the flight controls that move the aircraft around its three axes; and the airframe systems — hydraulics and pneumatics, landing gear, fuel, ice and rain protection, fire protection, and the cabin atmosphere. If Standard Practices is how correct work is done, Airframe is what the work is done on.',
    whatFor:
      'The airframe takes every load of flight — lift, weight, thrust, drag and the shocks of landing — and must keep its shape and strength for decades of cycles. The systems inside it move the control surfaces, extend the gear, feed the engines and protect the people on board. An AME with the M licence certifies this structure and these systems. Understanding how loads travel through the structure, and how each system is built and fails, is what lets you inspect with judgment instead of just looking.',
    howWorks: [
      'Start with the structure. Air loads enter at the skin and travel through ribs, spars, frames and longerons to the whole airframe — that path is called the load path, and every member in it matters. Aircraft structures are built as monocoque or semi-monocoque shells, and they fight five basic stresses: tension, compression, bending, torsion and shear. Damage anywhere on the load path — a dent, a crack, corrosion, a loose rivet — weakens the whole chain, which is why structural inspection is slow, lit, and systematic.',
      'The pilot moves the aircraft around three axes, shown in the illustration: the ailerons roll it around the longitudinal axis, the elevator pitches it around the lateral axis, and the rudder yaws it around the vertical axis. Secondary controls — flaps, slats, spoilers and trim — change lift, drag and balance. Controls reach the surfaces by cables and pulleys, by pushrods, by hydraulic actuators, or by fly-by-wire signals, and after any work they must be rigged: correct travel, correct direction, correct tension, and free movement with no interference.',
      'Hydraulics give the muscle. By Pascal\u2019s law, pressure applied to a confined fluid is transmitted equally in all directions, so a pump, a reservoir, lines, valves and an actuator can move a heavy gear or control surface with force no cable could match. Pneumatics do similar work with compressed air or nitrogen where less force is needed. The landing gear absorbs the landing through an oleo strut — air and oil working together — and the brakes and tires finish the stop; all three are inspected as one safety system, not as separate parts.',
      'The supporting systems protect the flight. The fuel system stores and delivers clean fuel — and water or contamination in a sample is a finding, never a detail. Ice and rain protection keeps wings, propellers, intakes and windshields clear. Fire protection detects and extinguishes in the zones where fire can start. On pressurized aircraft, the cabin atmosphere system holds a safe pressure and temperature as the aircraft climbs. Each system has its own logic, but the maintenance logic is one: know the normal state, inspect against it, and treat every abnormal finding as a defect until the approved data says otherwise.',
    ],
    keyPoints: [
      'Follow the load path: skin, ribs, spars, frames. Damage on the path is structural damage — inspect with light, time and the manual.',
      'Know the five stresses — tension, compression, bending, torsion, shear — and what each one does to a member.',
      'Primary controls: ailerons roll, elevator pitches, rudder yaws. After any control work: rigging, travel, direction and freedom of movement are checked, every time.',
      'Hydraulics multiply force through confined fluid (Pascal\u2019s law). Wrong fluid, low fluid or a chafed line is a system defect, not a top-up item.',
      'Gear, brakes and tires are one system. A worn tire, a weak brake or a low oleo can each turn a normal landing into an accident.',
      'Fuel contamination — water, dirt, wrong grade — grounds the aircraft. Drain, sample, and never sign past it.',
      'Corrosion is the silent structural defect: find it early, treat it by the book, and record it.',
    ],
    readOriginal:
      "This Compass is a guide, not the source. The required reading for this subject is the official material: Transport Canada's Study and Reference Guide for the Aircraft Maintenance Engineer licence (TP 14038E), Airframe topic list, and the FAA Aviation Maintenance Technician Handbook — Airframe (FAA-H-8083-31B), which covers structures, flight controls, hydraulics, landing gear and the airframe systems in full detail. The FAA handbook is free in the Hangar 101 Library.",
    illustration: 'flight-controls',
    illustrationCaption:
      'The three axes and the primary controls: ailerons roll, elevator pitches, rudder yaws. Original illustration by Hangar 101.',
  },
  pt: {
    whatIs:
      'Airframe (Estrutura e Sistemas da Aeronave) é a matéria da aeronave em si: a estrutura que carrega as cargas e os sistemas instalados nela. Cobre a fuselagem, as asas e a cauda; os controles de voo que movem a aeronave em torno dos seus três eixos; e os sistemas da célula — hidráulico e pneumático, trem de pouso, combustível, proteção contra gelo e chuva, proteção contra fogo e atmosfera da cabine. Se Práticas Padrão é como o trabalho correto é feito, Airframe é aquilo sobre o que o trabalho é feito.',
    whatFor:
      'A célula recebe todas as cargas do voo — sustentação, peso, tração, arrasto e os impactos do pouso — e precisa manter forma e resistência por décadas de ciclos. Os sistemas dentro dela movem as superfícies de comando, recolhem e baixam o trem, alimentam os motores e protegem quem está a bordo. O técnico com a Licença M certifica essa estrutura e esses sistemas. Entender como as cargas viajam pela estrutura, e como cada sistema é construído e como falha, é o que permite inspecionar com julgamento — e não só olhar.',
    howWorks: [
      'Comece pela estrutura. As cargas do ar entram pelo revestimento e viajam por nervuras, longarinas principais (spars), cavernas e longarinas até a célula inteira — esse caminho é o caminho de carga (load path), e cada membro dele importa. As estruturas são construídas como cascas monocoque ou semimonocoque, e enfrentam cinco esforços básicos: tração, compressão, flexão, torção e cisalhamento. Dano em qualquer ponto do caminho de carga — amassado, trinca, corrosão, rebite solto — enfraquece a cadeia inteira; por isso a inspeção estrutural é lenta, bem iluminada e sistemática.',
      'O piloto move a aeronave em torno de três eixos, mostrados na ilustração: os ailerons fazem a rolagem em torno do eixo longitudinal, o profundor faz a arfagem em torno do eixo lateral, e o leme faz a guinada em torno do eixo vertical. Os comandos secundários — flaps, slats, spoilers e compensadores (trim) — mudam sustentação, arrasto e equilíbrio. Os comandos chegam às superfícies por cabos e polias, por hastes (pushrods), por atuadores hidráulicos ou por sinais fly-by-wire; depois de qualquer serviço, eles precisam de regulagem (rigging): curso correto, sentido correto, tensão correta e movimento livre, sem interferência.',
      'O sistema hidráulico fornece a força. Pela lei de Pascal, a pressão aplicada a um fluido confinado se transmite igualmente em todas as direções — assim, bomba, reservatório, linhas, válvulas e um atuador movem um trem pesado ou uma superfície de comando com uma força que cabo nenhum igualaria. O pneumático faz trabalho parecido com ar comprimido ou nitrogênio, onde se precisa de menos força. O trem de pouso absorve o pouso pelo amortecedor óleo-pneumático (oleo strut) — ar e óleo trabalhando juntos — e freios e pneus completam a parada; os três são inspecionados como um sistema só de segurança, não como peças separadas.',
      'Os sistemas de apoio protegem o voo. O sistema de combustível armazena e entrega combustível limpo — e água ou contaminação numa amostra é uma pane registrada, nunca um detalhe. A proteção contra gelo e chuva mantém asas, hélices, tomadas de ar e para-brisas limpos. A proteção contra fogo detecta e extingue nas zonas onde o fogo pode começar. Em aeronaves pressurizadas, o sistema de atmosfera da cabine mantém pressão e temperatura seguras enquanto a aeronave sobe. Cada sistema tem sua lógica, mas a lógica da manutenção é uma só: conheça o estado normal, inspecione contra ele e trate todo achado anormal como defeito até os dados aprovados dizerem o contrário.',
    ],
    keyPoints: [
      'Siga o caminho de carga: revestimento, nervuras, spars, cavernas. Dano no caminho é dano estrutural — inspecione com luz, tempo e o manual.',
      'Conheça os cinco esforços — tração, compressão, flexão, torção, cisalhamento — e o que cada um faz com um membro.',
      'Comandos primários: aileron rola, profundor arfa, leme guina. Depois de qualquer serviço em comandos: regulagem, curso, sentido e liberdade de movimento são conferidos, sempre.',
      'O hidráulico multiplica força por fluido confinado (lei de Pascal). Fluido errado, fluido baixo ou linha roçada é defeito do sistema, não item de completar nível.',
      'Trem, freios e pneus são um sistema só. Pneu gasto, freio fraco ou amortecedor baixo — cada um pode transformar um pouso normal em acidente.',
      'Contaminação de combustível — água, sujeira, tipo errado — segura a aeronave no chão. Drene, tire amostra e nunca assine por cima.',
      'Corrosão é o defeito estrutural silencioso: ache cedo, trate pelo manual e registre.',
    ],
    readOriginal:
      'Esta Bússola é um guia, não a fonte. A leitura obrigatória desta matéria é o material oficial: o Study and Reference Guide da Transport Canada para a licença de Aircraft Maintenance Engineer (TP 14038E), lista de tópicos de Airframe, e o FAA Aviation Maintenance Technician Handbook — Airframe (FAA-H-8083-31B), que cobre estruturas, controles de voo, hidráulico, trem de pouso e os sistemas da célula em detalhes. O handbook da FAA está grátis na Biblioteca do Hangar 101.',
    illustration: 'flight-controls',
    illustrationCaption:
      'Os três eixos e os comandos primários: aileron rola, profundor arfa, leme guina. Ilustração original do Hangar 101.',
  },
  es: {
    whatIs:
      'Airframe (Estructura y Sistemas de la Aeronave) es la materia de la aeronave en sí: la estructura que soporta las cargas y los sistemas instalados en ella. Cubre el fuselaje, las alas y la cola; los controles de vuelo que mueven la aeronave alrededor de sus tres ejes; y los sistemas de la célula — hidráulico y neumático, tren de aterrizaje, combustible, protección contra hielo y lluvia, protección contra fuego y atmósfera de cabina. Si Prácticas Estándar es cómo se hace el trabajo correcto, Airframe es aquello sobre lo que se hace el trabajo.',
    whatFor:
      'La célula recibe todas las cargas del vuelo — sustentación, peso, tracción, resistencia y los impactos del aterrizaje — y debe mantener su forma y resistencia durante décadas de ciclos. Los sistemas en su interior mueven las superficies de mando, extienden y retraen el tren, alimentan los motores y protegen a las personas a bordo. El técnico con Licencia M certifica esta estructura y estos sistemas. Entender cómo viajan las cargas por la estructura, y cómo está construido cada sistema y cómo falla, es lo que permite inspeccionar con criterio — y no solo mirar.',
    howWorks: [
      'Empieza por la estructura. Las cargas del aire entran por el revestimiento y viajan por costillas, largueros principales (spars), cuadernas y larguerillos hasta toda la célula — ese camino es la ruta de carga (load path), y cada miembro de ella importa. Las estructuras se construyen como cascos monocasco o semimonocasco, y enfrentan cinco esfuerzos básicos: tracción, compresión, flexión, torsión y cizallamiento. Un daño en cualquier punto de la ruta de carga — abolladura, grieta, corrosión, remache flojo — debilita toda la cadena; por eso la inspección estructural es lenta, bien iluminada y sistemática.',
      'El piloto mueve la aeronave alrededor de tres ejes, mostrados en la ilustración: los alerones producen el alabeo alrededor del eje longitudinal, el elevador el cabeceo alrededor del eje lateral, y el timón de dirección la guiñada alrededor del eje vertical. Los mandos secundarios — flaps, slats, spoilers y compensadores (trim) — cambian sustentación, resistencia y equilibrio. Los mandos llegan a las superficies por cables y poleas, por varillas (pushrods), por actuadores hidráulicos o por señales fly-by-wire; después de cualquier trabajo, necesitan reglaje (rigging): recorrido correcto, sentido correcto, tensión correcta y movimiento libre, sin interferencias.',
      'El sistema hidráulico aporta la fuerza. Por la ley de Pascal, la presión aplicada a un fluido confinado se transmite por igual en todas las direcciones — así, una bomba, un depósito, líneas, válvulas y un actuador mueven un tren pesado o una superficie de mando con una fuerza que ningún cable igualaría. El neumático hace un trabajo parecido con aire comprimido o nitrógeno, donde se necesita menos fuerza. El tren de aterrizaje absorbe el aterrizaje con el amortiguador oleoneumático (oleo strut) — aire y aceite trabajando juntos — y los frenos y neumáticos completan la parada; los tres se inspeccionan como un solo sistema de seguridad, no como piezas separadas.',
      'Los sistemas de apoyo protegen el vuelo. El sistema de combustible almacena y entrega combustible limpio — y agua o contaminación en una muestra es un defecto registrado, nunca un detalle. La protección contra hielo y lluvia mantiene limpias alas, hélices, tomas de aire y parabrisas. La protección contra fuego detecta y extingue en las zonas donde el fuego puede empezar. En aeronaves presurizadas, el sistema de atmósfera de cabina mantiene una presión y temperatura seguras mientras la aeronave asciende. Cada sistema tiene su lógica, pero la lógica del mantenimiento es una sola: conoce el estado normal, inspecciona contra él y trata todo hallazgo anormal como defecto hasta que los datos aprobados digan lo contrario.',
    ],
    keyPoints: [
      'Sigue la ruta de carga: revestimiento, costillas, spars, cuadernas. Un daño en la ruta es daño estructural — inspecciona con luz, tiempo y el manual.',
      'Conoce los cinco esfuerzos — tracción, compresión, flexión, torsión, cizallamiento — y lo que cada uno hace a un miembro.',
      'Mandos primarios: el alerón alabea, el elevador cabecea, el timón guiña. Después de cualquier trabajo en mandos: reglaje, recorrido, sentido y libertad de movimiento se verifican, siempre.',
      'El hidráulico multiplica la fuerza por fluido confinado (ley de Pascal). Fluido equivocado, fluido bajo o una línea rozada es un defecto del sistema, no un ítem de rellenar.',
      'Tren, frenos y neumáticos son un solo sistema. Un neumático gastado, un freno débil o un amortiguador bajo pueden convertir un aterrizaje normal en un accidente.',
      'La contaminación del combustible — agua, suciedad, grado equivocado — deja la aeronave en tierra. Drena, toma muestra y nunca firmes por encima.',
      'La corrosión es el defecto estructural silencioso: encuéntrala temprano, trátala según el manual y regístrala.',
    ],
    readOriginal:
      'Esta Brújula es una guía, no la fuente. La lectura obligatoria de esta materia es el material oficial: el Study and Reference Guide de Transport Canada para la licencia de Aircraft Maintenance Engineer (TP 14038E), lista de temas de Airframe, y el FAA Aviation Maintenance Technician Handbook — Airframe (FAA-H-8083-31B), que cubre estructuras, controles de vuelo, hidráulica, tren de aterrizaje y los sistemas de la célula en detalle. El manual de la FAA está gratis en la Biblioteca de Hangar 101.',
    illustration: 'flight-controls',
    illustrationCaption:
      'Los tres ejes y los mandos primarios: el alerón alabea, el elevador cabecea, el timón guiña. Ilustración original de Hangar 101.',
  },
};

const POWERPLANT_M: Record<Lang, CompassSubjectContent> = {
  en: {
    whatIs:
      'Powerplant is the subject of the engines and everything that keeps them running. It covers piston (reciprocating) engines and turbine engines; the systems that feed and control them — induction, fuel metering, ignition, starting, lubrication, cooling and exhaust; the propeller that turns engine power into thrust on piston and turboprop aircraft; and the inspection and operation of the whole installation.',
    whatFor:
      'The engine is the system with the least forgiveness. It works at high temperature, high speed and high load, in vibration, and a failure in flight removes the thrust the aircraft needs to stay in the air. The M licence holder inspects, maintains and certifies this installation. This subject exists so you understand what is happening inside the engine — because you cannot judge a sound, a temperature, a leak or a metal particle in the oil if you do not know the machine that produced it.',
    howWorks: [
      'The piston engine works on the four-stroke cycle in the illustration: intake draws the fuel-air mixture in, compression squeezes it, power — ignition burns it and pushes the piston down, the only stroke that makes power — and exhaust pushes the burned gases out. Two full turns of the crankshaft complete one cycle. Most aircraft piston engines are horizontally opposed, air-cooled, and fire their cylinders in a set order that keeps the engine balanced and smooth.',
      'The turbine engine works continuously instead of in strokes: the intake brings air in, the compressor squeezes it, fuel burns in the combustion section and adds energy, the turbine extracts part of that energy to drive the compressor, and the exhaust leaves at high speed. What the engine drives with the rest decides its name: a fan for the turbofan, a propeller through a reduction gearbox for the turboprop, a rotor for the turboshaft, or pure jet thrust for the turbojet.',
      'Around the core, every system has one job. Induction brings the air — and on a piston engine, carburetor ice can choke it even on a warm day. Fuel metering delivers the right mixture at every power setting, by carburetor or fuel injection. Ignition on a piston engine comes from engine-driven magnetos — two of them, with two spark plugs per cylinder, so one failure cannot stop the engine — and it keeps working with the aircraft electrical system off. Lubrication carries oil to every moving surface and carries away heat and debris; what the filter and the magnetic chip detectors catch tells you the health of the machine. Cooling, exhaust and starting complete the installation, and fire protection guards the nacelle.',
      'The propeller turns rotation into thrust by working as a rotating wing: each blade section is an airfoil, and its angle decides the bite of air it takes. A fixed-pitch propeller is a compromise; a constant-speed propeller uses a governor to hold the selected RPM as power and airspeed change, and feathering turns the blades edge-on to the airflow to cut drag after an engine failure. Inspection closes the subject: compression checks, borescope inspections, oil and filter analysis, and the discipline that any metal in the oil, any abnormal sound, any out-of-limit temperature is a defect to solve — never a noise to get used to.',
    ],
    keyPoints: [
      'Four strokes, one power stroke: intake, compression, power, exhaust — two crankshaft turns per cycle. Only the power stroke pushes.',
      'Turbine flow is continuous: intake, compression, combustion, turbine, exhaust. The turbine drives the compressor; the rest becomes thrust or shaft power.',
      'Dual ignition is safety, not duplication: two magnetos, two plugs per cylinder. A rough mag check is information — read it, do not just accept it.',
      'Carburetor ice can form in warm, humid air and choke the engine quietly. Know the conditions and the signs.',
      'Oil tells the truth: metal in the filter, the screen or on a chip detector means something inside is wearing or failing. Ground it and find out.',
      'A propeller is a rotating wing under high load: nicks, cracks and wrong blade angle are airworthiness defects, and feathering is the failed engine\u2019s drag brake.',
      'Temperatures and pressures have limits for a reason. An out-of-limit reading is a defect with a cause — find the cause before the next flight.',
    ],
    readOriginal:
      "This Compass is a guide, not the source. The required reading for this subject is the official material: Transport Canada's Study and Reference Guide for the Aircraft Maintenance Engineer licence (TP 14038E), Powerplant topic list, and the FAA Aviation Maintenance Technician Handbook — Powerplant (FAA-H-8083-32B), which covers piston and turbine engines, their systems, propellers and inspection in full detail. The FAA handbook is free in the Hangar 101 Library.",
    illustration: 'four-stroke',
    illustrationCaption:
      'The four-stroke cycle: intake, compression, power, exhaust. Only the power stroke makes power. Original illustration by Hangar 101.',
  },
  pt: {
    whatIs:
      'Powerplant (Grupo Motopropulsor) é a matéria dos motores e de tudo que os mantém funcionando. Cobre os motores a pistão (alternativos) e os motores a turbina; os sistemas que os alimentam e controlam — admissão, dosagem de combustível, ignição, partida, lubrificação, refrigeração e escapamento; a hélice, que transforma a potência do motor em tração nas aeronaves a pistão e turboélice; e a inspeção e a operação de toda a instalação.',
    whatFor:
      'O motor é o sistema com menos margem para erro. Ele trabalha em alta temperatura, alta rotação e alta carga, sob vibração — e uma falha em voo tira a tração de que a aeronave precisa para se manter no ar. O detentor da Licença M inspeciona, mantém e certifica essa instalação. Esta matéria existe para você entender o que acontece dentro do motor — porque não dá para julgar um ruído, uma temperatura, um vazamento ou uma partícula de metal no óleo sem conhecer a máquina que produziu aquilo.',
    howWorks: [
      'O motor a pistão trabalha no ciclo de quatro tempos da ilustração: a admissão puxa a mistura ar-combustível para dentro, a compressão a aperta, a explosão — a ignição queima a mistura e empurra o pistão para baixo, o único tempo que produz potência — e o escapamento empurra os gases queimados para fora. Duas voltas completas do virabrequim completam um ciclo. A maioria dos motores aeronáuticos a pistão é de cilindros opostos (boxer), refrigerada a ar, e dispara os cilindros numa ordem definida que mantém o motor equilibrado e suave.',
      'O motor a turbina trabalha de forma contínua, e não em tempos: a admissão traz o ar, o compressor o comprime, o combustível queima na seção de combustão e adiciona energia, a turbina extrai parte dessa energia para mover o compressor, e o escapamento sai em alta velocidade. O que o motor aciona com o restante decide o nome dele: um fan, no turbofan; uma hélice por uma caixa de redução, no turboélice; um rotor, no turboshaft; ou tração pura de jato, no turbojato.',
      'Em volta do núcleo, cada sistema tem um trabalho. A admissão traz o ar — e num motor a pistão, o gelo de carburador pode estrangulá-la mesmo num dia quente. A dosagem de combustível entrega a mistura certa em cada regime de potência, por carburador ou injeção. A ignição do motor a pistão vem de magnetos acionados pelo próprio motor — dois deles, com duas velas por cilindro, para uma falha não parar o motor — e continua funcionando com o sistema elétrico da aeronave desligado. A lubrificação leva óleo a cada superfície móvel e carrega embora calor e detritos; o que o filtro e os detectores magnéticos de limalha (chip detectors) capturam conta a saúde da máquina. Refrigeração, escapamento e partida completam a instalação, e a proteção contra fogo guarda a nacele.',
      'A hélice transforma rotação em tração trabalhando como uma asa giratória: cada seção da pá é um aerofólio, e o ângulo dela decide a mordida de ar que ela pega. A hélice de passo fixo é um compromisso; a de velocidade constante (passo variável) usa um governador para manter a RPM selecionada quando potência e velocidade mudam, e o embandeiramento (feathering) coloca as pás de perfil para o fluxo de ar, cortando o arrasto depois de uma falha de motor. A inspeção fecha a matéria: teste de compressão, inspeção boroscópica, análise de óleo e filtro, e a disciplina de que qualquer metal no óleo, qualquer ruído anormal, qualquer temperatura fora do limite é um defeito para resolver — nunca um barulho para se acostumar.',
    ],
    keyPoints: [
      'Quatro tempos, um só de potência: admissão, compressão, explosão, escapamento — duas voltas do virabrequim por ciclo. Só o tempo de explosão empurra.',
      'O fluxo da turbina é contínuo: admissão, compressão, combustão, turbina, escapamento. A turbina move o compressor; o resto vira tração ou potência de eixo.',
      'Ignição dupla é segurança, não duplicação: dois magnetos, duas velas por cilindro. Um teste de magneto áspero é informação — leia, não apenas aceite.',
      'Gelo de carburador pode se formar em ar quente e úmido e estrangular o motor em silêncio. Conheça as condições e os sinais.',
      'O óleo conta a verdade: metal no filtro, na tela ou num chip detector significa que algo lá dentro está desgastando ou falhando. Segure a aeronave e descubra.',
      'A hélice é uma asa giratória sob alta carga: mossas, trincas e ângulo errado de pá são defeitos de aeronavegabilidade, e o embandeiramento é o freio de arrasto do motor falhado.',
      'Temperaturas e pressões têm limites por um motivo. Uma indicação fora do limite é um defeito com uma causa — ache a causa antes do próximo voo.',
    ],
    readOriginal:
      'Esta Bússola é um guia, não a fonte. A leitura obrigatória desta matéria é o material oficial: o Study and Reference Guide da Transport Canada para a licença de Aircraft Maintenance Engineer (TP 14038E), lista de tópicos de Powerplant, e o FAA Aviation Maintenance Technician Handbook — Powerplant (FAA-H-8083-32B), que cobre motores a pistão e a turbina, seus sistemas, hélices e inspeção em detalhes. O handbook da FAA está grátis na Biblioteca do Hangar 101.',
    illustration: 'four-stroke',
    illustrationCaption:
      'O ciclo de quatro tempos: admissão, compressão, explosão, escapamento. Só o tempo de explosão produz potência. Ilustração original do Hangar 101.',
  },
  es: {
    whatIs:
      'Powerplant (Grupo Motopropulsor) es la materia de los motores y de todo lo que los mantiene funcionando. Cubre los motores de pistón (alternativos) y los motores de turbina; los sistemas que los alimentan y controlan — admisión, dosificación de combustible, encendido, arranque, lubricación, refrigeración y escape; la hélice, que convierte la potencia del motor en tracción en las aeronaves de pistón y turbohélice; y la inspección y operación de toda la instalación.',
    whatFor:
      'El motor es el sistema con menos margen de error. Trabaja a alta temperatura, alta velocidad y alta carga, bajo vibración — y una falla en vuelo elimina el empuje que la aeronave necesita para mantenerse en el aire. El titular de la Licencia M inspecciona, mantiene y certifica esta instalación. Esta materia existe para que entiendas lo que ocurre dentro del motor — porque no puedes juzgar un ruido, una temperatura, una fuga o una partícula de metal en el aceite sin conocer la máquina que lo produjo.',
    howWorks: [
      'El motor de pistón trabaja en el ciclo de cuatro tiempos de la ilustración: la admisión introduce la mezcla aire-combustible, la compresión la aprieta, la explosión — el encendido quema la mezcla y empuja el pistón hacia abajo, el único tiempo que produce potencia — y el escape expulsa los gases quemados. Dos vueltas completas del cigüeñal completan un ciclo. La mayoría de los motores aeronáuticos de pistón son de cilindros opuestos (bóxer), refrigerados por aire, y disparan sus cilindros en un orden definido que mantiene el motor equilibrado y suave.',
      'El motor de turbina trabaja de forma continua, no por tiempos: la admisión trae el aire, el compresor lo comprime, el combustible arde en la sección de combustión y añade energía, la turbina extrae parte de esa energía para mover el compresor, y el escape sale a alta velocidad. Lo que el motor acciona con el resto decide su nombre: un fan, en el turbofan; una hélice mediante una caja reductora, en el turbohélice; un rotor, en el turboeje; o empuje puro de chorro, en el turborreactor.',
      'Alrededor del núcleo, cada sistema tiene un trabajo. La admisión trae el aire — y en un motor de pistón, el hielo de carburador puede estrangularla incluso en un día cálido. La dosificación de combustible entrega la mezcla correcta en cada régimen de potencia, por carburador o inyección. El encendido del motor de pistón viene de magnetos accionados por el propio motor — dos, con dos bujías por cilindro, para que una falla no detenga el motor — y sigue funcionando con el sistema eléctrico de la aeronave apagado. La lubricación lleva aceite a cada superficie móvil y se lleva el calor y los residuos; lo que el filtro y los detectores magnéticos de virutas (chip detectors) capturan cuenta la salud de la máquina. Refrigeración, escape y arranque completan la instalación, y la protección contra fuego guarda la góndola.',
      'La hélice convierte la rotación en tracción trabajando como un ala giratoria: cada sección de la pala es un perfil aerodinámico, y su ángulo decide la mordida de aire que toma. La hélice de paso fijo es un compromiso; la de velocidad constante usa un gobernador para mantener las RPM seleccionadas cuando cambian la potencia y la velocidad, y la puesta en bandera (feathering) coloca las palas de perfil al flujo de aire, cortando la resistencia tras una falla de motor. La inspección cierra la materia: pruebas de compresión, inspecciones boroscópicas, análisis de aceite y filtro, y la disciplina de que cualquier metal en el aceite, cualquier ruido anormal, cualquier temperatura fuera de límite es un defecto por resolver — nunca un ruido al que acostumbrarse.',
    ],
    keyPoints: [
      'Cuatro tiempos, uno solo de potencia: admisión, compresión, explosión, escape — dos vueltas del cigüeñal por ciclo. Solo el tiempo de explosión empuja.',
      'El flujo de la turbina es continuo: admisión, compresión, combustión, turbina, escape. La turbina mueve el compresor; el resto se vuelve empuje o potencia de eje.',
      'El encendido doble es seguridad, no duplicación: dos magnetos, dos bujías por cilindro. Una prueba de magneto áspera es información — léela, no la aceptes sin más.',
      'El hielo de carburador puede formarse en aire cálido y húmedo y estrangular el motor en silencio. Conoce las condiciones y las señales.',
      'El aceite dice la verdad: metal en el filtro, la malla o un chip detector significa que algo dentro se está desgastando o fallando. Deja la aeronave en tierra y descúbrelo.',
      'La hélice es un ala giratoria bajo alta carga: muescas, grietas y un ángulo de pala equivocado son defectos de aeronavegabilidad, y la puesta en bandera es el freno de resistencia del motor fallado.',
      'Las temperaturas y presiones tienen límites por una razón. Una indicación fuera de límite es un defecto con una causa — encuentra la causa antes del próximo vuelo.',
    ],
    readOriginal:
      'Esta Brújula es una guía, no la fuente. La lectura obligatoria de esta materia es el material oficial: el Study and Reference Guide de Transport Canada para la licencia de Aircraft Maintenance Engineer (TP 14038E), lista de temas de Powerplant, y el FAA Aviation Maintenance Technician Handbook — Powerplant (FAA-H-8083-32B), que cubre motores de pistón y de turbina, sus sistemas, hélices e inspección en detalle. El manual de la FAA está gratis en la Biblioteca de Hangar 101.',
    illustration: 'four-stroke',
    illustrationCaption:
      'El ciclo de cuatro tiempos: admisión, compresión, explosión, escape. Solo el tiempo de explosión produce potencia. Ilustración original de Hangar 101.',
  },
};

// ---------------------------------------------------------------------
// Onda REGS (30/nov/2026) — CARs e Standards, os dois assuntos do
// mundo REGS (gate compartilhado 'regs.core', o passe REGS).
// Texto 100% original nosso, no mesmo padrão do piloto e da onda 1.
// Fontes nomeadas em "Leia o original": os próprios CARs (Partes I,
// II, IV, V, VI e VII) e os Standards / Airworthiness Manual — lei e
// documentos públicos da Transport Canada. Sem paralelo da FAA: o
// regulamento de outro país não substitui a lei canadense, e o texto
// diz isso abertamente.
// Ilustração: CARs ganha o diagrama original da hierarquia de três
// níveis (Act → CARs → Standards) — é O conceito do assunto.
// Standards NÃO ganha ilustração, por decisão registrada: 29 tópicos
// virariam uma parede de caixas (enfeite, não esclarecimento) — vale
// a régua do levantamento ("ilustrar só quando esclarece").
// O tópico 34.0 do guia é placeholder reservado "(N/A)": o assunto
// Standards trata dele com honestidade, sem inventar conteúdo.
// ---------------------------------------------------------------------

const CARS_REGS: Record<Lang, CompassSubjectContent> = {
  en: {
    whatIs:
      'The Canadian Aviation Regulations — the CARs — are the law of Canadian aviation. They are regulations made under the Aeronautics Act, and they govern everything from how an aircraft is registered to who may certify its maintenance. For the AME exam, the REGS study guide takes the parts of the CARs that govern maintenance work and organizes them into six topic groups: general provisions and interpretation, aircraft identification and registration, personnel licensing and training, airworthiness, general operating and flight rules, and commercial air services.',
    whatFor:
      'Every signature an AME makes exists inside this law. Your licence, your privilege to certify a maintenance release, the operator\'s duty to keep its aircraft airworthy — none of it is custom or company habit; all of it is written here. This subject exists so you know where each duty lives, who it binds, and how the parts fit together. A technician who knows the structure of the CARs can find the rule for a new situation; a technician who memorized answers cannot.',
    howWorks: [
      'The system has three levels. At the top, the Aeronautics Act is the statute passed by Parliament; it gives the Minister of Transport the power to make regulations. Under it sit the CARs themselves, organized in Parts — the Parts that govern maintenance work run from general provisions to commercial air services. Under the Parts sit the Standards: documents incorporated by reference into the regulations that spell out how compliance is achieved. The division of labour is the key idea of this subject: the regulation says WHAT must be done and WHO is responsible; the standard says HOW it is done. A standard named in a regulation is not advice — it is mandatory, with the same force as the regulation itself.',
      'The exam\'s six groups follow the CARs in their own order. It starts with interpretation: the definitions in the general provisions govern every other Part, so a word like “airworthy” or “maintenance” means exactly what the regulation says it means, everywhere. Next come aircraft identification and registration — marks, the certificate of registration, and the rules for leased aircraft. Then personnel licensing: this is where your own licence lives — the AME categories and ratings, what each rating lets you certify, and the training behind them. The fourth group, airworthiness, covers the design and the continuing state of the aircraft: an aircraft flies only with a valid flight authority, and only while it is maintained and kept airworthy.',
      'The last two groups connect the law to daily operations. The general operating and flight rules set duties that maintenance feels directly — equipment that must be installed and serviceable, defects that must be dealt with before flight. Commercial air services raise the level again: an air operator must run an approved maintenance system, with a maintenance control system, technical records, and work performed and certified inside an approved organization. Running through all of it is enforcement: the CARs are law, a signature under them is a legal act, and a contravention can be answered with fines or with the loss of the licence itself.',
    ],
    keyPoints: [
      'Three levels, one law: Aeronautics Act → CARs → Standards. Standards incorporated by reference are mandatory, not guidance.',
      'The regulation says what and who; the standard says how. When the two seem to conflict, the regulation governs.',
      'Definitions rule everything: read the general provisions first — a defined word keeps its meaning in every Part.',
      'Your licence lives in the CARs: categories, ratings and the privilege to certify are legal grants, not employer permissions.',
      'No valid flight authority and no airworthy state, no flight — airworthiness is a legal condition, not just a technical one.',
      'A signature under the CARs is a legal act. Certify only what the regulations let you certify, and only what you know was done.',
    ],
    readOriginal:
      'This Compass is a guide, not the source. The required reading for this subject is the law itself: the Canadian Aviation Regulations, Parts I, II, IV, V, VI and VII, published free by Transport Canada and on the Justice Laws website, studied in the order of the REGS topic list (1.0 to 6.0) of Transport Canada\'s Study and Reference Guide for the Aircraft Maintenance Engineer licence (TP 14038E). Unlike the technical subjects, this one has no FAA parallel: another country\'s regulations cannot substitute for Canadian law.',
    illustration: 'cars-hierarchy',
    illustrationCaption:
      'The three levels of the Canadian system: the Act creates the power, the regulations state the duties, the standards state the method. Original illustration by Hangar 101.',
  },
  pt: {
    whatIs:
      'Os Canadian Aviation Regulations — os CARs — são a lei da aviação canadense. São regulamentos feitos sob a Aeronautics Act (a lei aeronáutica do Canadá) e regem tudo, do registro de uma aeronave a quem pode certificar a manutenção dela. Para a prova de AME, o guia de estudos do REGS pega as partes dos CARs que regem o trabalho de manutenção e as organiza em seis grupos de tópicos: disposições gerais e interpretação, identificação e registro de aeronaves, licenciamento e treinamento de pessoal, aeronavegabilidade, regras gerais de operação e de voo, e serviços aéreos comerciais.',
    whatFor:
      'Toda assinatura de um AME existe dentro desta lei. Sua licença, seu privilégio de certificar uma liberação de manutenção (maintenance release), o dever do operador de manter as aeronaves aeronavegáveis — nada disso é costume ou hábito de empresa; está tudo escrito aqui. Esta matéria existe para você saber onde cada dever mora, quem ele obriga e como as partes se encaixam. O técnico que conhece a estrutura dos CARs encontra a regra para uma situação nova; o que decorou respostas, não.',
    howWorks: [
      'O sistema tem três níveis. No topo, a Aeronautics Act é a lei aprovada pelo Parlamento; ela dá ao Ministro dos Transportes o poder de fazer regulamentos. Abaixo dela ficam os próprios CARs, organizados em Partes — as Partes que regem o trabalho de manutenção vão das disposições gerais aos serviços aéreos comerciais. Abaixo das Partes ficam os Standards (padrões): documentos incorporados por referência aos regulamentos, que detalham como a conformidade é alcançada. A divisão de trabalho é a ideia-chave desta matéria: o regulamento diz O QUE deve ser feito e QUEM é o responsável; o padrão diz COMO se faz. Um padrão nomeado num regulamento não é conselho — é obrigatório, com a mesma força do próprio regulamento.',
      'Os seis grupos da prova seguem os CARs na ordem deles. Começa pela interpretação: as definições das disposições gerais regem todas as outras Partes, então uma palavra como “aeronavegável” (airworthy) ou “manutenção” significa exatamente o que o regulamento diz que ela significa, em qualquer lugar. Depois vêm identificação e registro de aeronaves — marcas, o certificado de registro e as regras para aeronaves arrendadas. Em seguida, o licenciamento de pessoal: é aqui que mora a sua própria licença — as categorias e habilitações de AME, o que cada habilitação permite certificar e o treinamento por trás delas. O quarto grupo, aeronavegabilidade, cobre o projeto e o estado continuado da aeronave: uma aeronave só voa com uma autoridade de voo válida, e só enquanto for mantida e conservada aeronavegável.',
      'Os dois últimos grupos ligam a lei à operação diária. As regras gerais de operação e de voo criam deveres que a manutenção sente diretamente — equipamento que precisa estar instalado e operante, defeitos que precisam ser tratados antes do voo. Os serviços aéreos comerciais sobem o nível de novo: um operador aéreo precisa rodar um sistema de manutenção aprovado, com sistema de controle de manutenção, registros técnicos e trabalho executado e certificado dentro de uma organização aprovada. Atravessando tudo isso está a fiscalização: os CARs são lei, uma assinatura sob eles é um ato jurídico, e uma infração pode ser respondida com multas ou com a perda da própria licença.',
    ],
    keyPoints: [
      'Três níveis, uma lei só: Aeronautics Act → CARs → Standards. Padrão incorporado por referência é obrigatório, não orientação.',
      'O regulamento diz o quê e quem; o padrão diz como. Quando os dois parecem conflitar, quem manda é o regulamento.',
      'Definição manda em tudo: leia as disposições gerais primeiro — palavra definida mantém o significado em todas as Partes.',
      'Sua licença mora nos CARs: categorias, habilitações e o privilégio de certificar são concessões legais, não permissões do empregador.',
      'Sem autoridade de voo válida e sem estado aeronavegável, não há voo — aeronavegabilidade é condição jurídica, não só técnica.',
      'Assinatura sob os CARs é ato jurídico. Certifique só o que o regulamento permite certificar, e só o que você sabe que foi feito.',
    ],
    readOriginal:
      'Esta Bússola é um guia, não a fonte. A leitura obrigatória desta matéria é a própria lei: os Canadian Aviation Regulations, Partes I, II, IV, V, VI e VII, publicados gratuitamente pela Transport Canada e no site Justice Laws, estudados na ordem da lista de tópicos do REGS (1.0 a 6.0) do Study and Reference Guide da Transport Canada para a licença de Aircraft Maintenance Engineer (TP 14038E). Diferente das matérias técnicas, esta não tem paralelo da FAA: o regulamento de outro país não substitui a lei canadense.',
    illustration: 'cars-hierarchy',
    illustrationCaption:
      'Os três níveis do sistema canadense: a lei cria o poder, os regulamentos declaram os deveres, os padrões declaram o método. Ilustração original do Hangar 101.',
  },
  es: {
    whatIs:
      'Los Canadian Aviation Regulations — los CARs — son la ley de la aviación canadiense. Son reglamentos dictados bajo la Aeronautics Act (la ley aeronáutica de Canadá) y rigen todo, desde cómo se registra una aeronave hasta quién puede certificar su mantenimiento. Para el examen de AME, la guía de estudio de REGS toma las partes de los CARs que rigen el trabajo de mantenimiento y las organiza en seis grupos de temas: disposiciones generales e interpretación, identificación y registro de aeronaves, licencias y formación del personal, aeronavegabilidad, reglas generales de operación y de vuelo, y servicios aéreos comerciales.',
    whatFor:
      'Toda firma de un AME existe dentro de esta ley. Tu licencia, tu privilegio de certificar una liberación de mantenimiento (maintenance release), el deber del operador de mantener sus aeronaves aeronavegables — nada de eso es costumbre ni hábito de empresa; todo está escrito aquí. Esta materia existe para que sepas dónde vive cada deber, a quién obliga y cómo encajan las partes. El técnico que conoce la estructura de los CARs encuentra la regla para una situación nueva; el que memorizó respuestas, no.',
    howWorks: [
      'El sistema tiene tres niveles. Arriba, la Aeronautics Act es la ley aprobada por el Parlamento; le da al Ministro de Transporte el poder de dictar reglamentos. Debajo están los propios CARs, organizados en Partes — las Partes que rigen el trabajo de mantenimiento van desde las disposiciones generales hasta los servicios aéreos comerciales. Debajo de las Partes están los Standards (estándares): documentos incorporados por referencia a los reglamentos, que detallan cómo se logra el cumplimiento. La división del trabajo es la idea clave de esta materia: el reglamento dice QUÉ debe hacerse y QUIÉN es el responsable; el estándar dice CÓMO se hace. Un estándar nombrado en un reglamento no es un consejo — es obligatorio, con la misma fuerza que el propio reglamento.',
      'Los seis grupos del examen siguen a los CARs en su propio orden. Empieza por la interpretación: las definiciones de las disposiciones generales rigen todas las demás Partes, así que una palabra como “aeronavegable” (airworthy) o “mantenimiento” significa exactamente lo que el reglamento dice que significa, en todas partes. Después vienen identificación y registro de aeronaves — marcas, el certificado de registro y las reglas para aeronaves arrendadas. Luego, las licencias del personal: aquí vive tu propia licencia — las categorías y habilitaciones de AME, lo que cada habilitación permite certificar y la formación detrás de ellas. El cuarto grupo, aeronavegabilidad, cubre el diseño y el estado continuado de la aeronave: una aeronave solo vuela con una autoridad de vuelo válida, y solo mientras se mantenga aeronavegable.',
      'Los dos últimos grupos conectan la ley con la operación diaria. Las reglas generales de operación y de vuelo crean deberes que el mantenimiento siente directamente — equipo que debe estar instalado y operativo, defectos que deben tratarse antes del vuelo. Los servicios aéreos comerciales suben el nivel otra vez: un operador aéreo debe llevar un sistema de mantenimiento aprobado, con sistema de control de mantenimiento, registros técnicos y trabajo ejecutado y certificado dentro de una organización aprobada. Atravesando todo está la fiscalización: los CARs son ley, una firma bajo ellos es un acto jurídico, y una infracción puede responderse con multas o con la pérdida de la propia licencia.',
    ],
    keyPoints: [
      'Tres niveles, una sola ley: Aeronautics Act → CARs → Standards. Un estándar incorporado por referencia es obligatorio, no una orientación.',
      'El reglamento dice qué y quién; el estándar dice cómo. Cuando ambos parecen chocar, manda el reglamento.',
      'Las definiciones lo rigen todo: lee primero las disposiciones generales — una palabra definida mantiene su significado en todas las Partes.',
      'Tu licencia vive en los CARs: categorías, habilitaciones y el privilegio de certificar son concesiones legales, no permisos del empleador.',
      'Sin autoridad de vuelo válida y sin estado aeronavegable, no hay vuelo — la aeronavegabilidad es una condición jurídica, no solo técnica.',
      'Una firma bajo los CARs es un acto jurídico. Certifica solo lo que el reglamento te permite certificar, y solo lo que sabes que se hizo.',
    ],
    readOriginal:
      'Esta Brújula es una guía, no la fuente. La lectura obligatoria de esta materia es la propia ley: los Canadian Aviation Regulations, Partes I, II, IV, V, VI y VII, publicados gratis por Transport Canada y en el sitio Justice Laws, estudiados en el orden de la lista de temas de REGS (1.0 a 6.0) del Study and Reference Guide de Transport Canada para la licencia de Aircraft Maintenance Engineer (TP 14038E). A diferencia de las materias técnicas, esta no tiene paralelo de la FAA: el reglamento de otro país no sustituye a la ley canadiense.',
    illustration: 'cars-hierarchy',
    illustrationCaption:
      'Los tres niveles del sistema canadiense: la ley crea el poder, los reglamentos declaran los deberes, los estándares declaran el método. Ilustración original de Hangar 101.',
  },
};

const STANDARDS_REGS: Record<Lang, CompassSubjectContent> = {
  en: {
    whatIs:
      'The Standards are the second layer of the Canadian system: the documents that turn the duties of the CARs into working method. Where a regulation states what must be achieved, its standard states how — the procedures, the criteria and the records that prove it. For the AME exam, the REGS study guide organizes the standards into topic groups 7.0 to 35.0: a complete tour of the maintenance system, from aircraft registration and airworthiness directives to licensing, approved maintenance organizations, and the daily rules of inspection, parts, records and release.',
    whatFor:
      'This is the layer you will actually work to, every day. The CARs give you a licence and a duty; the standards tell you how maintenance is performed, how it is recorded, who may certify it, and what makes a part, a repair or an organization acceptable. Most of what an examiner can ask about real hangar life — and most of what an auditor will check in real hangar life — lives in this layer. Knowing the standards is the difference between doing work and doing certifiable work.',
    howWorks: [
      'A standard becomes law by incorporation: the regulation names it, and from that moment its text binds like the regulation itself. The airworthiness standards live mainly in Transport Canada\'s Airworthiness Manual — the chapters behind these exam topics cover licensing, organizations and maintenance. The topic list is long because the system is complete: it starts with the supporting machinery — registration (7.0), airworthiness directives (8.0), the AME licensing standard (9.0) and the approved maintenance organization, the AMO (10.0) — and then moves to the work itself.',
      'The middle topics are the grammar of maintenance. Performance of work, inspection and maintenance schedules define how tasks are done and when; out-of-phase items are the tasks with their own intervals, tracked apart so they are never swallowed by the regular cycle. Around the work sit its boundaries: elementary work is the short list of simple tasks that may be done outside the licensing system, while specialized maintenance — work like welding and certain testing — may only be performed and certified inside approved capability. Parts have their own discipline: identification, borrowed parts, used parts and life-limited parts each carry rules, because a part without identity and history is not a part you may install.',
      'The last topics are about proof. Modifications and repairs must follow approved design data — the type certificate and supplemental type certificates are the design\'s legal identity. Technical records are the aircraft\'s memory: what was done, when, by whom, and what life remains on its limited parts. Weight and balance must be re-established when maintenance changes them. And the maintenance release closes every job: the signed certification that the work was performed in accordance with the applicable standards. One honest note on the list itself: topic 34.0 is a reserved placeholder in the guide — it carries no content, and there is nothing to study under it. Topic 35.0, general knowledge, exists to test the whole map at once.',
    ],
    keyPoints: [
      'Standards are law, not guidance: incorporated by reference, they bind exactly like the regulation that names them.',
      'The maintenance release is the legal finish of every job — no release, no flight, whatever the wrenching looked like.',
      'Records are part of the work. In this system, what is not recorded was not done.',
      'A part needs identity and traceability: no paperwork, no installation — borrowed and used parts included.',
      'Life limits are hard stops: a life-limited part comes off at its limit, and the records are what prove the count.',
      'Know the boundaries of the work: elementary, regular and specialized maintenance decide who may do it — and who may certify it.',
    ],
    readOriginal:
      'This Compass is a guide, not the source. The required reading for this subject is the standards themselves: the Airworthiness Manual chapters and the standards behind topic groups 7.0 to 35.0 of the REGS list in Transport Canada\'s Study and Reference Guide for the Aircraft Maintenance Engineer licence (TP 14038E), read together with the CARs they support — both published free by Transport Canada. Topic 34.0 is reserved in that list and has no content to read.',
  },
  pt: {
    whatIs:
      'Os Standards (padrões) são a segunda camada do sistema canadense: os documentos que transformam os deveres dos CARs em método de trabalho. Onde um regulamento declara o que deve ser alcançado, o padrão dele declara como — os procedimentos, os critérios e os registros que provam. Para a prova de AME, o guia de estudos do REGS organiza os padrões em grupos de tópicos de 7.0 a 35.0: um tour completo pelo sistema de manutenção, do registro de aeronaves e das diretivas de aeronavegabilidade ao licenciamento, às organizações de manutenção aprovadas e às regras diárias de inspeção, peças, registros e liberação.',
    whatFor:
      'É nesta camada que você vai realmente trabalhar, todo dia. Os CARs te dão uma licença e um dever; os padrões dizem como a manutenção é executada, como é registrada, quem pode certificá-la e o que torna uma peça, um reparo ou uma organização aceitáveis. A maior parte do que um examinador pode perguntar sobre a vida real de hangar — e do que um auditor vai conferir na vida real de hangar — mora nesta camada. Conhecer os padrões é a diferença entre fazer serviço e fazer serviço certificável.',
    howWorks: [
      'Um padrão vira lei por incorporação: o regulamento o nomeia, e daquele momento em diante o texto dele obriga igual ao próprio regulamento. Os padrões de aeronavegabilidade moram principalmente no Airworthiness Manual da Transport Canada — os capítulos por trás destes tópicos da prova cobrem licenciamento, organizações e manutenção. A lista de tópicos é longa porque o sistema é completo: ela começa pela máquina de apoio — registro (7.0), diretivas de aeronavegabilidade (8.0), o padrão de licenciamento de AME (9.0) e a organização de manutenção aprovada, a AMO (10.0) — e depois passa ao trabalho em si.',
      'Os tópicos do meio são a gramática da manutenção. Execução do trabalho, inspeção e programas de manutenção (maintenance schedules) definem como as tarefas são feitas e quando; itens fora de fase (out-of-phase) são as tarefas com intervalos próprios, controladas à parte para nunca serem engolidas pelo ciclo regular. Em volta do trabalho ficam as fronteiras dele: trabalho elementar (elementary work) é a lista curta de tarefas simples que podem ser feitas fora do sistema de licenciamento, enquanto a manutenção especializada (specialized maintenance) — serviços como soldagem e certos ensaios — só pode ser executada e certificada dentro de capacidade aprovada. As peças têm disciplina própria: identificação, peças emprestadas (borrowed parts), peças usadas e peças de vida limitada (life-limited) carregam regras cada uma, porque uma peça sem identidade e sem histórico não é uma peça que você pode instalar.',
      'Os últimos tópicos são sobre prova. Modificações e reparos precisam seguir dados de projeto aprovados — o certificado de tipo e os certificados suplementares de tipo (STC) são a identidade jurídica do projeto. Os registros técnicos são a memória da aeronave: o que foi feito, quando, por quem, e quanta vida resta nas peças limitadas dela. Peso e balanceamento precisam ser restabelecidos quando a manutenção os altera. E a liberação de manutenção (maintenance release) fecha cada serviço: a certificação assinada de que o trabalho foi executado de acordo com os padrões aplicáveis. Uma nota honesta sobre a própria lista: o tópico 34.0 é um espaço reservado no guia — não carrega conteúdo, e não há nada para estudar nele. O tópico 35.0, conhecimento geral, existe para testar o mapa inteiro de uma vez.',
    ],
    keyPoints: [
      'Padrão é lei, não orientação: incorporado por referência, ele obriga exatamente como o regulamento que o nomeia.',
      'A liberação de manutenção é o fechamento jurídico de cada serviço — sem liberação, sem voo, não importa como foi o trabalho de chave.',
      'Registro é parte do serviço. Neste sistema, o que não foi registrado não foi feito.',
      'Peça precisa de identidade e rastreabilidade: sem papelada, sem instalação — incluindo peças emprestadas e usadas.',
      'Limite de vida é parada dura: peça de vida limitada sai no limite dela, e são os registros que provam a contagem.',
      'Conheça as fronteiras do trabalho: manutenção elementar, comum e especializada decidem quem pode fazer — e quem pode certificar.',
    ],
    readOriginal:
      'Esta Bússola é um guia, não a fonte. A leitura obrigatória desta matéria são os próprios padrões: os capítulos do Airworthiness Manual e os padrões por trás dos grupos de tópicos 7.0 a 35.0 da lista do REGS no Study and Reference Guide da Transport Canada para a licença de Aircraft Maintenance Engineer (TP 14038E), lidos junto com os CARs que eles apoiam — ambos publicados gratuitamente pela Transport Canada. O tópico 34.0 é reservado nessa lista e não tem conteúdo para ler.',
  },
  es: {
    whatIs:
      'Los Standards (estándares) son la segunda capa del sistema canadiense: los documentos que convierten los deberes de los CARs en método de trabajo. Donde un reglamento declara qué debe lograrse, su estándar declara cómo — los procedimientos, los criterios y los registros que lo prueban. Para el examen de AME, la guía de estudio de REGS organiza los estándares en grupos de temas de 7.0 a 35.0: un recorrido completo por el sistema de mantenimiento, desde el registro de aeronaves y las directivas de aeronavegabilidad hasta las licencias, las organizaciones de mantenimiento aprobadas y las reglas diarias de inspección, piezas, registros y liberación.',
    whatFor:
      'En esta capa es donde realmente trabajarás, cada día. Los CARs te dan una licencia y un deber; los estándares dicen cómo se ejecuta el mantenimiento, cómo se registra, quién puede certificarlo y qué hace aceptable una pieza, una reparación o una organización. La mayor parte de lo que un examinador puede preguntar sobre la vida real de hangar — y de lo que un auditor revisará en la vida real de hangar — vive en esta capa. Conocer los estándares es la diferencia entre hacer un trabajo y hacer un trabajo certificable.',
    howWorks: [
      'Un estándar se vuelve ley por incorporación: el reglamento lo nombra, y desde ese momento su texto obliga igual que el propio reglamento. Los estándares de aeronavegabilidad viven principalmente en el Airworthiness Manual de Transport Canada — los capítulos detrás de estos temas del examen cubren licencias, organizaciones y mantenimiento. La lista de temas es larga porque el sistema es completo: empieza por la maquinaria de apoyo — registro (7.0), directivas de aeronavegabilidad (8.0), el estándar de licencias de AME (9.0) y la organización de mantenimiento aprobada, la AMO (10.0) — y después pasa al trabajo en sí.',
      'Los temas del medio son la gramática del mantenimiento. La ejecución del trabajo, la inspección y los programas de mantenimiento (maintenance schedules) definen cómo se hacen las tareas y cuándo; los ítems fuera de fase (out-of-phase) son las tareas con intervalos propios, controladas aparte para que nunca las trague el ciclo regular. Alrededor del trabajo están sus fronteras: el trabajo elemental (elementary work) es la lista corta de tareas simples que pueden hacerse fuera del sistema de licencias, mientras que el mantenimiento especializado (specialized maintenance) — trabajos como la soldadura y ciertos ensayos — solo puede ejecutarse y certificarse dentro de una capacidad aprobada. Las piezas tienen su propia disciplina: identificación, piezas prestadas (borrowed parts), piezas usadas y piezas de vida limitada (life-limited) cargan reglas cada una, porque una pieza sin identidad y sin historial no es una pieza que puedas instalar.',
      'Los últimos temas tratan de la prueba. Las modificaciones y reparaciones deben seguir datos de diseño aprobados — el certificado de tipo y los certificados suplementarios de tipo (STC) son la identidad jurídica del diseño. Los registros técnicos son la memoria de la aeronave: qué se hizo, cuándo, quién lo hizo y cuánta vida queda en sus piezas limitadas. El peso y balanceo deben restablecerse cuando el mantenimiento los cambia. Y la liberación de mantenimiento (maintenance release) cierra cada trabajo: la certificación firmada de que el trabajo se ejecutó de acuerdo con los estándares aplicables. Una nota honesta sobre la propia lista: el tema 34.0 es un espacio reservado en la guía — no carga contenido, y no hay nada que estudiar en él. El tema 35.0, conocimiento general, existe para probar el mapa entero de una vez.',
    ],
    keyPoints: [
      'Un estándar es ley, no orientación: incorporado por referencia, obliga exactamente como el reglamento que lo nombra.',
      'La liberación de mantenimiento es el cierre jurídico de cada trabajo — sin liberación, no hay vuelo, no importa cómo haya sido el trabajo de llaves.',
      'El registro es parte del trabajo. En este sistema, lo que no se registró no se hizo.',
      'Una pieza necesita identidad y trazabilidad: sin papeles, no se instala — piezas prestadas y usadas incluidas.',
      'Los límites de vida son paradas duras: una pieza de vida limitada sale en su límite, y los registros son lo que prueba la cuenta.',
      'Conoce las fronteras del trabajo: mantenimiento elemental, común y especializado deciden quién puede hacerlo — y quién puede certificarlo.',
    ],
    readOriginal:
      'Esta Brújula es una guía, no la fuente. La lectura obligatoria de esta materia son los propios estándares: los capítulos del Airworthiness Manual y los estándares detrás de los grupos de temas 7.0 a 35.0 de la lista de REGS en el Study and Reference Guide de Transport Canada para la licencia de Aircraft Maintenance Engineer (TP 14038E), leídos junto con los CARs que apoyan — ambos publicados gratis por Transport Canada. El tema 34.0 está reservado en esa lista y no tiene contenido para leer.',
  },
};

// ---------------------------------------------------------------------
// Onda S (30/nov/2026) — Standard Practices e Structures (Rating) da
// Licença S, os dois assuntos do mundo S (gates próprios
// 's.standard-practices' e 's.rating-structures', o passe S).
// Texto 100% original nosso, no mesmo padrão do piloto e das ondas 1 e
// REGS. ATENÇÃO (régua do levantamento): o Standard Practices da S NÃO
// é cópia do piloto da M — a lista é a de estruturas (conjuntos 01–12
// do índice S) e o texto foi escrito pra ela; o que se aproveita é a
// estrutura de 5 blocos, não o conteúdo.
// Fontes nomeadas em "Leia o original": TP 14038E (lista da Licença S)
// e os paralelos da FAA já na Biblioteca — FAA-H-8083-31B (capítulos
// de estruturas) e AC 43.13-1B (métodos aceitáveis de reparo).
// Ilustrações: DOIS SVG originais novos — FiveStressesDiagram (os
// cinco esforços: o conceito de abertura dos conceitos estruturais
// básicos) no Standard Practices, e RivetedJointDiagram (a emenda
// rebitada e o caminho de carga) no Structures. Nenhum valor
// específico (tolerância, torque, especificação) foi inventado: onde
// o número depende de dados aprovados, o texto manda pros dados.
// ---------------------------------------------------------------------

const STANDARD_PRACTICES_S: Record<Lang, CompassSubjectContent> = {
  en: {
    whatIs:
      'Standard Practices for the Structures licence is the foundation layer of all structural work. It covers the knowledge every structures task stands on: how loads act on an airframe and the basic structural concepts behind them, the mathematics and physics used in the shop, structural hardware and materials, drawings and diagrams, weight and balance, corrosion and metallurgy, the basics of non-destructive testing, tools and measuring devices, servicing, and the maintenance procedures that close a job. Where standard practices for the M licence serve maintenance in general, this list is aimed at one thing: the structure itself.',
    whatFor:
      'A structural repair succeeds or fails on judgment made before the first cut: is this primary or secondary structure, what does the drawing actually call for, is this corrosion within limits, what did the repair do to the weight? This subject exists to build that judgment. The S licence holder certifies that a repaired structure carries its loads as the designer intended — and that certificate is only as good as the foundation underneath it. Master this layer and the specialist subjects of the rating — sheet metal, composites, tubular structures — become applications of principles you already understand, instead of collections of tricks.',
    howWorks: [
      'Start with the loads. Air loads and inertia loads enter at the skin and travel through stringers, frames and spars along the load path, and every structural member works against the five basic stresses in the illustration — tension, compression, bending, torsion and shear, usually in combination. Basic structural concepts give the map: primary structure, whose failure would be catastrophic, against secondary structure; monocoque and semi-monocoque construction; and the design philosophies — safe-life and fail-safe — that decide how a structure is inspected. The mathematics and physics of the list are the shop arithmetic behind it all: areas and volumes, forces and moments, leverage, pressure, and the thermal expansion that makes dissimilar materials fight each other on a hot ramp.',
      'Then come the working tools of the trade. Hardware and materials are identified, never guessed: structural fasteners and alloys carry specifications and markings, and a repair is only as strong as its weakest fastener — substitution without approved data builds a hidden defect into the structure. Drawings and structural diagrams are where every repair begins: station lines locate the work on the airframe, and the schemes in the structural repair manual show how the manufacturer allows that damage to be fixed. Tools and measuring devices finish the triad — drills, rivet guns, shears and brakes do the work, but micrometers, gauges and straightedges decide whether the result is inside the limits the data allows.',
      'Protection and proof close the subject. Corrosion and metallurgy explain the slow enemy: corrosion is metal returning to its natural state, it removes load-carrying material, and the heat treatment of an alloy is part of its strength — which is why uncontrolled heat destroys what the specification built. Non-destructive testing is how you see without destroying: visual inspection first, then penetrant, eddy current, ultrasonic and radiographic methods, each with defects it can find and defects it cannot. A repair can also change weight and, on some aircraft, balance — the record must follow the metal. Servicing and maintenance procedures tie it together: approved data before work, inspection after it, and the technical record and maintenance release that make a repair complete and legal.',
    ],
    keyPoints: [
      'Follow the load path: every practice in this subject exists to protect it — a repair that does not restore strength and stiffness is not a repair.',
      'Primary or secondary? Know which structure you are touching before you touch it — the data, the inspection and the certification all change.',
      'Hardware and materials are identified by specification and marking, never by appearance. No substitution without approved data.',
      'The drawing and the structural repair manual are the authority: read the scheme, locate by station lines, then cut metal.',
      'Corrosion is lost strength, not dirt: find it early, measure what material remains, treat it by approved data, record it.',
      'Measure, weigh and record: dimensions, weight changes and findings belong in the technical record — an unrecorded repair is unfinished.',
    ],
    readOriginal:
      "This Compass is a guide, not the source. The required reading for this subject is the official material: Transport Canada's Study and Reference Guide for the Aircraft Maintenance Engineer licence (TP 14038E), Structures (S) Standard Practices topic list — sets 1 to 12 — and the FAA Aviation Maintenance Technician Handbook — Airframe (FAA-H-8083-31B), whose structures chapters cover the same ground in full detail. The FAA handbook is free in the Hangar 101 Library.",
    illustration: 'five-stresses',
    illustrationCaption:
      'The five basic stresses: tension, compression, bending, torsion and shear. Original illustration by Hangar 101.',
  },
  pt: {
    whatIs:
      'Práticas Padrão da Licença de Estruturas (S) é a camada-base de todo o trabalho estrutural. Ela cobre o conhecimento sobre o qual qualquer tarefa de estruturas se apoia: como as cargas agem sobre a célula e os conceitos estruturais básicos por trás delas, a matemática e a física usadas na oficina, ferragens e materiais estruturais, desenhos e diagramas, peso e balanceamento, corrosão e metalurgia, o básico dos ensaios não destrutivos (NDT), ferramentas e instrumentos de medição, serviços gerais (servicing) e os procedimentos de manutenção que fecham um serviço. Onde as práticas padrão da Licença M servem à manutenção em geral, esta lista mira uma coisa só: a estrutura em si.',
    whatFor:
      'Um reparo estrutural dá certo ou errado no julgamento feito antes do primeiro corte: isto é estrutura primária ou secundária? O que o desenho realmente pede? Esta corrosão está dentro do limite? O que o reparo fez com o peso? Esta matéria existe para construir esse julgamento. Quem detém a Licença S certifica que uma estrutura reparada carrega suas cargas como o projetista pretendia — e essa certificação vale tanto quanto a base que está debaixo dela. Dominando esta camada, as matérias especialistas da habilitação — chapas metálicas, compósitos, estruturas tubulares — viram aplicação de princípios que você já entende, e não coleção de truques.',
    howWorks: [
      'Comece pelas cargas. As cargas do ar e as cargas de inércia entram pelo revestimento e viajam por longarinas (stringers), cavernas e longarinas principais (spars) ao longo do caminho de carga — e cada membro estrutural trabalha contra os cinco esforços básicos da ilustração: tração, compressão, flexão, torção e cisalhamento, normalmente combinados. Os conceitos estruturais básicos dão o mapa: estrutura primária, cuja falha seria catastrófica, contra estrutura secundária; construção monocoque e semimonocoque; e as filosofias de projeto — vida segura (safe-life) e falha segura (fail-safe) — que decidem como uma estrutura é inspecionada. A matemática e a física da lista são a aritmética de oficina por trás de tudo: áreas e volumes, forças e momentos, alavancas, pressão e a expansão térmica que faz materiais diferentes brigarem entre si numa pista quente.',
      'Depois vêm as ferramentas de trabalho do ofício. Ferragens e materiais se identificam, nunca se adivinham: fixadores estruturais e ligas carregam especificações e marcações, e um reparo é tão forte quanto o seu fixador mais fraco — substituir sem dados aprovados é embutir um defeito escondido na estrutura. Desenhos e diagramas estruturais são onde todo reparo começa: as linhas de estação (station lines) localizam o serviço na célula, e os esquemas do manual de reparos estruturais (SRM) mostram como o fabricante permite consertar aquele dano. Ferramentas e instrumentos de medição fecham o trio — furadeiras, rebitadeiras, tesouras e dobradeiras fazem o serviço, mas micrômetros, calibradores e réguas decidem se o resultado está dentro dos limites que os dados permitem.',
      'Proteção e prova fecham a matéria. Corrosão e metalurgia explicam o inimigo lento: corrosão é o metal voltando ao seu estado natural, ela remove material que carrega carga, e o tratamento térmico de uma liga faz parte da resistência dela — por isso o calor sem controle destrói o que a especificação construiu. Os ensaios não destrutivos são como enxergar sem destruir: inspeção visual primeiro, depois líquido penetrante, correntes parasitas (eddy current), ultrassom e radiografia, cada método com defeitos que ele acha e defeitos que ele não acha. Um reparo também pode mudar o peso e, em algumas aeronaves, o balanceamento — o registro precisa acompanhar o metal. Serviços gerais e procedimentos de manutenção amarram tudo: dados aprovados antes do serviço, inspeção depois dele, e o registro técnico e a liberação de manutenção (maintenance release) que tornam o reparo completo e legal.',
    ],
    keyPoints: [
      'Siga o caminho de carga: toda prática desta matéria existe para protegê-lo — reparo que não restaura resistência e rigidez não é reparo.',
      'Primária ou secundária? Saiba qual estrutura você vai tocar antes de tocar — os dados, a inspeção e a certificação mudam todos.',
      'Ferragens e materiais se identificam por especificação e marcação, nunca pela aparência. Nada de substituição sem dados aprovados.',
      'O desenho e o manual de reparos estruturais são a autoridade: leia o esquema, localize pelas linhas de estação, depois corte o metal.',
      'Corrosão é resistência perdida, não sujeira: ache cedo, meça o material que restou, trate por dados aprovados, registre.',
      'Meça, pese e registre: dimensões, mudanças de peso e achados pertencem ao registro técnico — reparo sem registro é reparo inacabado.',
    ],
    readOriginal:
      'Esta Bússola é um guia, não a fonte. A leitura obrigatória desta matéria é o material oficial: o Study and Reference Guide da Transport Canada para a licença de Aircraft Maintenance Engineer (TP 14038E), lista de tópicos de Standard Practices da Licença de Estruturas (S) — conjuntos 1 a 12 — e o FAA Aviation Maintenance Technician Handbook — Airframe (FAA-H-8083-31B), cujos capítulos de estruturas cobrem o mesmo terreno em detalhes. O handbook da FAA está grátis na Biblioteca do Hangar 101.',
    illustration: 'five-stresses',
    illustrationCaption:
      'Os cinco esforços básicos: tração, compressão, flexão, torção e cisalhamento. Ilustração original do Hangar 101.',
  },
  es: {
    whatIs:
      'Prácticas Estándar de la Licencia de Estructuras (S) es la capa base de todo el trabajo estructural. Cubre el conocimiento sobre el que se apoya cualquier tarea de estructuras: cómo actúan las cargas sobre la célula y los conceptos estructurales básicos detrás de ellas, las matemáticas y la física usadas en el taller, herrajes y materiales estructurales, dibujos y diagramas, peso y balanceo, corrosión y metalurgia, lo básico de los ensayos no destructivos (NDT), herramientas e instrumentos de medición, servicios generales (servicing) y los procedimientos de mantenimiento que cierran un trabajo. Donde las prácticas estándar de la Licencia M sirven al mantenimiento en general, esta lista apunta a una sola cosa: la estructura misma.',
    whatFor:
      'Una reparación estructural sale bien o mal en el criterio formado antes del primer corte: ¿esto es estructura primaria o secundaria?, ¿qué pide realmente el dibujo?, ¿esta corrosión está dentro del límite?, ¿qué hizo la reparación con el peso? Esta materia existe para construir ese criterio. Quien posee la Licencia S certifica que una estructura reparada soporta sus cargas como pretendía el diseñador — y esa certificación vale lo que vale la base que tiene debajo. Dominando esta capa, las materias especialistas de la habilitación — chapa metálica, compuestos, estructuras tubulares — se vuelven aplicación de principios que ya entiendes, y no una colección de trucos.',
    howWorks: [
      'Empieza por las cargas. Las cargas del aire y las cargas de inercia entran por el revestimiento y viajan por larguerillos (stringers), cuadernas y largueros principales (spars) a lo largo de la ruta de carga — y cada miembro estructural trabaja contra los cinco esfuerzos básicos de la ilustración: tracción, compresión, flexión, torsión y cizallamiento, normalmente combinados. Los conceptos estructurales básicos dan el mapa: estructura primaria, cuya falla sería catastrófica, frente a estructura secundaria; construcción monocasco y semimonocasco; y las filosofías de diseño — vida segura (safe-life) y falla segura (fail-safe) — que deciden cómo se inspecciona una estructura. Las matemáticas y la física de la lista son la aritmética de taller detrás de todo: áreas y volúmenes, fuerzas y momentos, palancas, presión y la expansión térmica que hace que materiales distintos peleen entre sí en una pista caliente.',
      'Después vienen las herramientas del oficio. Los herrajes y materiales se identifican, nunca se adivinan: los sujetadores estructurales y las aleaciones llevan especificaciones y marcas, y una reparación es tan fuerte como su sujetador más débil — sustituir sin datos aprobados es construir un defecto oculto dentro de la estructura. Los dibujos y diagramas estructurales son donde empieza toda reparación: las líneas de estación (station lines) ubican el trabajo en la célula, y los esquemas del manual de reparaciones estructurales (SRM) muestran cómo permite el fabricante reparar ese daño. Las herramientas y los instrumentos de medición cierran el trío — taladros, remachadoras, tijeras y dobladoras hacen el trabajo, pero micrómetros, calibres y reglas deciden si el resultado está dentro de los límites que permiten los datos.',
      'Protección y prueba cierran la materia. Corrosión y metalurgia explican al enemigo lento: la corrosión es el metal volviendo a su estado natural, elimina material que soporta carga, y el tratamiento térmico de una aleación es parte de su resistencia — por eso el calor sin control destruye lo que construyó la especificación. Los ensayos no destructivos son cómo ver sin destruir: inspección visual primero, luego líquidos penetrantes, corrientes inducidas (eddy current), ultrasonido y radiografía, cada método con defectos que puede encontrar y defectos que no puede. Una reparación también puede cambiar el peso y, en algunas aeronaves, el balanceo — el registro debe seguir al metal. Los servicios generales y los procedimientos de mantenimiento lo atan todo: datos aprobados antes del trabajo, inspección después, y el registro técnico y la liberación de mantenimiento (maintenance release) que hacen la reparación completa y legal.',
    ],
    keyPoints: [
      'Sigue la ruta de carga: toda práctica de esta materia existe para protegerla — una reparación que no restaura resistencia y rigidez no es una reparación.',
      '¿Primaria o secundaria? Sabe qué estructura vas a tocar antes de tocarla — los datos, la inspección y la certificación cambian por completo.',
      'Herrajes y materiales se identifican por especificación y marca, nunca por la apariencia. Nada de sustituciones sin datos aprobados.',
      'El dibujo y el manual de reparaciones estructurales son la autoridad: lee el esquema, ubica por las líneas de estación, después corta el metal.',
      'La corrosión es resistencia perdida, no suciedad: encuéntrala temprano, mide el material que queda, trátala con datos aprobados, regístrala.',
      'Mide, pesa y registra: dimensiones, cambios de peso y hallazgos pertenecen al registro técnico — una reparación sin registro está inacabada.',
    ],
    readOriginal:
      'Esta Brújula es una guía, no la fuente. La lectura obligatoria de esta materia es el material oficial: el Study and Reference Guide de Transport Canada para la licencia de Aircraft Maintenance Engineer (TP 14038E), lista de temas de Prácticas Estándar de la Licencia de Estructuras (S) — conjuntos 1 a 12 — y el FAA Aviation Maintenance Technician Handbook — Airframe (FAA-H-8083-31B), cuyos capítulos de estructuras cubren el mismo terreno en detalle. El manual de la FAA está gratis en la Biblioteca de Hangar 101.',
    illustration: 'five-stresses',
    illustrationCaption:
      'Los cinco esfuerzos básicos: tracción, compresión, flexión, torsión y cizallamiento. Ilustración original de Hangar 101.',
  },
};

const STRUCTURES_S: Record<Lang, CompassSubjectContent> = {
  en: {
    whatIs:
      'The Structures rating is the specialist core of the S licence: the eight construction families the structures AME actually repairs. Sheet metal and tubular structures are the metallic families. Wood and fabric, composites, and thermoplastics with the transparencies are the non-metallic ones. Corrosion and non-destructive testing run across all of them as the enemy and the eyes, and fluid lines and fittings complete the list — the plumbing that lives inside the structure and suffers with it. Each family has its own materials, its own way of failing, and its own approved way back to full strength.',
    whatFor:
      'Damage arrives at the hangar by family: a dented and cracked skin, a bent tube cluster, a composite panel with a barely visible impact mark, a crazed windshield. The rating exists because the right repair for one family is damage to another — you do not sand a laminate like a skin, do not weld a tube cluster like a bracket, do not polish corrosion away and call it treated. This subject teaches you to recognize the family in front of you, understand how it carries load and how it fails, and follow its approved repair path from inspection to release.',
    howWorks: [
      'The metallic families come first. Sheet metal is the semi-monocoque world: skin panels stiffened by stringers and frames, joined by rivets and fasteners, carrying load in the sheet itself. Work here is forming, drilling, riveting and patching — a repair removes the damage and restores the load path around it with a splice like the one in the illustration, designed from the structural repair manual, never improvised to cover a hole. Tubular structures are the welded world: steel tube fuselages, engine mounts and landing gear parts, where strength lives in triangulated clusters. Heat is the danger and the tool — welding can restore a tube or quietly ruin its heat treatment and alignment, so tubular repairs follow approved data and hold geometry as carefully as strength.',
      'The non-metallic families each hide their damage differently. Wood and fabric — the construction of older aircraft — fails by rot, moisture and broken glue joints inside the wood, and by deteriorated covering outside it; inspection looks for what the surface hides. Composites invert the problem: a fibre-and-resin laminate can take an impact that leaves a small mark outside and a large delamination inside, so the real damage is mapped by inspection before anyone speaks of repair; the repair itself is bonded and layered, built back ply by ply and cured under controlled conditions, with strict discipline on material storage, shelf life and resin safety. Thermoplastics and transparencies — windows, windshields and canopies — craze, scratch and crack, and they punish haste: wrong solvents attack them chemically, and careless drilling starts the crack the pilot finds later.',
      'Three disciplines run across every family. Corrosion, studied here at system level, is typed before it is treated — surface and pitting attack, intergranular and exfoliation inside the metal, galvanic attack where dissimilar metals meet — because the type decides how deep it goes and what treatment is legal; the job ends with the remaining material measured, protected and recorded. Non-destructive testing applied to structures is the art of choosing the method the defect and the material demand: tap testing and ultrasound for composite delamination, eddy current for cracks hiding under paint, penetrant for surface cracks — and knowing what each method is blind to. Fluid lines and fittings close the list: rigid and flexible lines routed through structure must be identified, supported and protected, because a line chafing against structure is two defects growing at once. Over all of it stands the same rule: approved data designs the repair, the technician executes, inspects and records it.',
    ],
    keyPoints: [
      'Identify the family first: the material decides the damage modes, the tools and the repair. Another family\u2019s technique is damage, not repair.',
      'A sheet metal splice restores the load path: it is designed from the structural repair manual, not improvised to cover the hole.',
      'Composite damage hides below the surface: map the real extent by inspection before judging the repair by the mark outside.',
      'Welding and bonding are controlled processes: heat, alignment, cleanliness and cure decide the strength of the finished repair.',
      'Corrosion is typed, removed completely, measured and protected — polishing the surface is cosmetics, not treatment.',
      'NDT is chosen, not habitual: match the method to the material and the defect, and respect what that method cannot see.',
    ],
    readOriginal:
      "This Compass is a guide, not the source. The required reading for this subject is the official material: Transport Canada's Study and Reference Guide for the Aircraft Maintenance Engineer licence (TP 14038E), Structures (S) rating topic list — sets 13 to 20 — together with the FAA Aviation Maintenance Technician Handbook — Airframe (FAA-H-8083-31B) and the FAA's Acceptable Methods, Techniques, and Practices (AC 43.13-1B), the classic references for sheet metal, wood, fabric and composite repairs. Both FAA documents are free in the Hangar 101 Library.",
    illustration: 'riveted-joint',
    illustrationCaption:
      'A riveted lap splice: the load steps from one sheet through the rivets into the next. Original illustration by Hangar 101.',
  },
  pt: {
    whatIs:
      'A habilitação de Estruturas (Structures rating) é o núcleo especialista da Licença S: as oito famílias de construção que o técnico de estruturas realmente repara. Chapas metálicas e estruturas tubulares são as famílias metálicas. Madeira e tela (fabric), compósitos, e termoplásticos com as transparências são as não metálicas. Corrosão e ensaios não destrutivos atravessam todas elas como o inimigo e os olhos, e linhas de fluidos e conexões (fluid lines and fittings) completam a lista — as tubulações que vivem dentro da estrutura e sofrem junto com ela. Cada família tem seus materiais, seu jeito de falhar e seu caminho aprovado de volta à resistência total.',
    whatFor:
      'O dano chega ao hangar por família: um revestimento amassado e trincado, um conjunto tubular torto, um painel de compósito com uma marca de impacto quase invisível, um para-brisa craquelado (crazing). A habilitação existe porque o reparo certo para uma família é dano para outra — não se lixa um laminado como um revestimento, não se solda um conjunto tubular como um suporte, não se trata corrosão polindo até sumir. Esta matéria ensina a reconhecer a família à sua frente, entender como ela carrega carga e como falha, e seguir o caminho aprovado de reparo, da inspeção à liberação.',
    howWorks: [
      'As famílias metálicas vêm primeiro. Chapa metálica é o mundo semimonocoque: painéis de revestimento enrijecidos por longarinas (stringers) e cavernas, unidos por rebites e fixadores, carregando carga na própria chapa. O trabalho aqui é conformar, furar, rebitar e remendar — um reparo remove o dano e restaura o caminho de carga ao redor dele com uma emenda como a da ilustração, projetada a partir do manual de reparos estruturais, nunca improvisada para tapar um buraco. Estruturas tubulares são o mundo soldado: fuselagens de tubos de aço, berços de motor e peças de trem de pouso, onde a resistência mora em conjuntos triangulados. O calor é o perigo e a ferramenta — a solda pode restaurar um tubo ou arruinar em silêncio o tratamento térmico e o alinhamento dele; por isso reparos tubulares seguem dados aprovados e guardam a geometria com o mesmo cuidado que a resistência.',
      'As famílias não metálicas escondem o dano de jeitos diferentes. Madeira e tela — a construção das aeronaves mais antigas — falham por apodrecimento, umidade e juntas de cola rompidas dentro da madeira, e por revestimento deteriorado por fora; a inspeção procura o que a superfície esconde. Compósitos invertem o problema: um laminado de fibra e resina pode sofrer um impacto que deixa uma marca pequena por fora e uma delaminação grande por dentro — então o dano real é mapeado por inspeção antes de qualquer conversa sobre reparo; o reparo em si é colado e em camadas, reconstruído lâmina por lâmina e curado sob condições controladas, com disciplina estrita de armazenamento, validade dos materiais e segurança com resinas. Termoplásticos e transparências — janelas, para-brisas e canopies — craquelam, riscam e trincam, e punem a pressa: solvente errado os ataca quimicamente, e uma furação descuidada começa a trinca que o piloto encontra depois.',
      'Três disciplinas atravessam todas as famílias. A corrosão, estudada aqui no nível de sistema, é classificada antes de ser tratada — ataque superficial e por pites (pitting), intergranular e por esfoliação dentro do metal, ataque galvânico onde metais diferentes se encontram — porque o tipo decide a profundidade e o tratamento legal; o serviço termina com o material restante medido, protegido e registrado. Os ensaios não destrutivos aplicados a estruturas são a arte de escolher o método que o defeito e o material pedem: teste de percussão (tap test) e ultrassom para delaminação de compósitos, correntes parasitas (eddy current) para trincas escondidas sob a tinta, líquido penetrante para trincas superficiais — e saber ao que cada método é cego. Linhas de fluidos e conexões fecham a lista: linhas rígidas e flexíveis que passam pela estrutura precisam ser identificadas, apoiadas e protegidas, porque uma linha roçando na estrutura são dois defeitos crescendo ao mesmo tempo. Sobre tudo isso vale a mesma regra: os dados aprovados projetam o reparo; o técnico executa, inspeciona e registra.',
    ],
    keyPoints: [
      'Identifique a família primeiro: o material decide os modos de dano, as ferramentas e o reparo. A técnica de outra família é dano, não reparo.',
      'Uma emenda em chapa metálica restaura o caminho de carga: ela é projetada do manual de reparos estruturais, não improvisada para tapar o buraco.',
      'O dano em compósito se esconde sob a superfície: mapeie a extensão real por inspeção antes de julgar o reparo pela marca de fora.',
      'Solda e colagem são processos controlados: calor, alinhamento, limpeza e cura decidem a resistência do reparo pronto.',
      'Corrosão se classifica, se remove por completo, se mede e se protege — polir a superfície é cosmética, não tratamento.',
      'NDT se escolhe, não se usa por hábito: combine o método com o material e o defeito, e respeite o que esse método não enxerga.',
    ],
    readOriginal:
      'Esta Bússola é um guia, não a fonte. A leitura obrigatória desta matéria é o material oficial: o Study and Reference Guide da Transport Canada para a licença de Aircraft Maintenance Engineer (TP 14038E), lista de tópicos da habilitação de Estruturas (S) — conjuntos 13 a 20 — junto com o FAA Aviation Maintenance Technician Handbook — Airframe (FAA-H-8083-31B) e o Acceptable Methods, Techniques, and Practices da FAA (AC 43.13-1B), as referências clássicas para reparos em chapa metálica, madeira, tela e compósitos. Os dois documentos da FAA estão grátis na Biblioteca do Hangar 101.',
    illustration: 'riveted-joint',
    illustrationCaption:
      'Uma emenda rebitada sobreposta: a carga passa de uma chapa, pelos rebites, para a próxima. Ilustração original do Hangar 101.',
  },
  es: {
    whatIs:
      'La habilitación de Estructuras (Structures rating) es el núcleo especialista de la Licencia S: las ocho familias de construcción que el técnico de estructuras realmente repara. La chapa metálica y las estructuras tubulares son las familias metálicas. La madera y la tela (fabric), los compuestos, y los termoplásticos con las transparencias son las no metálicas. La corrosión y los ensayos no destructivos atraviesan todas ellas como el enemigo y los ojos, y las líneas de fluidos y conexiones (fluid lines and fittings) completan la lista — las tuberías que viven dentro de la estructura y sufren junto con ella. Cada familia tiene sus materiales, su manera de fallar y su camino aprobado de vuelta a la resistencia total.',
    whatFor:
      'El daño llega al hangar por familia: un revestimiento abollado y agrietado, un conjunto tubular doblado, un panel de compuesto con una marca de impacto casi invisible, un parabrisas agrietado por crazing. La habilitación existe porque la reparación correcta para una familia es daño para otra — no se lija un laminado como un revestimiento, no se suelda un conjunto tubular como un soporte, no se trata la corrosión puliendo hasta que desaparezca. Esta materia enseña a reconocer la familia que tienes delante, entender cómo soporta carga y cómo falla, y seguir su camino aprobado de reparación, de la inspección a la liberación.',
    howWorks: [
      'Las familias metálicas van primero. La chapa metálica es el mundo semimonocasco: paneles de revestimiento rigidizados por larguerillos (stringers) y cuadernas, unidos por remaches y sujetadores, soportando carga en la propia chapa. El trabajo aquí es conformar, taladrar, remachar y parchar — una reparación elimina el daño y restaura la ruta de carga a su alrededor con un empalme como el de la ilustración, diseñado desde el manual de reparaciones estructurales, nunca improvisado para tapar un agujero. Las estructuras tubulares son el mundo soldado: fuselajes de tubos de acero, bancadas de motor y piezas del tren de aterrizaje, donde la resistencia vive en conjuntos triangulados. El calor es el peligro y la herramienta — la soldadura puede restaurar un tubo o arruinar en silencio su tratamiento térmico y su alineación; por eso las reparaciones tubulares siguen datos aprobados y cuidan la geometría con el mismo cuidado que la resistencia.',
      'Las familias no metálicas esconden el daño de maneras distintas. La madera y la tela — la construcción de las aeronaves más antiguas — fallan por pudrición, humedad y uniones de cola rotas dentro de la madera, y por entelado deteriorado por fuera; la inspección busca lo que la superficie esconde. Los compuestos invierten el problema: un laminado de fibra y resina puede recibir un impacto que deja una marca pequeña por fuera y una delaminación grande por dentro — así que el daño real se mapea por inspección antes de hablar de reparación; la reparación en sí es pegada y por capas, reconstruida lámina a lámina y curada bajo condiciones controladas, con disciplina estricta de almacenamiento, vida útil de los materiales y seguridad con resinas. Los termoplásticos y las transparencias — ventanas, parabrisas y cúpulas — se agrietan por crazing, se rayan y se fisuran, y castigan la prisa: el solvente equivocado los ataca químicamente, y un taladrado descuidado inicia la grieta que el piloto encuentra después.',
      'Tres disciplinas atraviesan todas las familias. La corrosión, estudiada aquí a nivel de sistema, se clasifica antes de tratarse — ataque superficial y por picaduras (pitting), intergranular y por exfoliación dentro del metal, ataque galvánico donde se encuentran metales distintos — porque el tipo decide la profundidad y el tratamiento legal; el trabajo termina con el material restante medido, protegido y registrado. Los ensayos no destructivos aplicados a estructuras son el arte de elegir el método que piden el defecto y el material: prueba de percusión (tap test) y ultrasonido para la delaminación de compuestos, corrientes inducidas (eddy current) para grietas escondidas bajo la pintura, líquidos penetrantes para grietas superficiales — y saber a qué es ciego cada método. Las líneas de fluidos y conexiones cierran la lista: las líneas rígidas y flexibles que pasan por la estructura deben identificarse, apoyarse y protegerse, porque una línea rozando la estructura son dos defectos creciendo a la vez. Sobre todo ello vale la misma regla: los datos aprobados diseñan la reparación; el técnico la ejecuta, la inspecciona y la registra.',
    ],
    keyPoints: [
      'Identifica la familia primero: el material decide los modos de daño, las herramientas y la reparación. La técnica de otra familia es daño, no reparación.',
      'Un empalme de chapa metálica restaura la ruta de carga: se diseña desde el manual de reparaciones estructurales, no se improvisa para tapar el agujero.',
      'El daño en compuestos se esconde bajo la superficie: mapea la extensión real por inspección antes de juzgar la reparación por la marca exterior.',
      'La soldadura y el pegado son procesos controlados: calor, alineación, limpieza y curado deciden la resistencia de la reparación terminada.',
      'La corrosión se clasifica, se elimina por completo, se mide y se protege — pulir la superficie es cosmética, no tratamiento.',
      'El NDT se elige, no se usa por costumbre: combina el método con el material y el defecto, y respeta lo que ese método no puede ver.',
    ],
    readOriginal:
      'Esta Brújula es una guía, no la fuente. La lectura obligatoria de esta materia es el material oficial: el Study and Reference Guide de Transport Canada para la licencia de Aircraft Maintenance Engineer (TP 14038E), lista de temas de la habilitación de Estructuras (S) — conjuntos 13 a 20 — junto con el FAA Aviation Maintenance Technician Handbook — Airframe (FAA-H-8083-31B) y el Acceptable Methods, Techniques, and Practices de la FAA (AC 43.13-1B), las referencias clásicas para reparaciones en chapa metálica, madera, tela y compuestos. Ambos documentos de la FAA están gratis en la Biblioteca de Hangar 101.',
    illustration: 'riveted-joint',
    illustrationCaption:
      'Un empalme remachado solapado: la carga pasa de una chapa, a través de los remaches, a la siguiente. Ilustración original de Hangar 101.',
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
      {
        key: 'airframe',
        nameKey: 'cpSubjAirframe',
        gateKey: 'm.airframe',
        content: AIRFRAME_M,
      },
      {
        key: 'powerplant',
        nameKey: 'cpSubjPowerplant',
        gateKey: 'm.powerplant',
        content: POWERPLANT_M,
      },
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
        content: STANDARD_PRACTICES_S,
      },
      {
        key: 'rating-structures',
        nameKey: 'cpSubjStructures',
        gateKey: 's.rating-structures',
        content: STRUCTURES_S,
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
      { key: 'cars', nameKey: 'cpSubjCars', gateKey: 'regs.core', content: CARS_REGS },
      { key: 'standards', nameKey: 'cpSubjStandards', gateKey: 'regs.core', content: STANDARDS_REGS },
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
