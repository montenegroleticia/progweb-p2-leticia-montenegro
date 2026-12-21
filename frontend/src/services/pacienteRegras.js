// mesmas regras do preparar() do pacienteService.js do Projeto 1
// função pura: não sabe nada de React nem de DOM

// limpo e valido o que veio do formulário, se tiver algo errado eu lanço um Error
export function prepararPaciente({ nome, email, telefone }) {
  const dados = {
    nome: (nome ?? '').trim(),
    email: (email ?? '').trim().toLowerCase(),
    telefone: (telefone ?? '').trim() || null,
  };
  if (!dados.nome) throw new Error('Informe o nome.');
  if (!dados.email) throw new Error('Informe o e-mail.');
  if (!/^\S+@\S+\.\S+$/.test(dados.email)) throw new Error('E-mail inválido.');
  return dados;
}
