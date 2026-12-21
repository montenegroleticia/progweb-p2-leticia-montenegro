// estado de erro da lista, com a saída: tentar de novo sem recarregar a página
export default function ErroLista({ mensagem, onTentarDeNovo }) {
  return (
    <div role="alert" className="alert alert-danger d-flex flex-wrap align-items-center justify-content-between gap-2 mb-0">
      <span>Erro: {mensagem}</span>
      <button type="button" className="btn btn-sm btn-outline-danger" onClick={onTentarDeNovo}>
        Tentar de novo
      </button>
    </div>
  );
}
