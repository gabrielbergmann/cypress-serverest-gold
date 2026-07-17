import { novoUsuario, novoProduto } from "../../support/helpers/data.js";
import produtosPage from "../../support/pages/ProdutosPage.js";

// Fluxo administrativo completo pela UI: login (custom command) -> cadastro de
// produto (Page Object) -> logout. Sincronismo por condição em cada etapa.
describe("UI - Cadastro de produto (admin)", () => {
  const admin = novoUsuario({ administrador: true });

  before(() => {
    cy.criarUsuario(admin).its("status").should("eq", 201);
  });

  beforeEach(() => {
    cy.loginUI(admin.email, admin.password);
    cy.contains("Bem Vindo").should("be.visible");
  });

  it("cadastra um produto e confirma o sucesso", () => {
    const produto = novoProduto();

    produtosPage.irParaCadastro().cadastrar(produto);

    cy.contains("Cadastro realizado com sucesso").should("be.visible");
    cy.url().should("include", "/admin/listarprodutos");
  });

  it("faz logout e retorna à tela de login", () => {
    produtosPage.sair();
    cy.get('[data-testid="entrar"]').should("be.visible");
    cy.url().should("include", "/login");
  });
});
