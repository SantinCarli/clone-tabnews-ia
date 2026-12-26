import { describe, expect, inject, test, vi } from "vitest";

const urlBase = inject("urlBase");

describe("Erros propositais", () => {
  test("tem uma variável não usada", async () => {
    const variavelNaoUsada = 42;
    const resposta = await fetch(`${urlBase}/`);

    expect(resposta.status).toBe(200);
  });

  test("usa um mock", async () => {
    const fetchFalso = vi.fn().mockResolvedValue({ status: 200 });
    const resposta = await fetchFalso(`${urlBase}/`);

    expect(resposta.status).toBe(200);
  });

  test("tem um expect que nunca é executado", async () => {
    const resposta = await fetch(`${urlBase}/`);
    const statusDeErro = [];

    statusDeErro.forEach((status) => {
      expect(resposta.status).toBe(status);
    });
  });
});
