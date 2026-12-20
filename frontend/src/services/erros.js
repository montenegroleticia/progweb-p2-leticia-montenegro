// erro que veio da API, guardo o status pra saber o que fazer com ele
export class ApiErro extends Error {
  constructor(status, mensagem) {
    super(mensagem);
    this.status = status;
  }
}

// erro de um campo específico, o formulário mostra a mensagem embaixo dele (problema 1)
export class ErroDeCampo extends Error {
  constructor(campo, mensagem) {
    super(mensagem);
    this.campo = campo;
  }
}
