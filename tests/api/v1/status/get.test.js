import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e os dados do banco", async () => {
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    const corpo = await resposta.json();

    expect(resposta.status).toBe(200);

    const updatedAt = new Date(corpo.updated_at).toISOString();
    expect(corpo.updated_at).toBe(updatedAt);
    expect(Math.abs(Date.now() - Date.parse(updatedAt))).toBeLessThan(60_000);

    expect(corpo.dependencies.database).toEqual({
      version: "19.0",
      max_connections: 100,
      opened_connections: 1,
    });
  });
});
