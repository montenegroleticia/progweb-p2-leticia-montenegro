import { useState } from 'react';
import { TIPOS } from '../services/contaService.js';

// os clientes vem da pagina, pra montar o select
export default function FormConta({ clientes, onSalvar }) {
  const [clienteId, setClienteId] = useState('');
  const [tipo, setTipo] = useState('corrente');
  const [saldo, setSaldo] = useState('');
  const [salvando, setSalvando] = useState(false);

  async function handleSubmit(evento) {
    evento.preventDefault();
    setSalvando(true);
    const deuCerto = await onSalvar({ clienteId, tipo, saldo });
    setSalvando(false);
    if (deuCerto) {
      setClienteId('');
      setTipo('corrente');
      setSaldo('');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3">
        <label htmlFor="conta-cliente" className="form-label">Cliente</label>
        <select
          id="conta-cliente"
          className="form-select"
          value={clienteId}
          onChange={(evento) => setClienteId(evento.target.value)}
        >
          <option value="">Escolha…</option>
          {clientes.map((c) => (
            <option key={c.id} value={c.id}>{c.nome}</option>
          ))}
        </select>
      </div>
      <div className="mb-3">
        <label htmlFor="conta-tipo" className="form-label">Tipo</label>
        <select
          id="conta-tipo"
          className="form-select"
          value={tipo}
          onChange={(evento) => setTipo(evento.target.value)}
        >
          {Object.entries(TIPOS).map(([valor, rotulo]) => (
            <option key={valor} value={valor}>{rotulo}</option>
          ))}
        </select>
      </div>
      <div className="mb-3">
        <label htmlFor="conta-saldo" className="form-label">Saldo inicial (R$)</label>
        <input
          id="conta-saldo"
          type="text"
          className="form-control"
          inputMode="decimal"
          placeholder="1500,00"
          value={saldo}
          onChange={(evento) => setSaldo(evento.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-primary" disabled={salvando}>
        {salvando ? 'Salvando…' : 'Abrir conta'}
      </button>
    </form>
  );
}
