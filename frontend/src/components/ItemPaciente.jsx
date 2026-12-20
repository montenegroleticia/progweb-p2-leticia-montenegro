// uma linha da tabela, recebe um paciente por props e só lê
// pra remover eu não mexo na lista aqui, só aviso o App chamando onRemover
export default function ItemPaciente({ paciente, onRemover }) {
  return (
    <tr>
      <td>{paciente.nome}</td>
      <td>{paciente.email}</td>
      <td className="text-nowrap">{paciente.telefone ?? 'não informado'}</td>
      <td className="text-end">
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={() => onRemover(paciente)}
        >
          Remover
          {/* pro leitor de tela não falar só "Remover, Remover" (problema 7 do relatório) */}
          <span className="visually-hidden"> {paciente.nome}</span>
        </button>
      </td>
    </tr>
  );
}
