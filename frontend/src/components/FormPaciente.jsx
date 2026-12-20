import { useState } from 'react';

// formulário controlado: o valor de cada campo fica no estado
// ele não sabe cadastrar, só entrega os campos pro App pelo onCadastrar
export default function FormPaciente({ onCadastrar }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');

  function handleSubmit(evento) {
    evento.preventDefault(); // sem isso a página recarrega
    const deuCerto = onCadastrar({ nome, email, telefone });
    if (deuCerto) {
      setNome('');
      setEmail('');
      setTelefone('');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3">
        <label htmlFor="pac-nome" className="form-label">Nome</label>
        <input
          id="pac-nome"
          type="text"
          className="form-control"
          autoComplete="name"
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="pac-email" className="form-label">E-mail</label>
        <input
          id="pac-email"
          type="email"
          className="form-control"
          autoComplete="email"
          placeholder="nome@exemplo.com"
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="pac-telefone" className="form-label">Telefone (opcional)</label>
        <input
          id="pac-telefone"
          type="tel"
          className="form-control"
          autoComplete="tel"
          placeholder="(83) 99999-0000"
          value={telefone}
          onChange={(evento) => setTelefone(evento.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-primary">Cadastrar paciente</button>
    </form>
  );
}
