import { novoUsuario } from "../../support/helpers/data.js";

// CRUD de usuários via API, com dados isolados por execução e limpeza no final.
describe("API - Usuários (/usuarios)", () => {
  const apiUrl = Cypress.env("apiUrl");
  const usuario = novoUsuario();
  let usuarioId;

  it("cria um usuário e retorna 201 com o id gerado", () => {
    cy.criarUsuario(usuario).then(({ status, body }) => {
      expect(status).to.eq(201);
      expect(body.message).to.eq("Cadastro realizado com sucesso");
      expect(body._id).to.be.a("string").and.not.be.empty;
      usuarioId = body._id;
    });
  });

  it("consulta o usuário criado por id e confere os dados", () => {
    cy.request("GET", `${apiUrl}/usuarios/${usuarioId}`).then(
      ({ status, body }) => {
        expect(status).to.eq(200);
        expect(body.email).to.eq(usuario.email);
        expect(body.nome).to.eq(usuario.nome);
        expect(body).to.not.have.property("password");
      },
    );
  });

  it("impede e-mail duplicado com 400 (caso negativo)", () => {
    cy.criarUsuario(usuario).then(({ status, body }) => {
      expect(status).to.eq(400);
      expect(body.message).to.eq("Este email já está sendo usado");
    });
  });

  it("lista usuários e valida o formato da coleção", () => {
    cy.request("GET", `${apiUrl}/usuarios`).then(({ status, body }) => {
      expect(status).to.eq(200);
      expect(body.quantidade).to.be.a("number").and.to.be.greaterThan(0);
      expect(body.usuarios).to.be.an("array");
    });
  });

  after(() => {
    // Teardown: remove o usuário criado para não deixar resíduo no ambiente.
    if (usuarioId) {
      cy.request("DELETE", `${apiUrl}/usuarios/${usuarioId}`)
        .its("status")
        .should("eq", 200);
    }
  });
});
