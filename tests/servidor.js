import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { createServer } from "node:net";

const TEMPO_LIMITE_PARA_SUBIR_MS = 60_000;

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
