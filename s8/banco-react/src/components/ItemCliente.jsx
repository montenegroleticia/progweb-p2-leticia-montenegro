import { formatarCpf } from '../services/clienteRegras.js';

// Uma linha da tabela. Recebe UM cliente por props e só lê: props são somente leitura.
// Para editar ou remover, a linha não mexe em lista nenhuma: ela AVISA o pai.
export default function ItemCliente({ cliente, onEditar, onRemover }) {
  return (
    <tr>
      <td>{cliente.id}</td>
      <td>{cliente.nome}</td>
      <td className="text-nowrap">{formatarCpf(cliente.cpf)}</td>
      <td>{cliente.email ?? '—'}</td>
      <td className="text-end text-nowrap">
        <button
          type="button"
          className="btn btn-sm btn-outline-primary me-2"
          onClick={() => onEditar(cliente)}
        >
          Editar
          <span className="visually-hidden"> {cliente.nome}</span>
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={() => onRemover(cliente)}
        >
          Remover
          {/* Semana 6: sem isto, o leitor de tela diz "Remover, Remover, Remover". */}
          <span className="visually-hidden"> {cliente.nome}</span>
        </button>
      </td>
    </tr>
  );
}
