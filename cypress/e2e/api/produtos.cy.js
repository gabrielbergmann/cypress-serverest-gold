import { novoUsuario, novoProduto } from "../../support/helpers/data.js";

// Testes de API de produtos: exigem autenticação de administrador. Cobrem criação
// autenticada, bloqueio sem token (negativo) e validação de duplicidade.
describe("API - Produtos (/produtos)", () => {
  const apiUrl = Cypress.env("apiUrl");
  const admin = novoUsuario({ administrador: true });
  const produto = novoProduto();
  let token;
  let produtoId;

  before(() => {
    cy.criarUsuario(admin).its("status").should("eq", 201);
    cy.obterToken(admin.email, admin.password).then((t) => {
      token = t;
    });
  });

  it("cria um produto autenticado como admin (201)", () => {
    cy.criarProduto(token, produto).then(({ status, body }) => {
      expect(status).to.eq(201);
      expect(body.message).to.eq("Cadastro realizado com sucesso");
      produtoId = body._id;
    });
  });

  it("bloqueia criação sem token com 401 (caso negativo)", () => {
    cy.request({
      method: "POST",
      url: `${apiUrl}/produtos`,
      body: novoProduto(),
      failOnStatusCode: false,
    }).then(({ status, body }) => {
      expect(status).to.eq(401);
      expect(body.message).to.contain("Token de acesso ausente");
    });
  });

  it("rejeita produto com nome duplicado (400)", () => {
    cy.criarProduto(token, produto).then(({ status, body }) => {
      expect(status).to.eq(400);
      expect(body.message).to.eq("Já existe produto com esse nome");
    });
  });

  after(() => {
    if (token && produtoId) {
      cy.request({
        method: "DELETE",
        url: `${apiUrl}/produtos/${produtoId}`,
        headers: { Authorization: token },
      })
        .its("status")
        .should("eq", 200);
    }
  });
});
