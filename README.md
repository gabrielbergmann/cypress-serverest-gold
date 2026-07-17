# ServeRest — Testes Automatizados com Cypress

Suíte de testes automatizados para o [ServeRest](https://serverest.dev), cobrindo a **API REST** e a **interface web** (`front.serverest.dev`) com Cypress. O projeto segue boas práticas de automação: Page Objects, custom commands, dados isolados por execução e sincronização por condição (sem esperas fixas).

## Stack

- [Cypress](https://www.cypress.io/) 13
- [@faker-js/faker](https://fakerjs.dev/) para geração de massa única por execução
- Node.js 20+

## Como rodar

```bash
npm install          # instala Cypress e dependências
npm run cy:open      # abre o Cypress em modo interativo
npm test             # roda toda a suíte (API + UI) em modo headless
npm run test:api     # roda apenas os testes de API
npm run test:ui      # roda apenas os testes de UI
```

Os alvos são configuráveis por variável de ambiente, com o ambiente público do ServeRest como padrão:

- `CYPRESS_baseUrl` — front-end (padrão `https://front.serverest.dev`)
- `CYPRESS_apiUrl` — API (padrão `https://serverest.dev`)

## Estrutura

```
cypress/
├── e2e/
│   ├── api/                 # Testes de API (cy.request)
│   │   ├── login.cy.js      # autenticação: sucesso + negativos
│   │   ├── usuarios.cy.js   # CRUD de usuários + duplicidade
│   │   └── produtos.cy.js   # produtos autenticados + bloqueio sem token
│   └── ui/                  # Testes E2E pela interface
│       ├── login.cy.js      # login válido e inválido
│       ├── cadastro.cy.js   # cadastro de usuário
│       └── produtos-admin.cy.js  # login → cadastro de produto → logout
├── fixtures/                # Massa estática auxiliar
└── support/
    ├── commands.js          # custom commands (criarUsuario, obterToken, criarProduto, loginUI)
    ├── e2e.js               # bootstrap dos comandos
    ├── helpers/data.js      # geradores de dados únicos (usuário/produto)
    └── pages/               # Page Objects (Login, Cadastro, Produtos)
```

## Cobertura

**API** — 10 casos cobrindo login (sucesso, senha inválida, payload incompleto), usuários (criação, consulta por id, e-mail duplicado, listagem, remoção) e produtos (criação autenticada, bloqueio sem token, nome duplicado). As asserções validam **status HTTP e corpo** da resposta.

**UI** — 6 casos: login válido/inválido, cadastro de usuário (novo e e-mail já usado) e fluxo administrativo de produto (login → cadastro → logout).

## Boas práticas aplicadas

- **Seletores estáveis:** interações de UI via `data-testid`, sem depender de texto ou CSS frágil.
- **Sincronismo por condição:** `should` / `contains` esperam o estado esperado; não há `cy.wait(tempo)` fixo.
- **Reuso sem duplicação:** chamadas à API centralizadas em custom commands; telas em Page Objects.
- **Isolamento:** cada execução gera e-mail/produto únicos e remove a massa criada (`after`).

## Integração contínua

O workflow [`.github/workflows/ci.yml`](.github/workflows/ci.yml) instala as dependências e executa `npm test` (API + UI) a cada push e pull request na branch `main`.
