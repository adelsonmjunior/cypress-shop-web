# Cypress Shop Web

[![Cypress](https://img.shields.io/badge/Cypress-16.5.0-17202C?logo=cypress&logoColor=white)](https://www.cypress.io/)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)

Projeto de testes automatizados end-to-end (E2E) desenvolvido com [Cypress](https://www.cypress.io/) para validar fluxos de cadastro e login no site **Automation Practice**.

Os testes são organizados com o padrão Page Object, separando a interação com a interface das especificações dos cenários.

## Funcionalidades cobertas

- Cadastro de usuário
  - Validação de nome vazio
  - Validação de e-mail vazio ou inválido
  - Validação de senha vazia ou com menos de seis caracteres
  - Cadastro realizado com sucesso
- Login
  - Validação de e-mail vazio ou inválido
  - Validação de senha vazia ou inválida
  - Login realizado com sucesso

## Tecnologias

- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/)
- [Cypress](https://www.cypress.io/)
- JavaScript

## Pré-requisitos

- Node.js 18 ou superior
- npm
- Acesso à internet

## Instalação

Clone o repositório:

```bash
git clone https://github.com/adelsonmjunior/cypress-shop-web.git
cd cypress-shop-web
```

Instale as dependências:

```bash
npm install
```

## Executando os testes

### Interface gráfica do Cypress

```bash
npx cypress open
```

Selecione **E2E Testing**, escolha um navegador disponível e execute os arquivos em `cypress/e2e`.

### Execução no terminal

Execute todos os testes no navegador padrão configurado pelo Cypress:

```bash
npx cypress run
```

Execute um arquivo específico:

```bash
npx cypress run --spec "cypress/e2e/login.cy.js"
npx cypress run --spec "cypress/e2e/cadastro_usuario.cy.js"
```

## Estrutura do projeto

```text
cypress-shop-web/
├── cypress/
│   ├── e2e/
│   │   ├── cadastro_usuario.cy.js
│   │   └── login.cy.js
│   ├── fixtures/
│   │   └── example.json
│   └── support/
│       ├── pages/
│       │   ├── cadastro_usuarios_page.js
│       │   ├── commum_pages.js
│       │   ├── home_page.js
│       │   └── login_page.js
│       ├── commands.js
│       └── e2e.js
├── cypress.config.js
├── package.json
└── package-lock.json
```

## Configuração

O arquivo `cypress.config.js` define:

- URL base: `https://www.automationpratice.com.br/`
- Timeout padrão dos comandos: `5000 ms`

Vídeos e screenshots gerados durante a execução são ignorados pelo Git, conforme configurado em `.gitignore`.

## Contribuição

1. Faça um fork do projeto.
2. Crie uma branch para a sua alteração:

   ```bash
   git checkout -b feature/minha-alteracao
   ```

3. Faça o commit das alterações:

   ```bash
   git commit -m "test: adiciona novo cenário"
   ```

4. Envie a branch:

   ```bash
   git push origin feature/minha-alteracao
   ```

5. Abra um Pull Request.

## Licença

Este projeto está licenciado sob a licença [ISC](https://opensource.org/licenses/ISC).

## Autor

Desenvolvido por [Adelson Junior](https://github.com/adelsonmjunior).
