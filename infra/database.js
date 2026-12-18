import { Client } from "pg";

function obterConfiguracao() {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: true,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

async function query(consulta) {
  const client = new Client(obterConfiguracao());

  await client.connect();
  try {
    return await client.query(consulta);
  } finally {
    await client.end();
  }
}

const database = { query };

export default database;
