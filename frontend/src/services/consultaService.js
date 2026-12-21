import { api } from './api.js';
import { prepararConsulta } from './consultaRegras.js';

export const consultaService = {
  listar(signal) {
    return api.get('/consultas', signal);
  },

  criar(campos) {
    return api.post('/consultas', prepararConsulta(campos));
  },

  atualizar(id, campos) {
    return api.put(`/consultas/${id}`, prepararConsulta(campos));
  },

  remover(id) {
    return api.delete(`/consultas/${id}`);
  },
};
