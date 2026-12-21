import { formatarSaldo, TIPOS } from '../services/contaService.js';

export default function ListaContas({ contas, nomeDoCliente, onRemover }) {
  if (contas.length === 0) {
    return (
      <p className="text-muted text-center py-4 mb-0">
        Nenhuma conta ainda. Abra a primeira no formulário.
      </p>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <caption className="visually-hidden">Contas abertas</caption>
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Cliente</th>
            <th scope="col">Tipo</th>
            <th scope="col" className="text-end">Saldo</th>
            <th scope="col" className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {contas.map((conta) => (
            <tr key={conta.id}>
              <td>{conta.id}</td>
              <td>{nomeDoCliente(conta.clienteId)}</td>
              <td>{TIPOS[conta.tipo] ?? conta.tipo}</td>
              <td className="text-end text-nowrap">{formatarSaldo(conta.saldo)}</td>
              <td className="text-end">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => onRemover(conta)}
                >
                  Remover
                  <span className="visually-hidden"> conta {conta.id}</span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
