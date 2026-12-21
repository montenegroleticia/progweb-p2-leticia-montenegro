import { ApiErro } from './erros.js';

// em produção a Vercel injeta a VITE_API_URL com o endereço do Render
const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

// o único lugar do front que chama fetch
async function requisicao(caminho, { method = 'GET', body, signal } = {}) {
  let resposta;
  try {
    resposta = await fetch(`${BASE}${caminho}`, {
      method,
      signal,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (e) {
    if (e.name === 'AbortError') throw e; // a tela saiu, ninguém precisa saber
    throw new ApiErro(0, 'Não consegui falar com o servidor. Confira se a API está no ar e tente de novo.');
  }

  if (resposta.status === 204) return null;
  const dados = await resposta.json().catch(() => null);
  // a mensagem da regra de negócio vem no campo "erro" do JSON da minha API
  if (!resposta.ok) throw new ApiErro(resposta.status, dados?.erro ?? `Erro ${resposta.status}`);
  return dados;
}

export const api = {
  get: (caminho, signal) => requisicao(caminho, { signal }),
  post: (caminho, body) => requisicao(caminho, { method: 'POST', body }),
  put: (caminho, body) => requisicao(caminho, { method: 'PUT', body }),
  delete: (caminho) => requisicao(caminho, { method: 'DELETE' }),
};
