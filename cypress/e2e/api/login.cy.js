import { novoUsuario } from "../../support/helpers/data.js";

// Testes de API de autenticação: cobrem o caminho feliz e os casos negativos,
// validando status HTTP e corpo da resposta (não apenas o código).
describe("API - Login (POST /login)", () => {
  const apiUrl = Cypress.env("apiUrl");
  const usuario = novoUsuario();

  before(() => {
    // Pré-condição isolada: cria o usuário que será autenticado nos cenários.
    cy.criarUsuario(usuario).its("status").should("eq", 201);
  });

  it("autentica com credenciais válidas e retorna o token", () => {
    cy.request("POST", `${apiUrl}/login`, {
      email: usuario.email,
      password: usuario.password,
    }).then(({ status, body }) => {
      expect(status).to.eq(200);
      expect(body.message).to.eq("Login realizado com sucesso");
      expect(body.authorization).to.match(/^Bearer\s.+/);
    });
  });

  it("rejeita senha incorreta com 401 e mensagem adequada", () => {
    cy.request({
      method: "POST",
      url: `${apiUrl}/login`,
      body: { email: usuario.email, password: "senha-errada-000" },
      failOnStatusCode: false,
    }).then(({ status, body }) => {
      expect(status).to.eq(401);
      expect(body.message).to.eq("Email e/ou senha inválidos");
    });
  });

  it("valida o corpo obrigatório com 400 quando faltam campos", () => {
    cy.request({
      method: "POST",
      url: `${apiUrl}/login`,
      body: {},
      failOnStatusCode: false,
    }).then(({ status, body }) => {
      expect(status).to.eq(400);
      expect(body).to.have.property("email");
      expect(body).to.have.property("password");
    });
  });
});
