import { api } from '../api.js';

export const TIPOS = { corrente: 'Corrente', poupanca: 'Poupança' };

export function formatarSaldo(valor) {
  return Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// o formulario entrega tudo como texto, entao aqui eu converto antes de mandar
function prepararConta({ tipo, saldo, clienteId }) {
  if (!clienteId) throw new Error('Escolha o cliente.');
  if (!TIPOS[tipo]) throw new Error('Escolha o tipo da conta.');
  const numero = Number(String(saldo).replace(',', '.'));
  if (String(saldo).trim() === '' || Number.isNaN(numero)) throw new Error('Informe o saldo inicial.');
  return { tipo, saldo: numero, clienteId: Number(clienteId) };
}

export const contaService = {
  listar() {
    return api.get('/contas');
  },

  async criar(campos) {
    return api.post('/contas', prepararConta(campos));
  },

  remover(id) {
    return api.delete(`/contas/${id}`);
  },
};
