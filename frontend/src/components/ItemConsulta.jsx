import { formatarDataHora } from '../utils/formatar.js';

// cor do status com o texto junto, pra não depender só da cor (problema 2 do relatório)
const COR = { agendada: 'text-bg-secondary', confirmada: 'text-bg-success', cancelada: 'text-bg-danger' };

export default function ItemConsulta({ consulta, nomePaciente, onEditar, onRemover }) {
  const quando = formatarDataHora(consulta.dataHora);
  return (
    <tr>
      <td>{nomePaciente}</td>
      <td className="text-nowrap">{quando}</td>
      <td>{consulta.motivo}</td>
      <td><span className={`badge ${COR[consulta.status]}`}>{consulta.status}</span></td>
      <td className="text-end text-nowrap">
        <button type="button" className="btn btn-sm btn-outline-primary me-2" onClick={() => onEditar(consulta)}>
          Editar<span className="visually-hidden"> consulta de {nomePaciente} em {quando}</span>
        </button>
        <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onRemover(consulta)}>
          Remover<span className="visually-hidden"> consulta de {nomePaciente} em {quando}</span>
        </button>
      </td>
    </tr>
  );
}
