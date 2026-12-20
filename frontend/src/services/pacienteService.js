import { api } from './api.js';
import { ApiErro, ErroDeCampo } from './erros.js';
import { prepararPaciente } from './pacienteRegras.js';

// o 409 do cadastro e da edição é sempre o e-mail repetido, então mando pro campo e-mail
async function salvar(chamada) {
  try {
    return await chamada();
  } catch (e) {
    if (e instanceof ApiErro && e.status === 409) throw new ErroDeCampo('email', e.message);
    throw e;
  }
}

export const pacienteService = {
  listar(signal) {
    return api.get('/pacientes', signal);
  },

  criar(campos) {
    const dados = prepararPaciente(campos);
    return salvar(() => api.post('/pacientes', dados));
  },

  atualizar(id, campos) {
    const dados = prepararPaciente(campos);
    return salvar(() => api.put(`/pacientes/${id}`, dados));
  },

  remover(id) {
    return api.delete(`/pacientes/${id}`);
  },
};
