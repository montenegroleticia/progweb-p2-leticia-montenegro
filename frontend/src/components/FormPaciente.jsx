import { useEffect, useRef, useState } from 'react';
import { ErroDeCampo } from '../services/erros.js';
import ErroCampo from './ErroCampo.jsx';

// formulário controlado pra cadastrar e editar
// quando muda o paciente o pai troca a key, então o useState começa de novo com os dados certos
export default function FormPaciente({ paciente, onSalvar, onCancelar, focar }) {
  const editando = paciente != null;
  const [nome, setNome] = useState(paciente?.nome ?? '');
  const [email, setEmail] = useState(paciente?.email ?? '');
  const [telefone, setTelefone] = useState(paciente?.telefone ?? '');
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState('');
  const [salvando, setSalvando] = useState(false);

  const nomeRef = useRef(null);
  const emailRef = useRef(null);

  // problema 5: depois de editar, cancelar ou salvar o foco volta pro Nome em vez de se perder
  useEffect(() => {
    if (focar) nomeRef.current.focus();
  }, [focar]);

  async function handleSubmit(evento) {
    evento.preventDefault();
    setErros({});
    setErroGeral('');
    setSalvando(true);
    try {
      await onSalvar({ nome, email, telefone });
      // deu certo: o pai troca a key e este formulário é montado de novo
    } catch (e) {
      if (e instanceof ErroDeCampo) {
        setErros({ [e.campo]: e.message });
        // levo o foco pro campo com problema
        const ref = { nome: nomeRef, email: emailRef }[e.campo];
        ref?.current.focus();
      } else {
        setErroGeral(e.message);
      }
      setSalvando(false);
    }
  }

  // só pra não repetir as mesmas props de acessibilidade nos três campos
  function propsDoCampo(campo) {
    return {
      id: `pac-${campo}`,
      className: `form-control${erros[campo] ? ' is-invalid' : ''}`,
      'aria-invalid': erros[campo] ? true : undefined,
      'aria-describedby': erros[campo] ? `pac-${campo}-erro` : undefined,
    };
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {erroGeral && <div role="alert" className="alert alert-danger">Erro: {erroGeral}</div>}

      <div className="mb-3">
        <label htmlFor="pac-nome" className="form-label">Nome</label>
        <input
          {...propsDoCampo('nome')}
          ref={nomeRef}
          type="text"
          autoComplete="name"
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
        />
        <ErroCampo id="pac-nome-erro" mensagem={erros.nome} />
      </div>

      <div className="mb-3">
        <label htmlFor="pac-email" className="form-label">E-mail</label>
        <input
          {...propsDoCampo('email')}
          ref={emailRef}
          type="email"
          autoComplete="email"
          placeholder="nome@exemplo.com"
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
        />
        <ErroCampo id="pac-email-erro" mensagem={erros.email} />
      </div>

      <div className="mb-3">
        <label htmlFor="pac-telefone" className="form-label">Telefone (opcional)</label>
        <input
          {...propsDoCampo('telefone')}
          type="tel"
          autoComplete="tel"
          placeholder="(83) 99999-0000"
          value={telefone}
          onChange={(evento) => setTelefone(evento.target.value)}
        />
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary" disabled={salvando}>
          {salvando ? 'Salvando…' : editando ? 'Salvar alterações' : 'Cadastrar paciente'}
        </button>
        {editando && (
          <button type="button" className="btn btn-outline-secondary" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
