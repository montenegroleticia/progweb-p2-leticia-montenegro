// Os dois estados de tela que só existem quando os dados vêm de fora:
// carregando (a resposta ainda não chegou) e erro (ela não vai chegar).
// O estado vazio e o de sucesso continuam dentro de cada lista.
export default function EstadoLista({ status, erro, onTentarDeNovo }) {
  if (status === 'carregando') {
    return (
      <p className="text-muted text-center py-4 mb-0" role="status">
        <span className="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
        Carregando…
      </p>
    );
  }

  return (
    <div className="alert alert-danger mb-0" role="alert">
      <p className="mb-2">Erro: {erro}</p>
      <button type="button" className="btn btn-sm btn-outline-danger" onClick={onTentarDeNovo}>
        Tentar de novo
      </button>
    </div>
  );
}
