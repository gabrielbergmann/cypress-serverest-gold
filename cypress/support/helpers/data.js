import { faker } from "@faker-js/faker";

// Geradores de dados isolados: cada execução usa um e-mail único, evitando colisão
// de cadastro no ServeRest e mantendo os testes independentes entre si.
export function novoUsuario({ administrador = true } = {}) {
  return {
    nome: faker.person.fullName(),
    email: faker.internet
      .email({ provider: "serverest-gold.dev" })
      .toLowerCase(),
    password: faker.internet.password({ length: 12 }),
    administrador: administrador ? "true" : "false",
  };
}

export function novoProduto() {
  return {
    nome: `Produto ${faker.commerce.productName()} ${faker.string.alphanumeric(6)}`,
    preco: faker.number.int({ min: 10, max: 5000 }),
    descricao: faker.commerce.productDescription(),
    quantidade: faker.number.int({ min: 1, max: 500 }),
  };
}
