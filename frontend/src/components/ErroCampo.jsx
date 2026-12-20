// mensagem de erro embaixo do campo (problema 1 do relatório)
// o id é o que o aria-describedby do campo aponta, assim o leitor de tela lê junto
export default function ErroCampo({ id, mensagem }) {
  if (!mensagem) return null;
  return (
    <div id={id} className="invalid-feedback d-block">
      Erro: {mensagem}
    </div>
  );
}
