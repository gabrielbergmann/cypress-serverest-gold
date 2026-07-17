import { defineConfig } from "cypress";

// Alvos configuráveis por variável de ambiente (CYPRESS_baseUrl / CYPRESS_apiUrl),
// com o ambiente público do ServeRest como padrão. Nada de host fixo em teste.
export default defineConfig({
  e2e: {
    baseUrl: "https://front.serverest.dev",
    env: {
      apiUrl: "https://serverest.dev",
    },
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",
    fixturesFolder: "cypress/fixtures",
    video: false,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 8000,
    retries: {
      runMode: 1,
      openMode: 0,
    },
  },
});
