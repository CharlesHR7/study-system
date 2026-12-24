# ANAC One · ANAC Célula (MMA) — Módulo 10: Sistemas Elétricos de Aeronaves
*Módulo 10 do curso ANAC Célula. Este módulo cobre o seu conteúdo em quatro lições, no padrão da casa: cada lição termina com um parágrafo On the ramp e os seus Key terms, a última lição traz a Licence bridge, e o módulo fecha com o seu glossário. A redação é ensino original da Hangar 101, organizado pela ementa oficial da habilitação Célula do MMA (RBAC 65 e documentos oficiais da ANAC); não é treino aprovado e nunca substitui dados aprovados. Este curso declara, desde a primeira página: não é treino aprovado, não concede licença nem habilitação, e não substitui os dados aprovados nem os manuais do fabricante.*

---

## Lesson 10.1 — Arquitetura elétrica: geração, barramentos e distribuição
O primeiro conceito a fixar é **Barramento (bus)**: o ponto de distribuição elétrica do qual partem os circuitos, alimentado pelas fontes conforme a configuração do sistema. Fixe-o com precisão, porque o exame — e o hangar — usarão o termo exatamente neste sentido, e linguagem frouxa sobre ele produz trabalho frouxo.

<img src="/figures/originals/split-bus-fig9-104-anccel1-10-1.jpg" alt="Esquemático split-bus" width="720" loading="lazy" decoding="async">

*Figure — Esquemático split-bus — a figura original de FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-104 (obra do Governo dos EUA, domínio público).*


<img src="/figures/originals/parallel-power-fig9-105-anccel1-10-1.jpg" alt="Sistema de distribuição em paralelo (geradores ligados ao mesmo barramento via BPCU)" width="720" loading="lazy" decoding="async">

*Figure — Sistema de distribuição em paralelo (geradores ligados ao mesmo barramento via BPCU) — a figura original de FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-105 (obra do Governo dos EUA, domínio público).*

Em seguida, **Bateria e geradores**: a bateria fornece energia de arranque e de emergência; os geradores ou alternadores alimentam o sistema em operação normal. Os dois conceitos trabalham juntos na prática: o técnico que entende ambos consegue raciocinar sobre um caso que o manual só retrata de forma aproximada — que é a maioria dos casos reais.

<img src="/figures/originals/simple-generator-fig9-10-anccel1-10-1.jpg" alt="Gerador elementar" width="720" loading="lazy" decoding="async">

*Figure — Gerador elementar — a figura original de FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-10 (obra do Governo dos EUA, domínio público).*

Por fim, **Unidade de controlo do gerador (GCU)**: a unidade que regula a tensão do gerador e o protege e liga ao barramento conforme as condições do sistema. Uma disciplina atravessa os três: valores exatos e específicos de tipo — dimensões, limites, tensões, pressões e temperaturas — nunca são impressos neste curso de memória e nunca são aplicados de memória na aeronave. Eles vivem nos dados aprovados do tipo diante de você, e o hábito profissional que este curso constrói é ensinar o princípio aqui e consultar o valor lá, sempre.
**On the ramp:** Siga um fio do gerador à carga e atravessou a arquitetura inteira: geração, barramento, proteção, carga — sempre nesta ordem.
**Key terms:** *Barramento (bus)* — o ponto de distribuição elétrica do qual partem os circuitos, alimentado pelas fontes conforme a configuração do sistema. *Bateria e geradores* — a bateria fornece energia de arranque e de emergência; os geradores ou alternadores alimentam o sistema em operação normal. *Unidade de controlo do gerador (GCU)* — a unidade que regula a tensão do gerador e o protege e liga ao barramento conforme as condições do sistema. *Elétrica da célula na prática* — a aplicação do conteúdo deste módulo na aeronave, sob dados aprovados, por um mecânico licenciado.


---

## Lesson 10.2 — Cablagem: identificação, encaminhamento e reparos
O primeiro conceito a fixar é **Identificação de condutores**: a marcação dos fios por código impresso que identifica função, circuito e bitola ao longo de todo o encaminhamento. Fixe-o com precisão, porque o exame — e o hangar — usarão o termo exatamente neste sentido, e linguagem frouxa sobre ele produz trabalho frouxo.
Em seguida, **Raio de curvatura e fixação de chicotes**: os limites de dobra e os pontos de braçadeira que protegem os cabos contra fadiga, atrito e vibração. Os dois conceitos trabalham juntos na prática: o técnico que entende ambos consegue raciocinar sobre um caso que o manual só retrata de forma aproximada — que é a maioria dos casos reais.
Por fim, **Emenda (splice) e terminal**: a junção aprovada entre condutores e a terminação cravada que liga o fio ao componente, executadas com ferramenta e material definidos. Uma disciplina atravessa os três: valores exatos e específicos de tipo — dimensões, limites, tensões, pressões e temperaturas — nunca são impressos neste curso de memória e nunca são aplicados de memória na aeronave. Eles vivem nos dados aprovados do tipo diante de você, e o hábito profissional que este curso constrói é ensinar o princípio aqui e consultar o valor lá, sempre.
**On the ramp:** Um fio mal encaminhado é uma avaria com data marcada: a cablagem envelhece onde roça, não onde descansa.
**Key terms:** *Identificação de condutores* — a marcação dos fios por código impresso que identifica função, circuito e bitola ao longo de todo o encaminhamento. *Raio de curvatura e fixação de chicotes* — os limites de dobra e os pontos de braçadeira que protegem os cabos contra fadiga, atrito e vibração. *Emenda (splice) e terminal* — a junção aprovada entre condutores e a terminação cravada que liga o fio ao componente, executadas com ferramenta e material definidos. *Elétrica da célula na prática* — a aplicação do conteúdo deste módulo na aeronave, sob dados aprovados, por um mecânico licenciado.

---

## Lesson 10.3 — Proteções, interruptores e ligação à massa
O primeiro conceito a fixar é **Disjuntor (circuit breaker)**: o dispositivo de proteção rearmável que abre o circuito em sobrecarga, protegendo a cablagem contra sobreaquecimento. Fixe-o com precisão, porque o exame — e o hangar — usarão o termo exatamente neste sentido, e linguagem frouxa sobre ele produz trabalho frouxo.
Em seguida, **Ligação à massa (bonding)**: a ligação elétrica deliberada entre partes metálicas e a estrutura, para retorno de corrente, proteção contra raios e eliminação de estática. Os dois conceitos trabalham juntos na prática: o técnico que entende ambos consegue raciocinar sobre um caso que o manual só retrata de forma aproximada — que é a maioria dos casos reais.
Por fim, **Relé e contactor**: os interruptores comandados eletricamente que ligam circuitos de corrente elevada a partir de comandos de baixa corrente. Uma disciplina atravessa os três: valores exatos e específicos de tipo — dimensões, limites, tensões, pressões e temperaturas — nunca são impressos neste curso de memória e nunca são aplicados de memória na aeronave. Eles vivem nos dados aprovados do tipo diante de você, e o hábito profissional que este curso constrói é ensinar o princípio aqui e consultar o valor lá, sempre.
**On the ramp:** Cada disjuntor é uma pergunta respondida antecipadamente: quando ele abre, ele está a contar-lhe onde o circuito sofreu.
**Key terms:** *Disjuntor (circuit breaker)* — o dispositivo de proteção rearmável que abre o circuito em sobrecarga, protegendo a cablagem contra sobreaquecimento. *Ligação à massa (bonding)* — a ligação elétrica deliberada entre partes metálicas e a estrutura, para retorno de corrente, proteção contra raios e eliminação de estática. *Relé e contactor* — os interruptores comandados eletricamente que ligam circuitos de corrente elevada a partir de comandos de baixa corrente. *Elétrica da célula na prática* — a aplicação do conteúdo deste módulo na aeronave, sob dados aprovados, por um mecânico licenciado.

---

## Lesson 10.4 — Iluminação, baterias e manutenção elétrica da célula
O primeiro conceito a fixar é **Luzes de navegação e anticolisão**: as luzes exteriores regulamentares — posições vermelha, verde e branca, e os estroboscópicos e farol anticolisão — cuja condição faz parte da aeronavegabilidade. Fixe-o com precisão, porque o exame — e o hangar — usarão o termo exatamente neste sentido, e linguagem frouxa sobre ele produz trabalho frouxo.
Em seguida, **Bateria de chumbo-ácido e de níquel-cádmio**: as duas químicas clássicas das baterias de aeronaves, com manutenção, ventilação e cuidados distintos definidos pelo fabricante. Os dois conceitos trabalham juntos na prática: o técnico que entende ambos consegue raciocinar sobre um caso que o manual só retrata de forma aproximada — que é a maioria dos casos reais.

<img src="/figures/originals/nonspill-vent-fig12-192-anccel1-10-4.jpg" alt="Corte do tampão de ventilação anti-derrame em duas posições" width="720" loading="lazy" decoding="async">

*Figure — Corte do tampão de ventilação anti-derrame em duas posições — a figura original de FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-192 (obra do Governo dos EUA, domínio público).*


<img src="/figures/originals/lead-acid-fig12-191-anccel1-10-4.jpg" alt="Corte/anatomia rotulada da célula de chumbo-ácido" width="720" loading="lazy" decoding="async">

*Figure — Corte/anatomia rotulada da célula de chumbo-ácido — a figura original de FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-191 (obra do Governo dos EUA, domínio público).*


<img src="/figures/originals/lead-acid-fig9-32-anccel1-10-4.jpg" alt="Fotografia de uma bateria de chumbo-ácido inundada instalada no compartimento, com cabos e conectores ligados" width="720" loading="lazy" decoding="async">

*Figure — Fotografia de uma bateria de chumbo-ácido inundada instalada no compartimento, com cabos e conectores ligados — a figura original de FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-32 (obra do Governo dos EUA, domínio público).*

Por fim, **Ensaio de continuidade e de isolamento**: as verificações básicas de um circuito: caminho elétrico completo onde deve haver, e resistência elevada onde não deve haver caminho. Uma disciplina atravessa os três: valores exatos e específicos de tipo — dimensões, limites, tensões, pressões e temperaturas — nunca são impressos neste curso de memória e nunca são aplicados de memória na aeronave. Eles vivem nos dados aprovados do tipo diante de você, e o hábito profissional que este curso constrói é ensinar o princípio aqui e consultar o valor lá, sempre.
**On the ramp:** Trocar uma lâmpada é manutenção elétrica como outra qualquer: o circuito não sabe que o trabalho era 'só uma lâmpada'.
**Key terms:** *Luzes de navegação e anticolisão* — as luzes exteriores regulamentares — posições vermelha, verde e branca, e os estroboscópicos e farol anticolisão — cuja condição faz parte da aeronavegabilidade. *Bateria de chumbo-ácido e de níquel-cádmio* — as duas químicas clássicas das baterias de aeronaves, com manutenção, ventilação e cuidados distintos definidos pelo fabricante. *Ensaio de continuidade e de isolamento* — as verificações básicas de um circuito: caminho elétrico completo onde deve haver, e resistência elevada onde não deve haver caminho. *Elétrica da célula na prática* — a aplicação do conteúdo deste módulo na aeronave, sob dados aprovados, por um mecânico licenciado.
**Licence bridge:** este módulo pertence à **habilitação Célula (CEL)** do exame teórico do **MMA**, sob o **RBAC 65** e a **IS 00-003** da ANAC, com as provas específicas **CEL1 e CEL2 de 20 questões em 30 minutos** cada uma e aprovação com **70 por cento (nota 7,0) em cada prova**. O curso cobre a matéria como um mecânico deve conhecê-la; o exame cobra a ementa oficial, e nada nestas lições é o exame nem substitui as suas referências. No chão do hangar, nenhum dos dois governa o trabalho: **governam os dados aprovados** — os manuais do fabricante e os dados aprovados da aeronave diante de você.


---

## Module 10 Glossary

| Term | Meaning |
|---|---|
| Barramento (bus) | O ponto de distribuição elétrica do qual partem os circuitos, alimentado pelas fontes conforme a configuração do sistema |
| Bateria e geradores | A bateria fornece energia de arranque e de emergência; os geradores ou alternadores alimentam o sistema em operação normal |
| Unidade de controlo do gerador (GCU) | A unidade que regula a tensão do gerador e o protege e liga ao barramento conforme as condições do sistema |
| Elétrica da célula na prática | A aplicação do conteúdo deste módulo na aeronave, sob dados aprovados, por um mecânico licenciado |
| Identificação de condutores | A marcação dos fios por código impresso que identifica função, circuito e bitola ao longo de todo o encaminhamento |
| Raio de curvatura e fixação de chicotes | Os limites de dobra e os pontos de braçadeira que protegem os cabos contra fadiga, atrito e vibração |
| Emenda (splice) e terminal | A junção aprovada entre condutores e a terminação cravada que liga o fio ao componente, executadas com ferramenta e material definidos |
| Disjuntor (circuit breaker) | O dispositivo de proteção rearmável que abre o circuito em sobrecarga, protegendo a cablagem contra sobreaquecimento |
| Ligação à massa (bonding) | A ligação elétrica deliberada entre partes metálicas e a estrutura, para retorno de corrente, proteção contra raios e eliminação de estática |
| Relé e contactor | Os interruptores comandados eletricamente que ligam circuitos de corrente elevada a partir de comandos de baixa corrente |
| Luzes de navegação e anticolisão | As luzes exteriores regulamentares — posições vermelha, verde e branca, e os estroboscópicos e farol anticolisão — cuja condição faz parte da aeronavegabilidade |
| Bateria de chumbo-ácido e de níquel-cádmio | As duas químicas clássicas das baterias de aeronaves, com manutenção, ventilação e cuidados distintos definidos pelo fabricante |
| Ensaio de continuidade e de isolamento | As verificações básicas de um circuito: caminho elétrico completo onde deve haver, e resistência elevada onde não deve haver caminho |
