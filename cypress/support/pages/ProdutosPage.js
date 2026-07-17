// Page Object do fluxo administrativo de produtos (área logada de administrador).
class ProdutosPage {
  elementos = {
    linkCadastrarProdutos: () => cy.get('[data-testid="cadastrarProdutos"]'),
    nome: () => cy.get('[data-testid="nome"]'),
    preco: () => cy.get('[data-testid="preco"]'),
    descricao: () => cy.get('[data-testid="descricao"]'),
    quantidade: () => cy.get('[data-testid="quantity"]'),
    cadastrar: () => cy.get('[data-testid="cadastarProdutos"]'),
    logout: () => cy.get('[data-testid="logout"]'),
  };

  irParaCadastro() {
    this.elementos.linkCadastrarProdutos().click();
    this.elementos.cadastrar().should("be.visible");
    return this;
  }

  cadastrar(produto) {
    this.elementos.nome().clear().type(produto.nome);
    this.elementos.preco().clear().type(`${produto.preco}`);
    this.elementos.descricao().clear().type(produto.descricao);
    this.elementos.quantidade().clear().type(`${produto.quantidade}`);
    this.elementos.cadastrar().click();
    return this;
  }

  sair() {
    this.elementos.logout().click();
    return this;
  }
}

export default new ProdutosPage();
