// uma linha da tabela, recebe um paciente por props e só lê
// editar e remover eu não faço aqui, só aviso a página
export default function ItemPaciente({ paciente, onEditar, onRemover }) {
  return (
    <tr>
      <td>{paciente.nome}</td>
      <td>{paciente.email}</td>
      <td className="text-nowrap">{paciente.telefone ?? 'não informado'}</td>
      <td className="text-end text-nowrap">
        <button type="button" className="btn btn-sm btn-outline-primary me-2" onClick={() => onEditar(paciente)}>
          Editar<span className="visually-hidden"> {paciente.nome}</span>
        </button>
        <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onRemover(paciente)}>
          Remover<span className="visually-hidden"> {paciente.nome}</span>
        </button>
      </td>
    </tr>
  );
}
