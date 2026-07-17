import { novoUsuario } from "../../support/helpers/data.js";
import cadastroPage from "../../support/pages/CadastroPage.js";

// E2E de cadastro de usuário pela interface, com dados únicos por execução.
describe("UI - Cadastro de usuário", () => {
  it("cadastra um novo administrador e entra na área logada", () => {
    const usuario = novoUsuario({ administrador: true });

    cadastroPage.visitar().cadastrar(usuario);

    cy.contains("Cadastro realizado com sucesso").should("be.visible");
    cy.url().should("include", "/admin/home");
  });

  it("bloqueia cadastro com e-mail já utilizado", () => {
    const usuario = novoUsuario({ administrador: false });

    // Primeiro cadastro via API garante o e-mail já existente.
    cy.criarUsuario(usuario).its("status").should("eq", 201);

    cadastroPage.visitar().cadastrar(usuario);
    cy.get(".alert")
      .should("be.visible")
      .and("contain", "Este email já está sendo usado");
  });
});
