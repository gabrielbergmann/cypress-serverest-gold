import { novoUsuario } from "../../support/helpers/data.js";
import loginPage from "../../support/pages/LoginPage.js";

// E2E de login pela interface. Usa Page Object e sincroniza por condição
// (should/contains), sem espera fixa.
describe("UI - Login", () => {
  const usuario = novoUsuario();

  before(() => {
    // Massa criada por API para focar o teste de UI apenas no login.
    cy.criarUsuario(usuario).its("status").should("eq", 201);
  });

  it("loga com sucesso e chega à área logada", () => {
    loginPage.visitar().logar(usuario.email, usuario.password);
    cy.contains("Bem Vindo").should("be.visible");
    cy.url().should("include", "/admin/home");
  });

  it("exibe erro ao logar com senha inválida", () => {
    loginPage.visitar().logar(usuario.email, "senha-invalida-999");
    loginPage.elementos
      .alertaErro()
      .should("be.visible")
      .and("contain", "Email e/ou senha inválidos");
  });
});
