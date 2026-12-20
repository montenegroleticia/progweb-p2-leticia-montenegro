import ItemPaciente from './ItemPaciente.jsx';

export default function ListaPacientes({ pacientes, onEditar, onRemover }) {
  // estado vazio: digo o que fazer em vez de mostrar uma tabela sem nada
  if (pacientes.length === 0) {
    return (
      <p className="text-muted text-center py-4 mb-0">
        Nenhum paciente ainda. Cadastre o primeiro no formulário.
      </p>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <caption className="visually-hidden">Pacientes cadastrados</caption>
        <thead>
          <tr>
            <th scope="col">Nome</th>
            <th scope="col">E-mail</th>
            <th scope="col">Telefone</th>
            <th scope="col" className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {pacientes.map((paciente) => (
            <ItemPaciente key={paciente.id} paciente={paciente} onEditar={onEditar} onRemover={onRemover} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
