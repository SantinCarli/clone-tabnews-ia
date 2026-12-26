import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    // Falha qualquer teste que termine sem executar ao menos um expect.
    expect: {
      requireAssertions: true,
    },
    // Sobe o servidor de produção uma única vez antes de todos os testes
    // e o desliga ao final.
    globalSetup: ["tests/servidor.js"],
  },
});
