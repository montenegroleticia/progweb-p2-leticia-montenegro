import { useEffect, useRef, useState } from 'react';
import { STATUS } from '../services/consultaRegras.js';
import { ErroDeCampo } from '../services/erros.js';
import ErroCampo from './ErroCampo.jsx';

// mesmo esquema do FormPaciente: controlado, key trocada pelo pai e erro embaixo do campo
export default function FormConsulta({ consulta, pacientes, onSalvar, onCancelar, focar }) {
  const editando = consulta != null;
  const [pacienteId, setPacienteId] = useState(consulta?.pacienteId ?? '');
  const [dataHora, setDataHora] = useState(consulta?.dataHora ?? '');
  const [motivo, setMotivo] = useState(consulta?.motivo ?? '');
  const [status, setStatus] = useState(consulta?.status ?? 'agendada');
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState('');
  const [salvando, setSalvando] = useState(false);

  const pacienteRef = useRef(null);
  const dataHoraRef = useRef(null);
  const motivoRef = useRef(null);
  const statusRef = useRef(null);

  useEffect(() => {
    if (focar) pacienteRef.current.focus();
  }, [focar]);

  async function handleSubmit(evento) {
    evento.preventDefault();
    setErros({});
    setErroGeral('');
    setSalvando(true);
    try {
      await onSalvar({ pacienteId, dataHora, motivo, status });
    } catch (e) {
      if (e instanceof ErroDeCampo) {
        setErros({ [e.campo]: e.message });
        const refs = { pacienteId: pacienteRef, dataHora: dataHoraRef, motivo: motivoRef, status: statusRef };
        refs[e.campo]?.current.focus();
      } else {
        setErroGeral(e.message);
      }
      setSalvando(false);
    }
  }

  function propsDoCampo(campo, classe = 'form-control') {
    return {
      id: `con-${campo}`,
      className: `${classe}${erros[campo] ? ' is-invalid' : ''}`,
      'aria-invalid': erros[campo] ? true : undefined,
      'aria-describedby': erros[campo] ? `con-${campo}-erro` : undefined,
    };
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {erroGeral && <div role="alert" className="alert alert-danger">Erro: {erroGeral}</div>}

      <div className="mb-3">
        <label htmlFor="con-pacienteId" className="form-label">Paciente</label>
        <select
          {...propsDoCampo('pacienteId', 'form-select')}
          ref={pacienteRef}
          value={pacienteId}
          onChange={(evento) => setPacienteId(evento.target.value)}
        >
          <option value="">Escolha o paciente</option>
          {pacientes.map((p) => (
            <option key={p.id} value={p.id}>{p.nome}</option>
          ))}
        </select>
        <ErroCampo id="con-pacienteId-erro" mensagem={erros.pacienteId} />
      </div>

      <div className="mb-3">
        <label htmlFor="con-dataHora" className="form-label">Data e hora</label>
        <input
          {...propsDoCampo('dataHora')}
          ref={dataHoraRef}
          type="datetime-local"
          value={dataHora}
          onChange={(evento) => setDataHora(evento.target.value)}
        />
        <ErroCampo id="con-dataHora-erro" mensagem={erros.dataHora} />
      </div>

      <div className="mb-3">
        <label htmlFor="con-motivo" className="form-label">Motivo</label>
        <input
          {...propsDoCampo('motivo')}
          ref={motivoRef}
          type="text"
          placeholder="Ex.: consulta de rotina"
          value={motivo}
          onChange={(evento) => setMotivo(evento.target.value)}
        />
        <ErroCampo id="con-motivo-erro" mensagem={erros.motivo} />
      </div>

      <div className="mb-3">
        <label htmlFor="con-status" className="form-label">Status</label>
        <select
          {...propsDoCampo('status', 'form-select')}
          ref={statusRef}
          value={status}
          onChange={(evento) => setStatus(evento.target.value)}
        >
          {STATUS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <ErroCampo id="con-status-erro" mensagem={erros.status} />
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary" disabled={salvando}>
          {salvando ? 'Salvando…' : editando ? 'Salvar alterações' : 'Agendar consulta'}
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
