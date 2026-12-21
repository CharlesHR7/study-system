// Fotos reais dos casos — camada de caso real (decisão do Charles,
// 20/dez/2026: incluir no mesmo deploy do formato post-it).
//
// Fonte de verdade: ~/workspace/hangar101/study-sheets/media-registry.md
// (secção "Camada de caso real — fotos reais por folha", 20/dez/2026).
// Só entram ficheiros verificados PD/CC/OGL. As 5 folhas "requer
// clearance" (C14, A12, P07, P03, V01) NÃO entram. O ficheiro primário
// do C05 ("UNITED AIRLINES FLIGHT 233.jpg") foi REJEITADO na
// conferência visual de 20/dez (é um mapa de lugares/ferimentos, não
// destroços) — entrou a alternativa verificada da FAA.
//
// Cada foto tem legenda que ensina em 3 partes (o que vês → por que
// aconteceu → o que a prova cobra), escrita a partir do caso da
// própria folha, + crédito/fonte. Ficheiros locais descarregados do
// Wikimedia Commons (largura 1280) para public/study-sheets-cases/.

const CC = 'https://commons.wikimedia.org/wiki/File:';
const TWA =
  'TWA_flight_800_reconstruction_by_the_National_Transportation_Safety_Board_was_used_as_a_training_aid_for_about_20_years_until_2021_at_the_NTSB%E2%80%99s_Training_Center_in_Ashburn,_Virginia_';
const PD_FAA = { pt: 'Foto: FAA (governo dos EUA), domínio público — via Wikimedia Commons', en: 'Photo: FAA (U.S. government), public domain — via Wikimedia Commons' };
const PD_NTSB = { pt: 'Foto: NTSB (governo dos EUA), domínio público — via Wikimedia Commons', en: 'Photo: NTSB (U.S. government), public domain — via Wikimedia Commons' };
const OGL_AAIB = { pt: 'Foto: AAIB — Open Government Licence v3.0 — via Wikimedia Commons', en: 'Photo: AAIB — Open Government Licence v3.0 — via Wikimedia Commons' };

export const PHOTOS = {
  C01: {
    src: '/study-sheets-cases/c01.jpg', page: CC + 'Air_Canada_Flight_143_after_emergency_landing_2.jpg',
    credit: PD_FAA, license: 'Public domain',
    see: { pt: 'O 767 C-GAUN no chão em Gimli, slides abertos, depois de pousar a planar sem combustível.', en: 'The 767 C-GAUN on the ground at Gimli, slides deployed, after gliding in with no fuel.' },
    why: { pt: 'O cálculo de combustível usou o fator de libras num avião que media em quilogramas — entrou metade do necessário.', en: 'The fuel calculation used the pounds factor on an aeroplane that measured in kilograms — half the required fuel went in.' },
    exam: { pt: 'Converter primeiro, calcular depois: a unidade faz parte do número.', en: 'Convert before you calculate: the unit is part of the number.' },
  },
  C02: {
    src: '/study-sheets-cases/c02.jpg', page: CC + 'BA_5390_Screw_comparison.jpg',
    credit: OGL_AAIB, license: 'OGL v3.0',
    see: { pt: 'Os parafusos retirados do para-brisa do BAC One-Eleven: o correto A211-8D ao lado dos errados, mais finos.', en: 'The screws removed from the BAC One-Eleven windscreen: the correct A211-8D beside the thinner wrong ones.' },
    why: { pt: 'Na véspera, os parafusos foram escolhidos "iguais aos antigos" sem consultar o desenho — e os antigos já estavam errados.', en: 'The night before, the screws were picked "same as the old ones" without checking the drawing — and the old ones were already wrong.' },
    exam: { pt: 'Hardware identifica-se pelo documento e pelo desenho — nunca pela peça que saiu.', en: 'Hardware is identified from the document and the drawing — never from the part that came off.' },
  },
  C03: {
    src: '/study-sheets-cases/c03.jpg', page: CC + 'Fuselage_of_de_Havilland_Comet_Airliner_G-ALYP.JPG',
    credit: { pt: 'Foto: Krelnik, CC BY-SA 3.0 — via Wikimedia Commons', en: 'Photo: Krelnik, CC BY-SA 3.0 — via Wikimedia Commons' }, license: 'CC BY-SA 3.0',
    see: { pt: 'A secção recuperada da fuselagem do Comet G-ALYP, guardada como peça de prova do inquérito.', en: 'The recovered fuselage section of Comet G-ALYP, kept as an exhibit of the inquiry.' },
    why: { pt: 'Milhares de ciclos de pressurização concentraram tensão nos cantos das aberturas até a fenda de fadiga romper a estrutura.', en: 'Thousands of pressurisation cycles concentrated stress at the corners of the openings until the fatigue crack tore the structure.' },
    exam: { pt: 'Fadiga e concentração de tensão: é o ciclo repetido, não a carga única, que mata.', en: 'Fatigue and stress concentration: the repeated cycle, not the single load, is what kills.' },
  },
  C04: {
    src: '/study-sheets-cases/c02.jpg', page: CC + 'BA_5390_Screw_comparison.jpg',
    credit: OGL_AAIB, license: 'OGL v3.0',
    see: { pt: 'A comparação da AAIB: o parafuso especificado A211-8D ao lado do A211-8C que foi instalado.', en: 'The AAIB comparison: the specified A211-8D screw beside the A211-8C that was installed.' },
    why: { pt: '84 dos 90 parafusos eram A211-8C, cerca de 0,66 mm mais finos que o especificado; 6 eram mais curtos — escolhidos "iguais aos antigos".', en: '84 of the 90 screws were A211-8C, about 0.66 mm thinner than specified; 6 were shorter — picked "same as the old ones".' },
    exam: { pt: 'Identificação pela marcação e pelo documento: diâmetro e comprimento contam, ao décimo.', en: 'Identification by marking and document: diameter and length count, to the tenth.' },
  },
  C05: {
    src: '/study-sheets-cases/c05.jpg', page: CC + 'United_Airlines_Flight_232_Initial_Touchdown_Area.jpg',
    credit: PD_FAA, license: 'Public domain',
    see: { pt: 'A área de toque em Sioux City vista de cima: a faixa de destroços e de terra queimada ao lado da pista.', en: 'The touchdown area at Sioux City from above: the debris and scorched-earth trail beside the runway.' },
    why: { pt: 'O disco do fan do motor de cauda desintegrou-se e os fragmentos cortaram as linhas dos três sistemas hidráulicos, que passavam juntos na cauda.', en: "The tail engine's fan disk disintegrated and the fragments cut the lines of all three hydraulic systems, routed together in the tail." },
    exam: { pt: 'Roteamento e proteção das linhas: linhas vitais juntas são um ponto único de falha.', en: 'Line routing and protection: vital lines run together are a single point of failure.' },
  },
  C07: {
    src: '/study-sheets-cases/c07.jpg', page: CC + 'Aloha_Airlines_Flight_243_after_accident.jpg',
    credit: PD_FAA, license: 'Public domain',
    see: { pt: 'O 737 da Aloha já no chão, sem uma grande secção do teto da fuselagem.', en: 'The Aloha 737 back on the ground, missing a large section of its fuselage roof.' },
    why: { pt: 'Fendas de fadiga ligadas por corrosão na junta sobreposta escaparam às inspeções do operador.', en: "Fatigue cracks linked by corrosion in the lap joint escaped the operator's inspections." },
    exam: { pt: 'Método, direção e intervalo de inspeção: defeito que o método não alcança, voa.', en: "Inspection method, direction and interval: a defect the method can't reach will fly." },
  },
  C09: {
    src: '/study-sheets-cases/c09.jpg', page: CC + 'Air_Midwest_Flight_5481_crashsite.jpg',
    credit: PD_NTSB, license: 'Public domain',
    see: { pt: 'O local do acidente do Beech 1900D em Charlotte, junto ao hangar.', en: 'The crash site of the Beech 1900D at Charlotte, beside the hangar.' },
    why: { pt: 'O avião descolou acima do peso máximo e com o CG atrás do limite traseiro; um erro nos cabos do profundor reduziu ainda mais o controlo.', en: 'The aeroplane took off over maximum weight with the CG behind the aft limit; an elevator-cable error cut control further.' },
    exam: { pt: 'CG = momento total ÷ peso total, com os pesos e sinais do estado novo.', en: 'CG = total moment ÷ total weight, using the weights and signs of the new condition.' },
  },
  C10: {
    src: '/study-sheets-cases/c10.jpg', page: CC + 'Swissair_Flight_111_wreckage.jpg',
    credit: PD_FAA, license: 'Public domain',
    see: { pt: 'Destroços recuperados do MD-11 do voo 111, recompostos para a investigação.', en: "Recovered wreckage of Flight 111's MD-11, laid out for the investigation." },
    why: { pt: 'Um incêndio acima do teto da cabine começou com arcos elétricos em fios energizados junto a material inflamável.', en: 'A fire above the cockpit ceiling began with electrical arcing in live wires next to flammable material.' },
    exam: { pt: 'O disjuntor protege o fio — desarmou repetido, é defeito para encontrar, não botão para insistir.', en: 'The breaker protects the wire — repeated trips are a defect to find, not a button to keep pushing.' },
  },
  C12: {
    src: '/study-sheets-cases/c12.png', page: CC + 'AS261jackscrew_261_still_lg.png',
    credit: PD_NTSB, license: 'Public domain',
    see: { pt: 'O parafuso sem-fim (jackscrew) do estabilizador recuperado do voo 261 — a peça que falhou.', en: 'The stabiliser jackscrew recovered from Flight 261 — the part that failed.' },
    why: { pt: 'Desgaste extremo por lubrificação insuficiente, com intervalos de lubrificação e de inspeção sucessivamente alargados no papel.', en: 'Extreme wear from insufficient lubrication, with lubrication and inspection intervals stretched again and again on paper.' },
    exam: { pt: 'Intervalo, registo e assinatura são parte do trabalho — não papelada à volta dele.', en: 'Interval, record and signature are part of the job — not paperwork around it.' },
  },
  C13: {
    src: '/study-sheets-cases/c13.jpg', page: CC + 'American_Eagle_Flight_4184_wreckage.jpg',
    credit: PD_NTSB, license: 'Public domain',
    see: { pt: 'Os destroços do ATR 72 de Roselawn no local do acidente.', en: 'The wreckage of the Roselawn ATR 72 at the accident site.' },
    why: { pt: 'Gelo acumulado para além das botas de degelo, numa zona não protegida do aileron, alterou o escoamento e provocou a deflexão súbita do comando.', en: 'Ice built up beyond the de-ice boots, in an unprotected area of the aileron, changed the airflow and triggered the sudden control deflection.' },
    exam: { pt: 'O gelo muda a forma do aerofólio — e a forma é tudo o que a sustentação tem.', en: 'Ice changes the shape of the airfoil — and shape is all lift has.' },
  },
  C15: {
    src: '/study-sheets-cases/c15.jpg', page: CC + 'ValuJet_Flight_592_oxygen_generator.jpg',
    credit: PD_NTSB, license: 'Public domain',
    see: { pt: 'Um gerador químico de oxigénio recuperado do DC-9 da ValuJet — a peça que incendiou o porão.', en: 'A chemical oxygen generator recovered from the ValuJet DC-9 — the part that set the hold on fire.' },
    why: { pt: 'Geradores expedidos como carga comum, sem a declaração e a embalagem devidas, ativaram-se e geraram calor e oxigénio até ao incêndio incontrolável.', en: 'Generators shipped as ordinary cargo, without the required declaration and packing, activated and fed heat and oxygen to an uncontrollable fire.' },
    exam: { pt: 'Declaração e classificação: mercadoria perigosa não declarada é o perigo invisível.', en: 'Declaration and classification: undeclared dangerous goods are the invisible danger.' },
  },
  A01: {
    src: '/study-sheets-cases/a01.jpg', page: CC + 'The_aftermath_of_N73711.jpg',
    credit: PD_FAA, license: 'Public domain',
    see: { pt: 'O N73711 depois do pouso, com a secção do teto arrancada em voo.', en: 'N73711 after landing, with the roof section torn away in flight.' },
    why: { pt: 'Fadiga da junta longitudinal da pele, com corrosão e milhares de ciclos de pressurização, numa estrutura que as inspeções não apanharam a tempo.', en: "Fatigue of the longitudinal skin lap joint, with corrosion and thousands of pressurisation cycles, in a structure inspections didn't catch in time." },
    exam: { pt: 'Caminho das cargas na semimonocoque: dano em pele tensionada é dano estrutural.', en: 'The load path in a semi-monocoque: damage in stressed skin is structural damage.' },
  },
  A07: {
    src: '/study-sheets-cases/c12.png', page: CC + 'AS261jackscrew_261_still_lg.png',
    credit: PD_NTSB, license: 'Public domain',
    see: { pt: 'O parafuso sem-fim do estabilizador do voo 261, recuperado do Pacífico.', en: 'The stabiliser jackscrew of Flight 261, recovered from the Pacific.' },
    why: { pt: 'A rosca desgastou-se até falhar por lubrificação insuficiente e intervalos de inspeção alargados — e um comando de voo primário perdeu-se.', en: 'The thread wore to failure through insufficient lubrication and stretched inspections — and a primary flight control was lost.' },
    exam: { pt: 'Lubrificação, inspeção e rigging de comandos são a margem entre controlo e perda total.', en: 'Control lubrication, inspection and rigging are the margin between control and total loss.' },
  },
  A11: {
    src: '/study-sheets-cases/a11.jpg', page: CC + TWA + '01.jpg',
    credit: PD_NTSB, license: 'Public domain',
    see: { pt: 'A fuselagem do TWA 800 reconstruída no centro de treino do NTSB em Ashburn.', en: 'The TWA 800 fuselage reconstructed at the NTSB Training Center in Ashburn.' },
    why: { pt: 'Vapores inflamáveis no tanque central, aquecido por equipamentos sob ele, foram inflamados por uma fonte de ignição que entrou no tanque.', en: 'Flammable vapours in the centre tank, heated by equipment beneath it, were ignited by a source that entered the tank.' },
    exam: { pt: 'Vapor, calor e cablagem junto ao tanque são assunto de segurança, não de rotina.', en: 'Vapour, heat and wiring near a tank are a safety matter, not routine.' },
  },
  A13: {
    src: '/study-sheets-cases/a13.jpg', page: CC + 'American_Eagle_Flight_4184_crashsite.jpg',
    credit: PD_NTSB, license: 'Public domain',
    see: { pt: 'O local do acidente do ATR 72 em Roselawn, visto de cima.', en: 'The Roselawn ATR 72 crash site from above.' },
    why: { pt: 'Gotas super-arrefecidas grandes formaram gelo atrás das botas pneumáticas, na zona dos ailerons, e a deflexão brusca ao recolher os flapes selou o acidente.', en: 'Large supercooled droplets built ice behind the pneumatic boots, in the aileron area, and the abrupt deflection on flap retraction sealed the accident.' },
    exam: { pt: 'Anti-gelo previne ANTES de entrar nas condições; degelo remove DEPOIS de acumular — e há gelo onde a bota não chega.', en: "Anti-ice prevents BEFORE entering the conditions; de-ice removes AFTER it builds — and some ice forms where the boot can't reach." },
  },
  P02: {
    src: '/study-sheets-cases/p02.png', page: CC + 'UAL_232_Fan.png',
    credit: PD_NTSB, license: 'Public domain',
    see: { pt: 'O disco do fan recuperado do DC-10 de Sioux City — a peça que se desintegrou.', en: 'The fan disk recovered from the Sioux City DC-10 — the part that disintegrated.' },
    why: { pt: 'Uma trinca de fadiga no disco passou sem ser detetada na inspeção; os fragmentos cortaram as três linhas hidráulicas.', en: 'A fatigue crack in the disk went undetected at inspection; the fragments cut all three hydraulic lines.' },
    exam: { pt: 'O metal mais quente e mais esforçado da turbina fica logo a seguir à combustão: as palhetas-guia.', en: "The turbine's hottest, hardest-worked metal sits right after combustion: the guide vanes." },
  },
  P04: {
    src: '/study-sheets-cases/p04.jpg', page: CC + TWA + '03.jpg',
    credit: PD_NTSB, license: 'Public domain',
    see: { pt: 'Outro ângulo da fuselagem reconstruída do TWA 800 em Ashburn.', en: 'Another angle of the reconstructed TWA 800 fuselage at Ashburn.' },
    why: { pt: 'A mistura de vapores de combustível e ar dentro do tanque central estava dentro da faixa inflamável, à espera de uma fonte de ignição.', en: 'The fuel-vapour and air mixture inside the centre tank was within the flammable range, waiting for an ignition source.' },
    exam: { pt: 'Mistura é razão por peso, com faixa que queima: rico e pobre são pontos da curva, não erros.', en: 'Mixture is a ratio by weight, with a range that burns: rich and lean are points on the curve, not errors.' },
  },
  P06: {
    src: '/study-sheets-cases/c12.png', page: CC + 'AS261jackscrew_261_still_lg.png',
    credit: PD_NTSB, license: 'Public domain',
    see: { pt: 'O jackscrew do estabilizador do Alaska 261 — o desgaste onde a rosca devia estar.', en: 'The Alaska 261 stabiliser jackscrew — the wear where the thread should be.' },
    why: { pt: 'Lubrificação insuficiente e intervalos de inspeção alargados desgastaram a rosca até à perda do controlo de arfagem.', en: 'Insufficient lubrication and stretched inspection intervals wore the thread away until pitch control was lost.' },
    exam: { pt: 'Onde há atrito, a lubrificação não é rotina: é a própria peça a sobreviver.', en: 'Where there is friction, lubrication is not routine: it is the part surviving.' },
  },
  P08: {
    src: '/study-sheets-cases/p08.jpg', page: CC + 'Atlantic_Southeast_Airlines_Flight_529_main_wreckage.jpg',
    credit: PD_NTSB, license: 'Public domain',
    see: { pt: 'Os destroços principais do EMB-120 do voo 529 na Geórgia.', en: "The main wreckage of Flight 529's EMB-120 in Georgia." },
    why: { pt: 'Uma trinca de fadiga na pá da hélice, nascida num ponto de corrosão, separou a pá em voo e o desequilíbrio arrancou o motor da asa.', en: 'A fatigue crack in the propeller blade, started at a corrosion pit, separated the blade in flight and the imbalance tore the engine off the wing.' },
    exam: { pt: 'Na pá, entalhe é início de trinca sob toneladas de força centrífuga: inspecionar e medir o tracking.', en: 'On a blade, a nick is the start of a crack under tons of centrifugal force: inspect and measure the tracking.' },
  },
  P09: {
    src: '/study-sheets-cases/p09.jpeg', page: CC + 'Aloha_Airlines_Flight_243_fuselage_left_side.jpeg',
    credit: PD_NTSB, license: 'Public domain',
    see: { pt: 'O lado esquerdo da fuselagem do Aloha 243, com a secção superior arrancada.', en: 'The left side of the Aloha 243 fuselage, with the upper section torn away.' },
    why: { pt: 'Fadiga e corrosão na junta sobreposta escaparam aos programas de inspeção da época.', en: 'Fatigue and corrosion in the lap joint escaped the inspection programmes of the day.' },
    exam: { pt: 'Inspeção é processo: método, registo e limites — não um olhar rápido antes de assinar.', en: 'Inspection is a process: method, records and limits — not a quick look before signing.' },
  },
  P10: {
    src: '/study-sheets-cases/p10.jpg', page: CC + 'Wreckage_from_ValuJet_Flight_592.jpg',
    credit: PD_FAA, license: 'Public domain',
    see: { pt: 'Destroços do DC-9 da ValuJet recuperados dos Everglades.', en: 'Wreckage of the ValuJet DC-9 recovered from the Everglades.' },
    why: { pt: 'O fogo dos geradores de oxigénio cresceu num porão sem deteção nem extinção, até o avião ficar incontrolável.', en: 'The oxygen-generator fire grew in a hold with no detection and no extinguishing, until the aeroplane was uncontrollable.' },
    exam: { pt: 'Proteção completa é deteção MAIS extinção: um sem o outro não protege nada.', en: 'Complete protection is detection PLUS extinguishing: one without the other protects nothing.' },
  },
  V03: {
    src: '/study-sheets-cases/v03.jpg', page: CC + 'Skyguide_Memorial.jpg',
    credit: { pt: 'Foto: Bloodgigle, CC BY-SA 4.0 — via Wikimedia Commons', en: 'Photo: Bloodgigle, CC BY-SA 4.0 — via Wikimedia Commons' }, license: 'CC BY-SA 4.0',
    see: { pt: 'O memorial às vítimas de Überlingen — esta foto é do memorial, não dos destroços.', en: 'The memorial to the victims of Überlingen — this photo shows the memorial, not wreckage.' },
    why: { pt: 'Um dos pilotos seguiu a instrução contrária do controlador em vez do aviso de resolução (RA) do seu TCAS, e os dois aviões desceram para a mesma altitude.', en: "One pilot followed the controller's opposing instruction instead of his TCAS resolution advisory (RA), and both aeroplanes descended to the same altitude." },
    exam: { pt: 'Aviso de resolução do TCAS manda mais que instrução do ATC: segue-se o RA.', en: 'A TCAS resolution advisory outranks an ATC instruction: follow the RA.' },
  },
  V05: {
    src: '/study-sheets-cases/v05.png', page: CC + 'AA965_main_wreckage_area.png',
    credit: PD_NTSB, license: 'Public domain',
    see: { pt: 'A área principal dos destroços do 757 do voo 965, na encosta perto de Cali.', en: "The main wreckage area of Flight 965's 757, on the hillside near Cali." },
    why: { pt: 'A tripulação selecionou no FMS um identificador de waypoint que não era o pretendido — uma letra chamou o ponto errado e o avião obedeceu ao programa errado.', en: 'The crew selected the wrong waypoint identifier in the FMS — one letter called the wrong point and the aeroplane obeyed the wrong programme.' },
    exam: { pt: 'O FMS voa o programa que recebeu: conferir o waypoint selecionado é trabalho humano.', en: 'The FMS flies the programme it was given: checking the selected waypoint is human work.' },
  },
  V06: {
    src: '/study-sheets-cases/c10.jpg', page: CC + 'Swissair_Flight_111_wreckage.jpg',
    credit: PD_FAA, license: 'Public domain',
    see: { pt: 'Destroços recuperados do voo 111, recompostos para a investigação.', en: 'Recovered wreckage of Flight 111, laid out for the investigation.' },
    why: { pt: 'O incêndio a bordo cortou a energia dos gravadores cerca de seis minutos antes do impacto — a memória do avião parou cedo.', en: "The onboard fire cut power to the recorders about six minutes before impact — the aeroplane's memory stopped early." },
    exam: { pt: 'FDR e CVR dependem de energia e de fiação íntegra: o que não foi gravado, ninguém recupera.', en: "The FDR and CVR depend on power and intact wiring: what wasn't recorded can't be recovered." },
  },
  V07: {
    src: '/study-sheets-cases/v07.jpg', page: CC + TWA + '04.jpg',
    credit: PD_NTSB, license: 'Public domain',
    see: { pt: 'A reconstrução do TWA 800 em Ashburn, vista de outro ângulo.', en: 'The TWA 800 reconstruction at Ashburn, from another angle.' },
    why: { pt: 'A fonte de ignição mais provável foi um curto-circuito na fiação: energia a entrar no tanque por fios cuja isolação não devia ter permitido esse caminho.', en: 'The most probable ignition source was a short circuit in the wiring: energy entering the tank through wires whose insulation should never have allowed that path.' },
    exam: { pt: 'Cablagem inspeciona-se como sistema crítico (EWIS), não como mobília.', en: 'Wiring is inspected as a critical system (EWIS), not as furniture.' },
  },
};
