import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("Página inicial", () => {
  test('retorna 200 e mostra "Em Construção"', async () => {
    const resposta = await fetch(`${urlBase}/`);
    const html = await resposta.text();

    expect(resposta.status).toBe(200);
    // Verifica o <h1>, e não o HTML inteiro, porque o <title> definido em
    // app/layout.js também contém "Em Construção".
    expect(html).toMatch(/<h1[^>]*>Em Construção<\/h1>/);
  });
});

describe("Página inexistente", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/pagina-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
