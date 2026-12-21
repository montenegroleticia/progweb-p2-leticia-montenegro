import { useEffect, useRef, useState } from 'react';

// Formulário controlado: o que está em cada campo mora no estado.
// Serve para cadastrar (cliente = null) e para editar (cliente = o que foi clicado).
// O formulário não sabe o que é "salvar": ele entrega os campos ao pai (onSalvar).
export default function FormCliente({ cliente, onSalvar, onCancelar }) {
  // O valor inicial só é lido quando o componente NASCE.
  // Por isso o pai troca a key quando muda o cliente em edição: nasce um formulário novo.
  const [nome, setNome] = useState(cliente?.nome ?? '');
  const [cpf, setCpf] = useState(cliente?.cpf ?? '');
  const [email, setEmail] = useState(cliente?.email ?? '');
  const [salvando, setSalvando] = useState(false);
  const campoNome = useRef(null);

  // Semana 6: depois de clicar em Editar, o foco vai para o formulário.
  // Mexer no DOM é efeito colateral: vai dentro de um useEffect.
  useEffect(() => {
    if (cliente) campoNome.current.focus();
  }, [cliente]);

  async function handleSubmit(evento) {
    evento.preventDefault(); // sem isto, o navegador recarrega a página
    setSalvando(true);
    const deuCerto = await onSalvar({ nome, cpf, email });
    setSalvando(false);
    if (deuCerto) {
      // Limpar o formulário é limpar o estado.
      setNome('');
      setCpf('');
      setEmail('');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3">
        <label htmlFor="cli-nome" className="form-label">Nome</label>
        <input
          id="cli-nome"
          type="text"
          className="form-control"
          autoComplete="name"
          ref={campoNome}
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="cli-cpf" className="form-label">CPF</label>
        <input
          id="cli-cpf"
          type="text"
          className="form-control"
          inputMode="numeric"
          placeholder="000.000.000-00"
          value={cpf}
          onChange={(evento) => setCpf(evento.target.value)}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="cli-email" className="form-label">E-mail (opcional)</label>
        <input
          id="cli-email"
          type="email"
          className="form-control"
          autoComplete="email"
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-primary" disabled={salvando}>
        {salvando ? 'Salvando…' : cliente ? 'Salvar alterações' : 'Cadastrar cliente'}
      </button>
      {cliente && (
        <button type="button" className="btn btn-link" onClick={onCancelar}>
          Cancelar
        </button>
      )}
    </form>
  );
}
