import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    // Sobe o servidor de produção uma única vez antes de todos os testes
    // e o desliga ao final.
    globalSetup: ["tests/servidor.js"],
  },
});
