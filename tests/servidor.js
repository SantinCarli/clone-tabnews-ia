import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { Client } from "pg";

const TEMPO_LIMITE_PARA_SUBIR_MS = 60_000;

// O `next start` roda em modo de produção e não lê o .env.development,
// então as credenciais do banco local são carregadas aqui e herdadas pelo
// servidor e pelos testes.
process.loadEnvFile(".env.development");

async function aguardarBanco() {
  const prazo = Date.now() + TEMPO_LIMITE_PARA_SUBIR_MS;

  while (Date.now() < prazo) {
    const client = new Client({
      host: process.env.POSTGRES_HOST,
      port: Number(process.env.POSTGRES_PORT),
      user: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DB,
    });

    try {
      await client.connect();
      await client.query("SELECT 1;");
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    } finally {
      await client.end().catch(() => {});
    }
  }

  throw new Error(
    `O banco de dados não respondeu em ${TEMPO_LIMITE_PARA_SUBIR_MS / 1000} segundos.`,
  );
}

function buscarPortaLivre() {
  return new Promise((resolve, reject) => {
    const servidor = createServer();
    servidor.unref();
    servidor.on("error", reject);
    servidor.listen(0, "127.0.0.1", () => {
      const { port } = servidor.address();
      servidor.close(() => resolve(port));
    });
  });
}

async function aguardarServidor(urlBase, processo) {
  const prazo = Date.now() + TEMPO_LIMITE_PARA_SUBIR_MS;

  while (Date.now() < prazo) {
    if (processo.exitCode !== null) {
      throw new Error(
        `O servidor encerrou antes de ficar pronto (código ${processo.exitCode}).`,
      );
    }

    try {
      await fetch(urlBase);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(
    `O servidor não respondeu em ${TEMPO_LIMITE_PARA_SUBIR_MS / 1000} segundos.`,
  );
}

function desligarServidor(processo) {
  if (processo.exitCode !== null || processo.signalCode !== null) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    processo.once("exit", resolve);
    processo.kill("SIGTERM");
  });
}

export default async function iniciarServidor({ provide }) {
  await aguardarBanco();

  const porta = await buscarPortaLivre();
  const urlBase = `http://127.0.0.1:${porta}`;

  // Executa o binário do Next.js diretamente com o Node, sem passar por um
  // shell, para que o SIGTERM chegue ao próprio servidor.
  const binarioNext = createRequire(import.meta.url).resolve(
    "next/dist/bin/next",
  );
  const processo = spawn(
    process.execPath,
    [binarioNext, "start", "--hostname", "127.0.0.1", "--port", String(porta)],
    { stdio: ["ignore", "ignore", "inherit"] },
  );

  try {
    await aguardarServidor(urlBase, processo);
  } catch (erro) {
    await desligarServidor(processo);
    throw erro;
  }

  provide("urlBase", urlBase);

  return () => desligarServidor(processo);
}
