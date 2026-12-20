import { ErroDeCampo } from './erros.js';

// mesmas regras do preparar() do Projeto 1, agora dizendo qual campo deu problema
// função pura: não sabe nada de React nem de fetch
export function prepararPaciente({ nome, email, telefone }) {
  const dados = {
    nome: (nome ?? '').trim(),
    email: (email ?? '').trim().toLowerCase(),
    telefone: (telefone ?? '').trim() || null,
  };
  if (!dados.nome) throw new ErroDeCampo('nome', 'Informe o nome.');
  if (!dados.email) throw new ErroDeCampo('email', 'Informe o e-mail.');
  if (!/^\S+@\S+\.\S+$/.test(dados.email)) {
    throw new ErroDeCampo('email', 'E-mail inválido. Use o formato nome@exemplo.com.');
  }
  return dados;
}
