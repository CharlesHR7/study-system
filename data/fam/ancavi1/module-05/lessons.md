# ANAC One · ANAC Aviônicos (MMA) — Módulo 5: Sistemas Elétricos de Aeronaves
*Módulo 5 do curso ANAC Aviônicos. Este módulo cobre o seu conteúdo em quatro lições, no padrão da casa: cada lição termina com um parágrafo On the ramp e os seus Key terms, a última lição traz a Licence bridge e o bloco Exam traps do módulo, e o módulo fecha com o seu glossário. A redação é ensino original da Hangar 101, organizado pela ementa oficial da habilitação Aviônicos (AVI) do MMA (RBAC 65 e documentos oficiais da ANAC); não é treino aprovado e nunca substitui dados aprovados. Este curso declara, desde a primeira página: não é treino aprovado, não concede licença nem habilitação, e não substitui os dados aprovados nem os manuais do fabricante.*

---

## Lesson 5.1 — Geração e distribuição: baterias, geradores e barramentos
O primeiro conceito a fixar é **Bateria de bordo**: a fonte de energia de arranque e de emergência, que alimenta os barramentos essenciais por tempo limitado quando a geração falha. Fixe-o com precisão, porque o exame — e o hangar — usarão o termo exatamente neste sentido, e linguagem frouxa sobre ele produz trabalho frouxo.
Em seguida, **Gerador e alternador de bordo**: a máquina acionada pelo motor que produz a energia elétrica em voo, com regulação de tensão para manter o barramento dentro dos limites. Os dois conceitos trabalham juntos na prática: o técnico que entende ambos consegue raciocinar sobre um caso que o manual só retrata de forma aproximada — que é a maioria dos casos reais.

É o gerador que repõe o que a bateria gastou no arranque: os circuitos de carga mostram os caminhos por que a energia volta à bateria em voo, com a regulação a decidir quanto entra.

<img src="/figures/originals/battery-charging-fig12-196-ancavi1-5-1.jpg" alt="Os dois circuitos de carga" width="720" loading="lazy" decoding="async">

*Figure — Os dois circuitos de carga — a figura original de FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-196 (obra do Governo dos EUA, domínio público).*

Por fim, **Barramentos e distribuição**: a organização da energia em barramentos — principal, essencial e de bateria — para que uma falha não apague os sistemas vitais. Uma disciplina atravessa os três: valores exatos e específicos de tipo — dimensões, limites, tensões, pressões e temperaturas — nunca são impressos neste curso de memória e nunca são aplicados de memória na aeronave. Eles vivem nos dados aprovados do tipo diante de você, e o hábito profissional que este curso constrói é ensinar o princípio aqui e consultar o valor lá, sempre.

É essa organização que a figura mostra: na arquitectura split-parallel, cada gerador alimenta o seu barramento e os barramentos só se ligam quando é preciso partilhar a carga.

<img src="/figures/originals/split-parallel-fig9-106-ancavi1-5-1.jpg" alt="Arquitectura split-parallel" width="720" loading="lazy" decoding="async">

*Figure — Arquitectura split-parallel — a figura original de FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-106 (obra do Governo dos EUA, domínio público).*

**On the ramp:** A bateria começa, o gerador sustenta, o barramento distribui: três papéis que a prova adora trocar.
**Key terms:** *Bateria de bordo* — a fonte de energia de arranque e de emergência, que alimenta os barramentos essenciais por tempo limitado quando a geração falha. *Gerador e alternador de bordo* — a máquina acionada pelo motor que produz a energia elétrica em voo, com regulação de tensão para manter o barramento dentro dos limites. *Barramentos e distribuição* — a organização da energia em barramentos — principal, essencial e de bateria — para que uma falha não apague os sistemas vitais. *AVI na prática* — a aplicação do conteúdo deste módulo na aeronave, sob dados aprovados, por um mecânico licenciado.


---

## Lesson 5.2 — Corrente contínua e corrente alternada de bordo
O primeiro conceito a fixar é **Sistema de corrente contínua**: o sistema de baixa tensão — tipicamente 28 V CC em aeronaves com esse arranjo — alimentado por bateria, geradores e retificadores. Fixe-o com precisão, porque o exame — e o hangar — usarão o termo exatamente neste sentido, e linguagem frouxa sobre ele produz trabalho frouxo.

<img src="/figures/originals/capacitor-in-fig12-123-ancavi1-5-2.jpg" alt="Gerador AC, interruptor e condensador (placas X/Y) com setas de corrente nos dois sentidos — a corrente 'atravessa' o circuito" width="720" loading="lazy" decoding="async">

*Figure — Gerador AC, interruptor e condensador (placas X/Y) com setas de corrente nos dois sentidos — a corrente "atravessa" o circuito — a figura original de FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-123 (obra do Governo dos EUA, domínio público).*

Em seguida, **Sistema de corrente alternada**: o sistema de bordo em corrente alternada, com frequência e tensão definidas pelo tipo, que alimenta cargas maiores e instrumentos específicos. Os dois conceitos trabalham juntos na prática: o técnico que entende ambos consegue raciocinar sobre um caso que o manual só retrata de forma aproximada — que é a maioria dos casos reais.
Por fim, **Inversor e TRU**: o inversor converte contínua em alternada e a unidade transformadora-retificadora (TRU) converte alternada em contínua, ligando os dois mundos de bordo. Uma disciplina atravessa os três: valores exatos e específicos de tipo — dimensões, limites, tensões, pressões e temperaturas — nunca são impressos neste curso de memória e nunca são aplicados de memória na aeronave. Eles vivem nos dados aprovados do tipo diante de você, e o hábito profissional que este curso constrói é ensinar o princípio aqui e consultar o valor lá, sempre.
**On the ramp:** 28 volts contínuos num lado, alternada trifásica no outro: cada sistema alimenta o que lhe pertence, e o inversor faz a ponte.
**Key terms:** *Sistema de corrente contínua* — o sistema de baixa tensão — tipicamente 28 V CC em aeronaves com esse arranjo — alimentado por bateria, geradores e retificadores. *Sistema de corrente alternada* — o sistema de bordo em corrente alternada, com frequência e tensão definidas pelo tipo, que alimenta cargas maiores e instrumentos específicos. *Inversor e TRU* — o inversor converte contínua em alternada e a unidade transformadora-retificadora (TRU) converte alternada em contínua, ligando os dois mundos de bordo. *AVI na prática* — a aplicação do conteúdo deste módulo na aeronave, sob dados aprovados, por um mecânico licenciado.


---

## Lesson 5.3 — Proteção de circuitos e fiação
O primeiro conceito a fixar é **Proteção de circuitos**: os disjuntores e fusíveis dimensionados para proteger a fiação contra sobrecorrente antes que o fio sobreaqueça, cada circuito com a sua proteção identificada. Fixe-o com precisão, porque o exame — e o hangar — usarão o termo exatamente neste sentido, e linguagem frouxa sobre ele produz trabalho frouxo.
Em seguida, **Fiação e chicotes**: os conjuntos de fios e cabos que ligam geração, barramentos e cargas, com identificação, fixação e proteção contra atrito e calor definidas nos dados aprovados. Os dois conceitos trabalham juntos na prática: o técnico que entende ambos consegue raciocinar sobre um caso que o manual só retrata de forma aproximada — que é a maioria dos casos reais.
Por fim, **Massa e ligação equipotencial (bonding)**: a ligação elétrica deliberada das estruturas e equipamentos à massa da aeronave, que fecha circuitos, escoa descargas e reduz interferências. Uma disciplina atravessa os três: valores exatos e específicos de tipo — dimensões, limites, tensões, pressões e temperaturas — nunca são impressos neste curso de memória e nunca são aplicados de memória na aeronave. Eles vivem nos dados aprovados do tipo diante de você, e o hábito profissional que este curso constrói é ensinar o princípio aqui e consultar o valor lá, sempre.
**On the ramp:** O disjuntor protege o fio, não o equipamento: frase curta que resolve metade das questões de proteção.
**Key terms:** *Proteção de circuitos* — os disjuntores e fusíveis dimensionados para proteger a fiação contra sobrecorrente antes que o fio sobreaqueça, cada circuito com a sua proteção identificada. *Fiação e chicotes* — os conjuntos de fios e cabos que ligam geração, barramentos e cargas, com identificação, fixação e proteção contra atrito e calor definidas nos dados aprovados. *Massa e ligação equipotencial (bonding)* — a ligação elétrica deliberada das estruturas e equipamentos à massa da aeronave, que fecha circuitos, escoa descargas e reduz interferências. *AVI na prática* — a aplicação do conteúdo deste módulo na aeronave, sob dados aprovados, por um mecânico licenciado.

---

## Lesson 5.4 — Iluminação, motores elétricos e serviços de bordo
O primeiro conceito a fixar é **Iluminação de bordo**: os circuitos de luzes externas — navegação, anticolisão e pouso — e de iluminação interna, cada um com proteção e comando próprios. Fixe-o com precisão, porque o exame — e o hangar — usarão o termo exatamente neste sentido, e linguagem frouxa sobre ele produz trabalho frouxo.
Em seguida, **Motores elétricos de bordo**: os motores que acionam flaps, trens, bombas e ventiladores, comandados por contactores e protegidos contra sobrecarga. Os dois conceitos trabalham juntos na prática: o técnico que entende ambos consegue raciocinar sobre um caso que o manual só retrata de forma aproximada — que é a maioria dos casos reais.
Por fim, **Cargas e análise de carga elétrica**: o levantamento das cargas ligadas a cada fonte e barramento, que demonstra que a geração disponível sustenta a configuração exigida, incluindo emergência. Uma disciplina atravessa os três: valores exatos e específicos de tipo — dimensões, limites, tensões, pressões e temperaturas — nunca são impressos neste curso de memória e nunca são aplicados de memória na aeronave. Eles vivem nos dados aprovados do tipo diante de você, e o hábito profissional que este curso constrói é ensinar o princípio aqui e consultar o valor lá, sempre.
**On the ramp:** Da luz de navegação ao motor do flap: as cargas de bordo são a razão de existir de todo o sistema elétrico.
**Key terms:** *Iluminação de bordo* — os circuitos de luzes externas — navegação, anticolisão e pouso — e de iluminação interna, cada um com proteção e comando próprios. *Motores elétricos de bordo* — os motores que acionam flaps, trens, bombas e ventiladores, comandados por contactores e protegidos contra sobrecarga. *Cargas e análise de carga elétrica* — o levantamento das cargas ligadas a cada fonte e barramento, que demonstra que a geração disponível sustenta a configuração exigida, incluindo emergência. *AVI na prática* — a aplicação do conteúdo deste módulo na aeronave, sob dados aprovados, por um mecânico licenciado.
**Licence bridge:** este módulo pertence à **habilitação Aviônicos (AVI)** do exame teórico do **MMA**, sob o **RBAC 65** e a **IS 00-003** da ANAC, com as provas específicas **AVI1 e AVI2 de 20 questões em 30 minutos** cada uma e aprovação com **70 por cento (nota 7,0) em cada prova**. O curso cobre a matéria como um mecânico deve conhecê-la; o exame cobra a ementa oficial, e nada nestas lições é o exame nem substitui as suas referências. No chão do hangar, nenhum dos dois governa o trabalho: **governam os dados aprovados** — os manuais do fabricante e os dados aprovados da aeronave diante de você.
**Exam traps:** *Disjuntor a proteger o equipamento (swapped concept)* — a proteção dimensiona-se pelo fio: a alternativa que a atribui ao equipamento troca a função do disjuntor e aceita fio desprotegido. *Inversor a fazer o trabalho da TRU (inverting word)* — o inversor converte CC em CA e a TRU converte CA em CC; a alternativa que inverte a conversão trocou os dois equipamentos. *Bateria como fonte principal em voo (right rule/wrong exception)* — em voo quem sustenta os barramentos é a geração; a bateria é arranque e emergência por tempo limitado — a alternativa promove a exceção a regra. *Bonding dispensável por ser estrutura metálica (extra/missing step)* — a continuidade elétrica entre partes exige ligação verificada; a alternativa que a presume pela aparência omite a verificação que fecha o circuito.

---

## Module 5 Glossary

| Term | Meaning |
|---|---|
| Bateria de bordo | A fonte de energia de arranque e de emergência, que alimenta os barramentos essenciais por tempo limitado quando a geração falha |
| Gerador e alternador de bordo | A máquina acionada pelo motor que produz a energia elétrica em voo, com regulação de tensão para manter o barramento dentro dos limites |
| Barramentos e distribuição | A organização da energia em barramentos — principal, essencial e de bateria — para que uma falha não apague os sistemas vitais |
| Sistema de corrente contínua | O sistema de baixa tensão — tipicamente 28 V CC em aeronaves com esse arranjo — alimentado por bateria, geradores e retificadores |
| Sistema de corrente alternada | O sistema de bordo em corrente alternada, com frequência e tensão definidas pelo tipo, que alimenta cargas maiores e instrumentos específicos |
| Inversor e TRU | O inversor converte contínua em alternada e a unidade transformadora-retificadora (TRU) converte alternada em contínua, ligando os dois mundos de bordo |
| Proteção de circuitos | Os disjuntores e fusíveis dimensionados para proteger a fiação contra sobrecorrente antes que o fio sobreaqueça, cada circuito com a sua proteção identificada |
| Fiação e chicotes | Os conjuntos de fios e cabos que ligam geração, barramentos e cargas, com identificação, fixação e proteção contra atrito e calor definidas nos dados aprovados |
| Massa e ligação equipotencial (bonding) | A ligação elétrica deliberada das estruturas e equipamentos à massa da aeronave, que fecha circuitos, escoa descargas e reduz interferências |
| Iluminação de bordo | Os circuitos de luzes externas — navegação, anticolisão e pouso — e de iluminação interna, cada um com proteção e comando próprios |
| Motores elétricos de bordo | Os motores que acionam flaps, trens, bombas e ventiladores, comandados por contactores e protegidos contra sobrecarga |
| Cargas e análise de carga elétrica | O levantamento das cargas ligadas a cada fonte e barramento, que demonstra que a geração disponível sustenta a configuração exigida, incluindo emergência |
| AVI na prática | A aplicação do conteúdo deste módulo na aeronave, sob dados aprovados, por um mecânico licenciado |
