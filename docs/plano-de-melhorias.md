# Plano de melhorias do Hangar 101

Documento de contexto para quem for evoluir este sistema, seja dev da Forge ou sessão do Claude Code. Ele registra o que foi decidido em 14/dez/2026, a ordem das etapas e como cada tarefa é feita.

Leia inteiro antes da primeira tarefa. Se uma decisão daqui precisar mudar, altere este arquivo no mesmo PR que muda a prática e registre na seção [Histórico de decisões](#histórico-de-decisões).

## 1. Contexto

### O produto

O **Hangar 101** é uma plataforma de cursos preparatórios para mecânicos de aeronaves, de um cliente canadense. O público principal busca a licença AME da Transport Canada. A plataforma também cobre FAA (A&P), ANAC (MMA), EASA Part-66, cursos de familiarização de aeronaves (FAM) e Training.

- **Marca:** o nome oficial é **Hangar 101**. "AME One", "FAA One", "ANAC One" etc. são **produtos/cursos** dentro dela, não a marca.
- **Idiomas do site:** inglês, português, espanhol e francês. Os quatro continuam.
- **Identidade visual:** as cores navy e âmbar e o mascote são os mesmos do Instagram do cliente e **devem ser mantidos**.

### A relação

O cliente da Forge é o Charles (GitHub `CharlesHR7`). O projeto **não é cobrado**: a Forge entra como sócia do Hangar 101. Por isso, nenhuma tarefa registra horas, nem mesmo as de manutenção.

O repositório será **transferido para a organização `ForgeSoftwareBrasil`**. Até a transferência, ele está em `CharlesHR7/study-system`.

### O ponto de partida

O sistema foi construído com *vibe coding* por alguém sem experiência profissional em desenvolvimento. Ele funciona e está em produção com usuários e pagamentos reais. O que ele não tem é engenharia em volta.

O levantamento abaixo é de 14/dez/2026:

| Item | Situação |
|---|---|
| Stack | Next.js 15 (App Router), React 19, TypeScript, Tailwind v4, shadcn/ui, Prisma 6, PostgreSQL (Neon), Stripe, Resend, Vercel Blob |
| Testes | Nenhum |
| CI | Nenhum (não há `.github/`) |
| Histórico | 552 commits, 541 do mesmo autor, todos direto na `main` |
| Schema do banco | Aplicado com `prisma db push`. Alterações de produção são `.sql` rodados à mão no editor do Neon e commitados na raiz |
| API | 102 rotas em `src/app/api`. 66 delas chamam o Prisma direto, e nenhuma valida entrada com Zod |
| Tipagem | 140 usos de `any` e 32 `eslint-disable` |
| Arquivos gigantes | `src/lib/i18n.tsx` (7.934 linhas), `src/lib/compass.ts` (3.806), `src/components/study/AdvancedEngine.tsx` (2.780), `src/app/app/m/logbook/LogbookUI.tsx` (2.223), `src/app/api/stripe/webhook/route.ts` (1.014) |
| Autenticação | Própria: senha em PBKDF2, sessão em cookie assinado com HMAC (`ameone_session`) e validada no `src/middleware.ts`. Login com Google também |
| Dependências | `npm audit` acusa vulnerabilidades críticas e altas, incluindo `next`. Há dependências sem uso (`@supabase/supabase-js`, `@elevenlabs/react`, esta fixada em `latest`) |
| Conteúdo | Questões e cursos em cerca de 1.070 JSONs em `data/` |

## 2. Fluxo de trabalho

### Rotina e skills da Forge

Este projeto segue a **rotina da Forge**, empacotada no plugin [`forge-playbook`](https://github.com/ForgeSoftwareBrasil/forge-playbook). O repositório do plugin é privado: sua conta do GitHub precisa ter acesso a ele.

Para instalar, rode no Claude Code:

```
/plugin marketplace add ForgeSoftwareBrasil/forge-playbook
/plugin install forge-playbook@forge
```

As dependências do plugin estão no [README do forge-playbook](https://github.com/ForgeSoftwareBrasil/forge-playbook#dependências).

| Situação | Skill | Link |
|---|---|---|
| Implementar uma tarefa planejada deste documento | `forge-feature` | [skills/forge-feature/SKILL.md](https://github.com/ForgeSoftwareBrasil/forge-playbook/blob/main/skills/forge-feature/SKILL.md) |
| Corrigir um bug encontrado no caminho ou reportado | `forge-manutencao` | [skills/forge-manutencao/SKILL.md](https://github.com/ForgeSoftwareBrasil/forge-playbook/blob/main/skills/forge-manutencao/SKILL.md) |
| Subir uma versão para produção | `/forge-entrega` | [skills/forge-entrega/SKILL.md](https://github.com/ForgeSoftwareBrasil/forge-playbook/blob/main/skills/forge-entrega/SKILL.md) |
| Rotina geral (padrões, portões, definição de pronto) | carregada sozinha quando existe `.forge` | [rotina/forge-rotina.md](https://github.com/ForgeSoftwareBrasil/forge-playbook/blob/main/rotina/forge-rotina.md) |
| Templates (`CLAUDE.md`, `CODING_STANDARDS.md`, ficha do cliente, ADR, CI) | — | [templates/](https://github.com/ForgeSoftwareBrasil/forge-playbook/tree/main/templates) |

O kickoff (`/forge-kickoff`) **não** se aplica: o projeto já existe. A etapa 0 cumpre os passos do kickoff que fazem sentido para um repositório herdado.

#### Adaptações da rotina neste projeto

- **Sem horas.** O portão de horas da `forge-manutencao` (passo 5) é pulado, porque não há cobrança. O issue continua sendo o registro do atendimento.
- **Branch `staging`.** A `forge-feature` abre o PR direto para a `main`. Aqui, a tarefa passa antes pela `staging` (veja abaixo).
- **Prefixos de branch.** Além de `feat/` e `fix/`, usamos `chore/` e `refactor/`. O guardrail da Forge só bloqueia push na `main`, então esses prefixos funcionam.

Outras skills citadas no plano:

- `grilling`/`grill-me`: alinhar decisões abertas antes de começar uma etapa.
- `tdd`: TDD.
- `code-review`: revisão de código.
- `diagnosing-bugs`: diagnóstico de bugs.
- `webapp-testing`: testes Playwright, do plugin `example-skills` em [anthropics/skills](https://github.com/anthropics/skills).
- `impeccable`: design de interface, em [pbakaus/impeccable](https://github.com/pbakaus/impeccable).

### Branches

```
main      ← produção (Vercel production)
staging   ← homologação (Vercel, banco de staging, Stripe em modo teste)

feat/<nº-issue>-<slug>      nova funcionalidade ou melhoria
fix/<nº-issue>-<slug>       correção de bug
chore/<nº-issue>-<slug>     infraestrutura, configuração, limpeza
refactor/<nº-issue>-<slug>  refatoração sem mudança de comportamento
```

Ciclo de cada tarefa:

1. Crie a branch **a partir da `main`** atualizada (`git switch main && git pull && git switch -c <prefixo>/<nº>-<slug>`).
2. Siga a `forge-feature` (ou a `forge-manutencao`, para bug) até o PR.
3. Abra o **PR para a `staging`**. Com o CI verde, um dev da Forge faz o merge e testa no ambiente de staging.
4. Validada a staging, abra o **PR da mesma branch para a `main`**. O merge exige o OK do Charles, que valida a staging. O deploy em produção segue a `/forge-entrega`.
5. Depois do merge na `main`, **apague a branch** (local e remota).

Por que a branch sai da `main`, e não da `staging`? Para que cada PR para a `main` leve só a sua tarefa, sem herdar o que ainda está em homologação. Se a `staging` acumular algo que nunca for para produção, recrie-a a partir da `main`.

### Quem aprova o quê

| Ação | Quem |
|---|---|
| Merge de PR na `staging` | Dev da Forge, com CI verde |
| Merge de PR na `main` | Dev da Forge, depois do OK do Charles |
| Deploy em produção | Aprovado pelo Charles |
| Qualquer comando contra o banco de produção | Só com aprovação explícita, e nunca pelo Claude sem ela |
| Apagar branches antigas ou dados do cliente | Charles |

O Claude **nunca** faz merge, push na `main` ou deploy. O guardrail da Forge bloqueia isso.

A `main` e a `staging` ficam protegidas no GitHub: só aceitam PR, e só com CI verde.

### Trabalho do Charles durante as melhorias

O Charles passa a usar o mesmo fluxo de issue, branch e PR. Até o fim da **etapa 4**, ele mexe só em **conteúdo** (`data/`), sempre por PR. Mudanças de código dele passam pelo fluxo normal. Assim, a refatoração não briga com commits paralelos.

### Organização no GitHub

- Cada **etapa** é um **milestone** e uma **label** `etapa-N`.
- Cada **tarefa** é uma **issue** no repositório. O GitHub Project da Forge acompanha o andamento.
- As tarefas listadas nas etapas abaixo são **candidatas**: viram issues quando a etapa começa, com critérios de aceite claros (exigência do passo 1 da `forge-feature`).
- As etapas são **sequenciais**: uma começa quando a anterior estiver em produção. A única exceção é a direção visual da etapa 5 (veja abaixo).

### Idioma

| O quê | Idioma |
|---|---|
| Documentação, ADRs, issues, commits e PRs | Português. O prefixo do conventional commit fica em inglês (`feat:`, `fix:`, `chore:`) |
| Código (variáveis, funções, arquivos, tabelas) | Inglês |
| Textos do site para o usuário | Os quatro idiomas atuais (EN, PT, ES, FR). Todo texto novo entra nos quatro |

### Estratégia de testes

TDD puro em código legado que não foi escrito para ser testado trava o trabalho. A estratégia é híbrida:

- **Código novo e bugs:** TDD estrito (skill `tdd`), como a `forge-feature` e a `forge-manutencao` exigem. Bug corrigido sempre começa por um teste que falha.
- **Antes de refatorar código existente:** escreva **testes de caracterização**, que congelam o comportamento atual (inclusive o estranho). Refatore com eles verdes. Corrigir comportamento é outra tarefa.
- **Fluxos críticos:** testes ponta a ponta com Playwright (skill `webapp-testing`). São eles: cadastro e login, checkout e webhook do Stripe, bloqueio de módulo por entitlement e plano.
- **Ferramentas:** Vitest para unidade e integração, Playwright para ponta a ponta.
- **Cobertura:** medida por módulo tocado, não como número global. Código que você mexe sai com teste.

## 3. Etapas

Ordem acordada: **0 → 1 → 2 → 3 → 4 → 5**.

| # | Etapa | Por que nesta posição |
|---|---|---|
| 0 | Fundação | Rede de segurança (testes, CI, staging, migrations) para todas as outras |
| 1 | Segurança | Há usuários e pagamentos reais, e nenhuma rota valida entrada |
| 2 | Pontas soltas | Limpeza barata, que tira ruído antes de mexer na estrutura |
| 3 | Arquitetura | Define onde cada coisa mora antes de reorganizar as features |
| 4 | Refatoração de features | Quebra os arquivos gigantes já sobre a arquitetura nova |
| 5 | Design (identidade visual) | Por último, para não redesenhar componentes que a refatoração ainda mexe |

### Etapa 0: Fundação

**Objetivo:** ninguém mexe em código de produção sem teste, CI e um lugar para homologar.

Pré-requisito: o repositório transferido para `ForgeSoftwareBrasil` (feito pelo Charles) e acesso da Forge a Vercel, Neon e Stripe.

Tarefas candidatas:

1. **Kit Forge no repositório:** `.forge`, `CLAUDE.md` (já criado junto com este plano; completar a partir do [template](https://github.com/ForgeSoftwareBrasil/forge-playbook/blob/main/templates/CLAUDE.md)), `CODING_STANDARDS.md`, `docs/cliente.md` (ficha do projeto, descrevendo a sociedade, sem parte comercial), `docs/adr/`, `.github/pull_request_template.md` e `.github/dependabot.yml`. Ativar os alertas do Dependabot e criar as labels `bug`, `manutencao` e `etapa-0` a `etapa-5`.
2. **Skills de engenharia:** rodar `/setup-matt-pocock-skills` (GitHub como issue tracker, labels padrão, single-context). Só o usuário roda esse comando.
3. **Scripts e ferramentas:** `lint`, `typecheck` e `test` no `package.json`, com Vitest configurado.
4. **Pre-commit:** husky (skill `setup-pre-commit`) com gitleaks, conforme o passo 5 da `forge-kickoff`.
5. **CI:** `.github/workflows/ci.yml` a partir do [template](https://github.com/ForgeSoftwareBrasil/forge-playbook/tree/main/templates/github/workflows), rodando lint, typecheck e test em todo PR.
6. **Correção da CSP em desenvolvimento:** a CSP do `next.config.ts` bloqueia `'unsafe-eval'`, que o React precisa em modo dev. Sem isso, `npm run dev` não hidrata a página e os formulários não funcionam. A correção (liberar `'unsafe-eval'` só quando `NODE_ENV !== 'production'`) já está pronta num `git stash` chamado `fix csp dev (etapa 0)` na máquina do Arthur.
7. **`.env.example` completo:** hoje faltam `DATABASE_URL`, `AUTH_SECRET`, `ADMIN_EMAILS`, `BLOB_READ_WRITE_TOKEN`, `RESEND_API_KEY`, `RESEND_FROM`, `MAIL_FROM` e `NEXT_PUBLIC_SUPPORT_URL`. O app quebra sem `AUTH_SECRET`.
8. **Baseline de migrations:** adotar o `prisma migrate`, com uma migration inicial gerada a partir do schema atual. Ela é marcada como aplicada em produção (`prisma migrate resolve --applied`), **só com aprovação explícita**. Os `.sql` da raiz saem do repositório (vão para a etapa 2 se for preciso conferir algo antes). Registrar em ADR.
9. **Ambiente de staging:** branch `staging` criada a partir da `main`. Deploy na Vercel ligado a ela, uma branch do Neon como banco e Stripe em modo teste. Proteção de branch na `main` e na `staging`.
10. **Testes ponta a ponta dos fluxos críticos:** Playwright para cadastro e login, checkout e webhook do Stripe (modo teste), e bloqueio por entitlement. Eles são a rede de segurança das etapas seguintes.

**Pronto quando:** o CI roda em todo PR, os testes ponta a ponta passam contra a staging, e uma mudança de schema sai como migration.

### Etapa 1: Segurança

**Objetivo:** fechar o que pode causar vazamento de dados, fraude de acesso pago ou indisponibilidade.

Antes de criar as issues, rode `/security-review` sobre o código inteiro, não só sobre um diff, para completar a lista.

Tarefas candidatas:

1. **Atualizar dependências vulneráveis.** O `npm audit` acusa críticas e altas, inclusive no `next`. Atualizar com os testes da etapa 0 verdes.
2. **Validação com Zod em toda entrada externa:** corpo de requisição, query, parâmetros de rota, webhook e variáveis de ambiente (rotina Forge, seção 7). Hoje nenhuma rota valida.
3. **Rate limiting** em autenticação (login, cadastro, esqueci a senha), fórum, feedback e qualquer rota que envia e-mail.
4. **Revisar a autenticação própria.** A rotina da Forge pede provedor de autenticação pronto, e aqui a autenticação é caseira. Decidir em ADR entre migrar para um provedor ou manter e endurecer. Se mantiver, corrigir pelo menos:
   - a comparação da assinatura no `src/middleware.ts`, que usa `===` em vez de comparação em tempo constante;
   - a ausência de rotação e revogação de sessão;
   - a validação de força da senha.
5. **Rotas de entitlement:** auditar `src/app/api/entitlements/set-plan` e `grant`. O README as descreve como auxiliares de desenvolvimento temporárias. Garantir que só o webhook, um admin ou um ReviewerGrant concedem acesso pago.
6. **Autorização de admin:** revisar `src/lib/adminAuth.ts` (`ADMIN_EMAILS`) e todas as rotas de `api/admin`.
7. **`dangerouslySetInnerHTML`:** auditar os 6 usos (`CompassSheetClient`, lições FAM, `LogbookUI`, `FamLessonFlow`, `AdvancedEngine`, `chart`) e sanitizar o que vier de conteúdo editável.
8. **Webhook do Stripe:** a assinatura já é verificada (`constructEvent`). Conferir a idempotência e o tratamento de cada tipo de evento.
9. **Dados pessoais:** listar em `docs/cliente.md`, seção "Dados pessoais", o que é guardado e onde, incluindo o que os 21 arquivos que usam `localStorage` guardam no navegador. O cliente é canadense: considerar a PIPEDA, além da LGPD da rotina.
10. **Segredos:** confirmar que nada sensível está no histórico do git (gitleaks em todo o histórico) e trocar o que tiver vazado.

**Pronto quando:** `/security-review` do código inteiro não tem achado grave, e o `npm audit` não tem crítica nem alta.

### Etapa 2: Pontas soltas

**Objetivo:** tirar do repositório o que confunde quem chega e o que ficou pela metade.

Tarefas candidatas:

1. **Branches remotas antigas.** Há 16 branches remotas (por exemplo `cs-one-pilot-preview`, `faa-one-launch`, `trial-7d-monthly`). Para cada uma, verificar se já foi mesclada na `main`. As mescladas são apagadas **com aprovação do Charles**. As não mescladas vão numa lista, com o que têm de diferente, para o Charles decidir. Apagar branch remota é irreversível.
2. **Arquivos que não deveriam estar no git:** `ameone_min.zip`, `prisma.config.ts.bak`, `etapa-b-salas-fase1-prod.sql` e `study-usage-prod.sql` (estes depois do baseline da etapa 0).
3. **Documentação desatualizada:** o `TODO.md` descreve um protótipo antigo. O `README.md` fala de "billing" futuro e de endpoints temporários. Reescrever o README como guia de setup e apagar o TODO.
4. **Dependências sem uso:** `@supabase/supabase-js` e `@elevenlabs/react` (esta fixada em `latest`).
5. **`any` e `eslint-disable`:** reduzir os 140 `any` e revisar os 32 `eslint-disable`. Deixar o `tsconfig` estrito e o lint sem exceção que não tenha justificativa.
6. **`console.log`** esquecidos (7) e comentários que só fazem sentido para o histórico ("Mission 4 · F8", "AD-06", "K-18"). O histórico fica no git e no `CHANGELOG.md`.
7. **Nome do pacote:** o `package.json` se chama `my-app`.
8. **Comentários em português no código:** a decisão é código em inglês. Traduzir quando o arquivo for tocado, não num PR só para isso.

**Pronto quando:** um dev novo clona, lê o README e roda o projeto sem descobrir nada sozinho, e o lint e o typecheck passam sem exceção injustificada.

### Etapa 3: Arquitetura

**Objetivo:** um lugar previsível para cada responsabilidade, testável sem subir o Next.

**Decisão já tomada:** o back-end continua dentro do Next (rotas em `src/app/api`), sem serviço separado. Para o tamanho atual, um back-end dedicado só traz custo. A arquitetura abaixo deixa a separação barata se um dia ela for necessária.

Os motivos para extrair um serviço no futuro seriam:

- processamento longo que estoure o limite das funções da Vercel;
- WebSocket ou tempo real intenso;
- um segundo cliente da API, como um app mobile;
- times independentes.

Mesmo assim, a extração seria de um módulo por vez, nunca uma reescrita.

Tarefas candidatas:

1. **ADR da estrutura em camadas.** Proposta:
   - **Rota** (`src/app/api/**/route.ts`): fina, só lê a requisição, valida com Zod, chama o serviço e devolve a resposta.
   - **Serviço** (`src/server/<domínio>/service.ts`): regra de negócio, sem saber de HTTP.
   - **Repositório** (`src/server/<domínio>/repository.ts`): o único lugar que fala com o Prisma.
   - **Domínios:** auth, billing (Stripe e entitlements), study (questões, progresso, uso), hub, forum, logbook, signatures, admin, content.
2. **Erros e respostas padronizados:** um formato único de erro na API e um tratamento central.
3. **Acesso ao banco:** pooling de conexão (`DATABASE_URL` pelo pooler do Neon, `DIRECT_URL` para migrations), essencial em serverless. Índices revisados a partir das consultas reais.
4. **Conteúdo estático:** os JSONs de `data/` servidos com cache (`unstable_cache` ou geração estática), sem ler arquivo a cada requisição.
5. **Trabalho fora da requisição:** e-mails, processamento do webhook e sincronizações (`scripts/sync-compass-sheets.mjs`) avaliados para fila ou job (Vercel Cron, QStash, Inngest). Decidir em ADR.
6. **Configuração tipada:** variáveis de ambiente validadas com Zod num módulo único, falhando no boot se faltar alguma.
7. **Migrar as rotas existentes para a nova estrutura:** uma issue por domínio, com testes de caracterização antes.

**Pronto quando:** nenhuma rota chama o Prisma direto, toda regra de negócio tem teste de unidade, e o ADR descreve a estrutura.

### Etapa 4: Refatoração de features

**Objetivo:** cada feature legível, testada e no seu domínio.

Para cada item: primeiro testes de caracterização, depois a refatoração (`refactor/`), sem mudar comportamento. Mudança de comportamento é outra issue.

Tarefas candidatas, por ordem de risco e tamanho:

1. **Webhook do Stripe** (`src/app/api/stripe/webhook/route.ts`, 1.014 linhas): quebrar por tipo de evento, dentro do domínio billing. Mexe em dinheiro, então vem primeiro e com mais teste.
2. **Motor de estudo** (`src/components/study/AdvancedEngine.tsx`, 2.780 linhas): separar estado e regras (testáveis) da interface.
3. **i18n** (`src/lib/i18n.tsx`, 7.934 linhas): tirar as traduções do código para arquivos por idioma (por exemplo `messages/en.json`) e avaliar uma biblioteca padrão (`next-intl`). Os quatro idiomas continuam.
4. **Compass** (`src/lib/compass.ts`, 3.806 linhas).
5. **Logbook** (`src/app/app/m/logbook/LogbookUI.tsx` 2.223 linhas e `src/lib/logbookTasks.ts`).
6. **Páginas grandes:** `pricing/page.tsx`, `account/page.tsx`, `page.tsx` (home) e `PlansSection.tsx`. Avaliar o que pode virar Server Component (hoje 147 arquivos em `src/app` são `'use client'`).
7. **Duplicação entre licenças:** as páginas `anac-avi`, `anac-basico`, `anac-cel` e `anac-gmp`, e semelhantes, tendem a ser cópias. Unificar num componente parametrizado.

**Pronto quando:** nenhum arquivo de código passa de algumas centenas de linhas sem justificativa, e cada feature crítica tem teste.

### Etapa 5: Design (identidade visual)

**Objetivo:** evolução, não ruptura. Consistência, acessibilidade e uma marca clara, mantendo o que o público já reconhece.

**O que se mantém:** as cores navy (`--h101-navy: #0b1e3a`) e âmbar (`--h101-amber: #f59e0b`), já definidas como tokens em `src/app/globals.css`, e o mascote. Eles são a identidade do Instagram do cliente.

**Exceção à ordem:** a tarefa 1 (direção visual) não mexe em código e **pode começar em paralelo** com as etapas anteriores.

Tarefas candidatas:

1. **Direção visual e `DESIGN.md`** (skill `impeccable`): documentar a paleta (os tokens `--h101-*` existentes), a tipografia, o espaçamento, o uso do mascote e a hierarquia de marca. Aprovar com o Charles antes de codar.
2. **Hierarquia de marca:** "Hangar 101" em todo nível de plataforma (cabeçalho, login, cadastro, e-mails, metadados). "AME One" e os demais só como nome de produto. Hoje a tela de cadastro e o hub mostram "AME ONE" como título principal.
3. **Tokens no lugar de hex:** trocar as cores escritas direto nos componentes pelos tokens.
4. **Componentes:** padronizar sobre o shadcn/ui (`src/components/ui`), sem variações soltas.
5. **Acessibilidade:** contraste WCAG AA, foco visível, navegação por teclado, textos alternativos.
6. **Páginas de conversão:** redesenhar a home e o pricing com a `impeccable`, nos quatro idiomas.

**Pronto quando:** o `DESIGN.md` está aprovado, nenhum componente usa cor fora dos tokens, e a home e o pricing estão redesenhados.

## 4. Histórico de decisões

| Data | Decisão |
|---|---|
| 14/dez/2026 | Back-end continua dentro do Next; separar só por um dos motivos da etapa 3 |
| 14/dez/2026 | Rotina e skills da Forge, sem registro de horas (sociedade, sem cobrança) |
| 14/dez/2026 | Repositório será transferido para `ForgeSoftwareBrasil` |
| 14/dez/2026 | Branches `main` e `staging`; tarefa sai da `main`, passa pela `staging` e é apagada depois do merge na `main` |
| 14/dez/2026 | Merge na `main` e deploy exigem o OK do Charles; `main` e `staging` protegidas |
| 14/dez/2026 | O Charles usa o mesmo fluxo; até o fim da etapa 4, só conteúdo (`data/`), por PR |
| 14/dez/2026 | Ordem das etapas: 0 Fundação, 1 Segurança, 2 Pontas soltas, 3 Arquitetura, 4 Refatoração, 5 Design |
| 14/dez/2026 | Testes: TDD no código novo e nos bugs, caracterização antes de refatorar, Playwright nos fluxos críticos |
| 14/dez/2026 | Adotar `prisma migrate` com baseline na etapa 0 |
| 14/dez/2026 | Design: manter navy, âmbar e mascote; marca "Hangar 101", cursos como produtos |
| 14/dez/2026 | Documentação, commits e PRs em português; código em inglês; site em EN, PT, ES e FR |
