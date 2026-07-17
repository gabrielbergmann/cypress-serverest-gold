// Custom commands reutilizados pelos testes de API e de UI. Centralizam as chamadas
// à API do ServeRest para evitar duplicação de cy.request nos specs.

const apiUrl = () => Cypress.env("apiUrl");

// Cria um usuário via API e retorna a resposta completa.
Cypress.Commands.add("criarUsuario", (usuario) => {
  return cy.request({
    method: "POST",
    url: `${apiUrl()}/usuarios`,
    body: usuario,
    failOnStatusCode: false,
  });
});

// Autentica via API e devolve o token de autorização (Bearer).
Cypress.Commands.add("obterToken", (email, password) => {
  return cy
    .request("POST", `${apiUrl()}/login`, { email, password })
    .then((resposta) => {
      expect(resposta.status).to.eq(200);
      expect(resposta.body).to.have.property("authorization");
      return resposta.body.authorization;
    });
});

// Cria um produto autenticado como administrador.
Cypress.Commands.add("criarProduto", (token, produto) => {
  return cy.request({
    method: "POST",
    url: `${apiUrl()}/produtos`,
    headers: { Authorization: token },
    body: produto,
    failOnStatusCode: false,
  });
});

// Login pela interface, reutilizado pelos fluxos de UI que exigem sessão.
Cypress.Commands.add("loginUI", (email, password) => {
  cy.visit("/login");
  cy.get('[data-testid="email"]').clear().type(email);
  cy.get('[data-testid="senha"]').clear().type(password, { log: false });
  cy.get('[data-testid="entrar"]').click();
});
