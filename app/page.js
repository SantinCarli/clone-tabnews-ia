import Confete from "./confete";

const URL_CONTEUDOS =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1";

// O total é regenerado em segundo plano (ISR) no máximo a cada 60 segundos,
// então os visitantes recebem HTML estático sem esperar a API do TabNews.
const REVALIDAR_A_CADA_SEGUNDOS = 60;
const TEMPO_LIMITE_MS = 5000;

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(URL_CONTEUDOS, {
      next: { revalidate: REVALIDAR_A_CADA_SEGUNDOS },
      signal: AbortSignal.timeout(TEMPO_LIMITE_MS),
    });
    if (!resposta.ok) return null;

    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) && total > 0 ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await buscarTotalDeConteudos();

  return (
    <main>
      <Confete />
      <h1>Em Construção</h1>
      <p className="frase">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      {total === null ? (
        <p className="total">
          Não foi possível consultar o total de conteúdos publicados no TabNews
          agora.
        </p>
      ) : (
        <p className="total">
          <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados
          no TabNews
        </p>
      )}
      <a href="https://www.tabnews.com.br">Visitar o site oficial do TabNews</a>
    </main>
  );
}
