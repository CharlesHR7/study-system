# ANAC One · ANAC Aviônicos (MMA) — Módulo 3: Eletrônica Digital
*Módulo 3 do curso ANAC Aviônicos. Este módulo cobre o seu conteúdo em quatro lições, no padrão da casa: cada lição termina com um parágrafo On the ramp e os seus Key terms, a última lição traz a Licence bridge e o bloco Exam traps do módulo, e o módulo fecha com o seu glossário. A redação é ensino original da Hangar 101, organizado pela ementa oficial da habilitação Aviônicos (AVI) do MMA (RBAC 65 e documentos oficiais da ANAC); não é treino aprovado e nunca substitui dados aprovados. Este curso declara, desde a primeira página: não é treino aprovado, não concede licença nem habilitação, e não substitui os dados aprovados nem os manuais do fabricante.*

---

## Lesson 3.1 — Sistemas de numeração: binário, octal e hexadecimal
O primeiro conceito a fixar é **Sistema binário**: o sistema de numeração de base 2, com os dígitos 0 e 1, em que cada posição vale o dobro da anterior — a linguagem interna dos sistemas digitais. Fixe-o com precisão, porque o exame — e o hangar — usarão o termo exatamente neste sentido, e linguagem frouxa sobre ele produz trabalho frouxo.
Em seguida, **Octal e hexadecimal**: os sistemas de base 8 e de base 16, usados como escrita compacta de números binários longos em manuais e equipamentos digitais. Os dois conceitos trabalham juntos na prática: o técnico que entende ambos consegue raciocinar sobre um caso que o manual só retrata de forma aproximada — que é a maioria dos casos reais.
Por fim, **Bit e byte**: o bit é a unidade mínima de informação, 0 ou 1; o byte é o agrupamento de 8 bits com que os sistemas digitais organizam dados e endereços. Uma disciplina atravessa os três: valores exatos e específicos de tipo — dimensões, limites, tensões, pressões e temperaturas — nunca são impressos neste curso de memória e nunca são aplicados de memória na aeronave. Eles vivem nos dados aprovados do tipo diante de você, e o hábito profissional que este curso constrói é ensinar o princípio aqui e consultar o valor lá, sempre.
**On the ramp:** O computador de bordo conta em binário; o técnico traduz: 1010 não é mil e dez, é dez.
**Key terms:** *Sistema binário* — o sistema de numeração de base 2, com os dígitos 0 e 1, em que cada posição vale o dobro da anterior — a linguagem interna dos sistemas digitais. *Octal e hexadecimal* — os sistemas de base 8 e de base 16, usados como escrita compacta de números binários longos em manuais e equipamentos digitais. *Bit e byte* — o bit é a unidade mínima de informação, 0 ou 1; o byte é o agrupamento de 8 bits com que os sistemas digitais organizam dados e endereços. *AVI na prática* — a aplicação do conteúdo deste módulo na aeronave, sob dados aprovados, por um mecânico licenciado.

---

## Lesson 3.2 — Portas lógicas e tabelas-verdade
O primeiro conceito a fixar é **Portas lógicas AND, OR e NOT**: os circuitos elementares que executam as operações lógicas básicas: AND exige todas as entradas, OR exige pelo menos uma e NOT inverte a entrada. Fixe-o com precisão, porque o exame — e o hangar — usarão o termo exatamente neste sentido, e linguagem frouxa sobre ele produz trabalho frouxo.
Em seguida, **Tabela-verdade**: a tabela que lista todas as combinações de entradas de um circuito lógico e a saída correspondente a cada combinação. Os dois conceitos trabalham juntos na prática: o técnico que entende ambos consegue raciocinar sobre um caso que o manual só retrata de forma aproximada — que é a maioria dos casos reais.
Por fim, **Álgebra booleana**: a álgebra dos valores lógicos 0 e 1, com as operações AND, OR e NOT, usada para descrever e simplificar circuitos digitais. Uma disciplina atravessa os três: valores exatos e específicos de tipo — dimensões, limites, tensões, pressões e temperaturas — nunca são impressos neste curso de memória e nunca são aplicados de memória na aeronave. Eles vivem nos dados aprovados do tipo diante de você, e o hábito profissional que este curso constrói é ensinar o princípio aqui e consultar o valor lá, sempre.
**On the ramp:** AND só sai 1 com todos a 1; OR basta um. A tabela-verdade não mente — consulte-a em vez de decorar o circuito.
**Key terms:** *Portas lógicas AND, OR e NOT* — os circuitos elementares que executam as operações lógicas básicas: AND exige todas as entradas, OR exige pelo menos uma e NOT inverte a entrada. *Tabela-verdade* — a tabela que lista todas as combinações de entradas de um circuito lógico e a saída correspondente a cada combinação. *Álgebra booleana* — a álgebra dos valores lógicos 0 e 1, com as operações AND, OR e NOT, usada para descrever e simplificar circuitos digitais. *AVI na prática* — a aplicação do conteúdo deste módulo na aeronave, sob dados aprovados, por um mecânico licenciado.

---

## Lesson 3.3 — Circuitos combinatórios e sequenciais
O primeiro conceito a fixar é **Circuito combinatório**: o circuito digital cuja saída depende apenas das entradas presentes, sem memória de estados anteriores. Fixe-o com precisão, porque o exame — e o hangar — usarão o termo exatamente neste sentido, e linguagem frouxa sobre ele produz trabalho frouxo.
Em seguida, **Circuito sequencial e flip-flop**: o circuito digital cuja saída depende também do estado anterior, guardado em elementos de memória como o flip-flop. Os dois conceitos trabalham juntos na prática: o técnico que entende ambos consegue raciocinar sobre um caso que o manual só retrata de forma aproximada — que é a maioria dos casos reais.
Por fim, **Clock**: o sinal periódico que sincroniza as operações dos circuitos digitais, marcando o ritmo a que os estados mudam. Uma disciplina atravessa os três: valores exatos e específicos de tipo — dimensões, limites, tensões, pressões e temperaturas — nunca são impressos neste curso de memória e nunca são aplicados de memória na aeronave. Eles vivem nos dados aprovados do tipo diante de você, e o hábito profissional que este curso constrói é ensinar o princípio aqui e consultar o valor lá, sempre.
**On the ramp:** Combinatório responde ao presente; sequencial lembra o passado. Saber qual é qual decide onde procurar a avaria.
**Key terms:** *Circuito combinatório* — o circuito digital cuja saída depende apenas das entradas presentes, sem memória de estados anteriores. *Circuito sequencial e flip-flop* — o circuito digital cuja saída depende também do estado anterior, guardado em elementos de memória como o flip-flop. *Clock* — o sinal periódico que sincroniza as operações dos circuitos digitais, marcando o ritmo a que os estados mudam. *AVI na prática* — a aplicação do conteúdo deste módulo na aeronave, sob dados aprovados, por um mecânico licenciado.

---

## Lesson 3.4 — Conversão de dados e barramentos digitais
O primeiro conceito a fixar é **Conversor analógico-digital (ADC)**: o circuito que converte um sinal contínuo, como a saída de um sensor, em valores digitais que o computador de bordo pode processar. Fixe-o com precisão, porque o exame — e o hangar — usarão o termo exatamente neste sentido, e linguagem frouxa sobre ele produz trabalho frouxo.

<img src="/figures/originals/adc-diagram-fig10-29-ancavi1-3-4.jpg" alt="Diagrama de blocos do computador digital de dados do ar" width="720" loading="lazy" decoding="async">

*Figure — Diagrama de blocos do computador digital de dados do ar — a figura original de FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-29 (obra do Governo dos EUA, domínio público).*

Em seguida, **Conversor digital-analógico (DAC)**: o circuito que converte valores digitais em sinal analógico, para comandar atuadores, indicadores e saídas de áudio. Os dois conceitos trabalham juntos na prática: o técnico que entende ambos consegue raciocinar sobre um caso que o manual só retrata de forma aproximada — que é a maioria dos casos reais.
Por fim, **Barramento de dados**: o canal partilhado por onde computadores e unidades de bordo trocam dados digitais segundo um protocolo definido, cada mensagem com a sua identificação. Uma disciplina atravessa os três: valores exatos e específicos de tipo — dimensões, limites, tensões, pressões e temperaturas — nunca são impressos neste curso de memória e nunca são aplicados de memória na aeronave. Eles vivem nos dados aprovados do tipo diante de você, e o hábito profissional que este curso constrói é ensinar o princípio aqui e consultar o valor lá, sempre.
**On the ramp:** O mundo do sensor é analógico, o do computador é digital: entre os dois vive um conversor, e os dados viajam em barramentos com regras próprias.
**Key terms:** *Conversor analógico-digital (ADC)* — o circuito que converte um sinal contínuo, como a saída de um sensor, em valores digitais que o computador de bordo pode processar. *Conversor digital-analógico (DAC)* — o circuito que converte valores digitais em sinal analógico, para comandar atuadores, indicadores e saídas de áudio. *Barramento de dados* — o canal partilhado por onde computadores e unidades de bordo trocam dados digitais segundo um protocolo definido, cada mensagem com a sua identificação. *AVI na prática* — a aplicação do conteúdo deste módulo na aeronave, sob dados aprovados, por um mecânico licenciado.
**Licence bridge:** este módulo pertence à **habilitação Aviônicos (AVI)** do exame teórico do **MMA**, sob o **RBAC 65** e a **IS 00-003** da ANAC, com as provas específicas **AVI1 e AVI2 de 20 questões em 30 minutos** cada uma e aprovação com **70 por cento (nota 7,0) em cada prova**. O curso cobre a matéria como um mecânico deve conhecê-la; o exame cobra a ementa oficial, e nada nestas lições é o exame nem substitui as suas referências. No chão do hangar, nenhum dos dois governa o trabalho: **governam os dados aprovados** — os manuais do fabricante e os dados aprovados da aeronave diante de você.


**Exam traps:** *1010 lido como mil e dez (neighbour number)* — em binário, 1010 vale dez; a alternativa que o lê em decimal troca a base e erra o valor por ordens de grandeza. *AND que basta uma entrada (swapped concept)* — quem basta uma entrada é a OR; a AND exige todas — a alternativa trocou as duas portas mais básicas. *ADC a fazer o caminho inverso (inverting word)* — o ADC converte analógico em digital; a alternativa que o usa para gerar o sinal analógico descreve o DAC. *Flip-flop sem memória (extra/missing step)* — o circuito sequencial depende do estado guardado; a alternativa que o trata como combinatório apaga a memória da definição.

---

## Module 3 Glossary

| Term | Meaning |
|---|---|
| Sistema binário | O sistema de numeração de base 2, com os dígitos 0 e 1, em que cada posição vale o dobro da anterior — a linguagem interna dos sistemas digitais |
| Octal e hexadecimal | Os sistemas de base 8 e de base 16, usados como escrita compacta de números binários longos em manuais e equipamentos digitais |
| Bit e byte | O bit é a unidade mínima de informação, 0 ou 1; o byte é o agrupamento de 8 bits com que os sistemas digitais organizam dados e endereços |
| Portas lógicas AND, OR e NOT | Os circuitos elementares que executam as operações lógicas básicas: AND exige todas as entradas, OR exige pelo menos uma e NOT inverte a entrada |
| Tabela-verdade | A tabela que lista todas as combinações de entradas de um circuito lógico e a saída correspondente a cada combinação |
| Álgebra booleana | A álgebra dos valores lógicos 0 e 1, com as operações AND, OR e NOT, usada para descrever e simplificar circuitos digitais |
| Circuito combinatório | O circuito digital cuja saída depende apenas das entradas presentes, sem memória de estados anteriores |
| Circuito sequencial e flip-flop | O circuito digital cuja saída depende também do estado anterior, guardado em elementos de memória como o flip-flop |
| Clock | O sinal periódico que sincroniza as operações dos circuitos digitais, marcando o ritmo a que os estados mudam |
| Conversor analógico-digital (ADC) | O circuito que converte um sinal contínuo, como a saída de um sensor, em valores digitais que o computador de bordo pode processar |
| Conversor digital-analógico (DAC) | O circuito que converte valores digitais em sinal analógico, para comandar atuadores, indicadores e saídas de áudio |
| Barramento de dados | O canal partilhado por onde computadores e unidades de bordo trocam dados digitais segundo um protocolo definido, cada mensagem com a sua identificação |
| AVI na prática | A aplicação do conteúdo deste módulo na aeronave, sob dados aprovados, por um mecânico licenciado |
