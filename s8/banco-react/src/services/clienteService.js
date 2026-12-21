import { api } from '../api.js';
import { prepararCliente } from './clienteRegras.js';

// O que a tela pode pedir sobre clientes. Os componentes chamam estas funções
// e não sabem de URL, de método HTTP nem de status.
// Limpar e validar ANTES de gastar uma requisição. A API valida de novo.
export const clienteService = {
  listar() {
    return api.get('/clientes');
  },

  async criar(campos) {
    return api.post('/clientes', prepararCliente(campos));
  },

  async atualizar(id, campos) {
    return api.put(`/clientes/${id}`, prepararCliente(campos));
  },

  remover(id) {
    return api.delete(`/clientes/${id}`);
  },
};
