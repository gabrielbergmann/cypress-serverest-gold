// Page Object da tela de login (front.serverest.dev/login).
// Seletores estáveis via data-testid; sem waits fixos — a asserção espera por condição.
class LoginPage {
  elementos = {
    email: () => cy.get('[data-testid="email"]'),
    senha: () => cy.get('[data-testid="senha"]'),
    entrar: () => cy.get('[data-testid="entrar"]'),
    alertaErro: () => cy.get(".alert"),
  };

  visitar() {
    cy.visit("/login");
    this.elementos.entrar().should("be.visible");
    return this;
  }

  preencher(email, senha) {
    this.elementos.email().clear().type(email);
    this.elementos.senha().clear().type(senha, { log: false });
    return this;
  }

  submeter() {
    this.elementos.entrar().click();
    return this;
  }

  logar(email, senha) {
    return this.preencher(email, senha).submeter();
  }
}

export default new LoginPage();
