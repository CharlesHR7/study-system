# Hangar 101

Projeto da Forge Software, em sociedade com o cliente (Charles, `CharlesHR7`). É uma plataforma de cursos preparatórios para mecânicos de aeronaves (licença AME da Transport Canada, FAA, ANAC, EASA e cursos de familiarização).

O sistema está em produção e passa por um plano de melhorias em etapas. **Antes de qualquer tarefa, leia [docs/plano-de-melhorias.md](docs/plano-de-melhorias.md).** Ele define o fluxo de branches, quem aprova o quê, a estratégia de testes e o que cada etapa cobre.

## Rotina da Forge

Este projeto segue o plugin [`forge-playbook`](https://github.com/ForgeSoftwareBrasil/forge-playbook). Ao implementar uma tarefa, use a skill `forge-feature`; ao corrigir um bug, a `forge-manutencao`. As adaptações deste projeto estão na seção 2 do plano: sem registro de horas, PR passa pela `staging` antes da `main`, e prefixos `chore/` e `refactor/` além de `feat/` e `fix/`.

Enquanto o arquivo `.forge` não existir na raiz (tarefa da etapa 0), a rotina não carrega sozinha. Leia a [rotina](https://github.com/ForgeSoftwareBrasil/forge-playbook/blob/main/rotina/forge-rotina.md) manualmente.

## Comandos

- `npm run dev`: ambiente local em http://localhost:3000. Precisa de um Postgres e de um `.env` com pelo menos `DATABASE_URL`, `AUTH_SECRET` e `NEXT_PUBLIC_APP_URL`.
- `npx prisma db push`: aplica o schema num banco local. Será substituído por `prisma migrate` na etapa 0.
- `npm run lint`, `npm run typecheck`, `npm test`: o que o CI vai rodar. Os dois últimos ainda não existem (etapa 0).

## Particularidades deste projeto

- **Marca:** o nome é **Hangar 101**. "AME One", "FAA One", "ANAC One" etc. são cursos dentro dela.
- **Idiomas do site:** EN, PT, ES e FR. Todo texto novo para o usuário entra nos quatro. Hoje as traduções ficam em `src/lib/i18n.tsx`.
- **Idioma do trabalho:** código em inglês; documentação, issues, commits e PRs em português.
- **Autenticação própria:** cookie `ameone_session` assinado com HMAC, validado em `src/middleware.ts`, e senhas em PBKDF2 (`src/lib/auth.ts`). Não há provedor de autenticação.
- **Acesso pago:** os entitlements são a fonte da verdade do acesso aos módulos. Só o webhook do Stripe, um admin ou um ReviewerGrant podem concedê-los.
- **Conteúdo:** questões e cursos ficam em JSON em `data/`. O Charles edita esse conteúdo por PR.
- **Banco de produção:** Neon. Nunca rode comando contra produção sem aprovação explícita do usuário.
- **CSP:** os cabeçalhos de segurança ficam em `next.config.ts`. Em modo dev, a CSP atual bloqueia o `'unsafe-eval'` que o React precisa; a correção está prevista na etapa 0.
