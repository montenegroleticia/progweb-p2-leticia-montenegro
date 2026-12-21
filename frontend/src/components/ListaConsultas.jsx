import ItemConsulta from './ItemConsulta.jsx';

export default function ListaConsultas({ consultas, nomeDoPaciente, onEditar, onRemover }) {
  if (consultas.length === 0) {
    return (
      <p className="text-muted text-center py-4 mb-0">
        Nenhuma consulta agendada. Agende a primeira no formulário.
      </p>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <caption className="visually-hidden">Consultas agendadas</caption>
        <thead>
          <tr>
            <th scope="col">Paciente</th>
            <th scope="col">Data e hora</th>
            <th scope="col">Motivo</th>
            <th scope="col">Status</th>
            <th scope="col" className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {consultas.map((consulta) => (
            <ItemConsulta
              key={consulta.id}
              consulta={consulta}
              nomePaciente={nomeDoPaciente(consulta.pacienteId)}
              onEditar={onEditar}
              onRemover={onRemover}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
