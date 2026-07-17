// Page Object da tela de cadastro de usuário (front.serverest.dev/cadastrarusuarios).
class CadastroPage {
  elementos = {
    nome: () => cy.get('[data-testid="nome"]'),
    email: () => cy.get('[data-testid="email"]'),
    senha: () => cy.get('[data-testid="password"]'),
    administrador: () => cy.get('[data-testid="checkbox"]'),
    cadastrar: () => cy.get('[data-testid="cadastrar"]'),
  };

  visitar() {
    cy.visit("/cadastrarusuarios");
    this.elementos.cadastrar().should("be.visible");
    return this;
  }

  cadastrar(usuario) {
    this.elementos.nome().clear().type(usuario.nome);
    this.elementos.email().clear().type(usuario.email);
    this.elementos.senha().clear().type(usuario.password, { log: false });
    if (usuario.administrador === "true") {
      this.elementos.administrador().check();
    }
    this.elementos.cadastrar().click();
    return this;
  }
}

export default new CadastroPage();
