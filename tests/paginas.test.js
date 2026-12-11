import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("Página inicial", () => {
  test('retorna 200 e mostra "Em Construção"', async () => {
    const resposta = await fetch(`${urlBase}/`);
    const html = await resposta.text();

    expect(resposta.status).toBe(200);
    expect(html).toContain("Em Construção");
  });
});

describe("Página inexistente", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/pagina-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
