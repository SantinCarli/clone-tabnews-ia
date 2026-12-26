# agents.md

Este arquivo orienta agentes de IA ao trabalhar neste repositório.

## Sobre o projeto

**clone-tabnews-ia** é uma reimplementação do [TabNews](https://tabnews.com.br) para o curso [curso.dev](https://curso.dev), construída com a ajuda de agentes de IA.

## Stack

- Next.js (App Router)
- React
- JavaScript (sem TypeScript)

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm start`: sobe o build de produção
- `npm run lint`: verifica o código com ESLint
- `npm run format`: formata os arquivos com Prettier
- `npm run format:check`: verifica se os arquivos estão formatados
- `npm test`: sobe o PostgreSQL, faz o build, sobe o servidor e roda os testes com Vitest
- `npm run services:up`: sobe o PostgreSQL local no Docker (credenciais em `.env.development`)
- `npm run services:stop`: para o container do PostgreSQL
- `npm run services:down`: remove o container do PostgreSQL

## Convenções

- Conteúdo, textos da interface e mensagens de commit em português (pt-BR).

## Testes

- Toda rota (páginas e endpoints em `app/api`) precisa de um teste E2E em `tests/` que acesse o servidor de verdade via HTTP (`inject("urlBase")`), sem mocks. Rotas que usam o banco devem ser testadas contra o PostgreSQL de verdade.
- Testes de endpoints da API ficam em `tests/api/<versão>/<rota>/<método>.test.js` (por exemplo, `tests/api/v1/status/get.test.js`).
- `npm test` sobe o PostgreSQL, faz o build, sobe o servidor de produção, roda os testes e desliga o servidor ao final.

## Fluxo de trabalho (GitHub Flow)

- Siga o GitHub Flow: todo trabalho é feito em uma branch criada a partir da `main` e integrado via Pull Request.
- Antes de criar a branch, atualize a `main` local (`git checkout main && git pull`) e só então crie a nova branch a partir dela.
- Faça o merge com `gh pr merge <número> --merge --auto`, para que o GitHub mergeie automaticamente assim que todas as verificações passarem. Não use `--admin` para burlar a proteção da `main`.
- Depois que a PR for mergeada, apague a branch local (`git branch -d <branch>`) e a remota (`git push origin --delete <branch>`), e volte para a `main` atualizada.
