# Cases — protótipo Aloha 243 (19/dez/2026)

Branch `cases-aloha-prototipo`. **Nada mergeado, deployado ou publicado.**
Aprovação do Charles: casos conhecidos de investigações, ligados ao resto
do site (Inspection, Safety/Human Factors, EWIS, Fuel Tank Safety…).

## Desenho

- **Zero SQL, zero migração:** casos vivem em código (`src/lib/cases.ts`),
  página `/app/cases` (lista de cartões completos; com 1 caso, cartão
  expandido é a leitura certa; com muitos, evolui para lista + página por
  caso usando o mesmo `slug`). Entrada de navegação proposta: Shelf 05
  (Community & Resources), ao lado de History e News — já ligada na branch.
- Estrutura fixa por caso: What happened / What the investigation found /
  The cause (official) / The maintenance lesson / Related learning.
- Regras: só factos de relatórios oficiais, escrita original, tom sóbrio,
  sem culpa além das conclusões oficiais, vítimas com respeito, ligações
  de aprendizagem só onde tecnicamente justificadas.
- **Follow-on quando crescer:** tabela `CaseEntry` gémea de
  `HistoryEntry`/`NewsPost` + admin (exige SQL idempotente antes do merge,
  lição de 16/dez); ligações inversas (History 737 → caso; página do curso
  → caso); "Test your knowledge" por caso ligado a tópicos de questões.

## Caso protótipo

Aloha Airlines Flight 243 (1988, 737-200, NTSB/AAR-89/03) — texto em
`src/lib/cases.ts`. Ligações: Inspection One (`/app/training/insp1`),
Human Factors One (`/app/training/hf1`), History (`/app/history`; entrada
737 no lote de transporte em produção — ligar por âncora quando existir).

## Shortlist ordenada dos próximos casos

| # | Caso | Lição de manutenção | Ligação de estudo |
|---|---|---|---|
| 1 | TWA 800 (1996, 747) | Ignição de vapor de combustível no tanque central; SFAR 88, inertização | Fuel Tank Safety One |
| 2 | Alaska Airlines 261 (2000, MD-83) | Jackscrew do estabilizador: lubrificação, desgaste, intervalos estendidos | Inspection One · Human Factors |
| 3 | DC-10 cargo door — Turkish 981 (1974) / AA 96 (1972) | Fecho da porta, venting, AD não cumprida a tempo | Inspection One · estruturas |
| 4 | United 232 Sioux City (1989, DC-10) | Falha de disco de fan, perda total de hidráulica, segregação de sistemas | Sistemas hidráulicos · Human Factors |
| 5 | JAL 123 (1985, 747) | Reparo estrutural incorreto da antepara de pressão, fadiga | Estruturas · Inspection One |
| 6 | ValuJet 592 (1996, DC-9) | Geradores químicos de oxigénio como carga; hazmat | Dangerous goods · Human Factors |
| 7 | Helios 522 (2005, 737) | Pressurização em manual, avisos ignorados, incapacitação | Pressurização · Human Factors |
| 8 | American Eagle 4184 Roselawn (1994, ATR 72) | Gelo, boot de degelo, envelope em holding | Winter Operations One · ATR |
| 9 | British Airways 5390 (1990, BAC 1-11) | Para-brisas com parafusos errados, torque e controlo de peças | Inspection One · Human Factors |
| 10 | Swissair 111 (1998, MD-11) | Arco elétrico, isolamento de cablagem, materiais inflamáveis | EWIS One |

Ordem = força da lição × ligação direta a curso existente. Cada caso
exige leitura do relatório oficial antes de escrever.

## /instructions — drift proposto

`insEd2` (ou parágrafo editorial equivalente) ganharia, com aprovação:
*"Cases reads known investigations with a mechanic's eyes: what happened,
what the investigation found, and the maintenance lesson — linked to the
courses where the lesson lives."* (4 idiomas.) User-visible → nota de
mailbox pré-autorizada aplica-se no deploy.

## Para publicar

1. Charles aprova formato + texto do Aloha.
2. Merge + deploy (sem SQL — casos em código).
3. Frase no /instructions (4 idiomas) + nota na mailbox.
4. Lote seguinte pela shortlist, em doses.
