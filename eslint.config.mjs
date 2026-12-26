import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const mensagemSemMocks =
  "Testes não podem usar mocks: acesse o servidor e o banco de verdade (veja agents.md).";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["tests/**/*.test.js"],
    ...vitest.configs.recommended,
    rules: {
      ...vitest.configs.recommended.rules,
      "vitest/no-mocks-import": "error",
      "vitest/no-restricted-vi-methods": [
        "error",
        Object.fromEntries(
          [
            "fn",
            "spyOn",
            "mock",
            "doMock",
            "unmock",
            "doUnmock",
            "mocked",
            "importMock",
            "importActual",
            "mockObject",
            "hoisted",
            "stubGlobal",
            "stubEnv",
            "useFakeTimers",
            "setSystemTime",
          ].map((metodo) => [metodo, mensagemSemMocks]),
        ),
      ],
    },
  },
  prettier,
  // Sobrescreve os ignores padrão do eslint-config-next.
  globalIgnores([
    // Ignores padrão do eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
